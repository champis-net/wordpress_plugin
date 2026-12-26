<?php
/**
 * Le plan du site des fiches espèces : les adresses des fiches que les
 * moteurs de recherche indexent (champis_net_species_indexable()), pour
 * qu'ils les trouvent sans parcourir les listes de la société, écrites par
 * un script.
 *
 * - Avec Rank Math : /champisnet-sitemap.xml, dans /sitemap_index.xml. Avec
 *   le plan de WordPress : /wp-sitemap-champisnet-1.xml, dans
 *   /wp-sitemap.xml.
 * - champis.net donne la liste des espèces (&list=species), relue une fois
 *   par jour par une tâche planifiée et gardée dans l'option
 *   champis_net_species_list : un plan n'attend jamais champis.net, et la
 *   dernière liste reçue sert tant qu'il ne répond pas.
 * - Vide, donc absent, si le site n'a pas de page porteuse, n'est pas
 *   autorisé par une société, ou est fermé aux moteurs de recherche.
 *
 * @package ChampisNet
 */

if (! defined('ABSPATH')) {
    exit;
}

// Le nom de ce plan : en minuscules sans tiret, comme le veut WordPress, et
// pas celui d'un type de contenu qu'un site de mycologie pourrait avoir
// (« espece »).
define('CHAMPIS_NET_SITEMAP', 'champisnet');

function champis_net_species_sitemap_enabled() {
    return get_option('blog_public') && champis_net_species_page_id();
}

/**
 * Les fiches du plan, triées par nom : leur adresse canonique, et le jour où
 * une liste de la société a changé pour cette espèce (« 2026-10-09 »), ''
 * si champis.net ne le connaît pas.
 *
 * @return array<int, array{loc: string, lastmod: string}>
 */
function champis_net_species_sitemap_entries() {
    if (! champis_net_species_sitemap_enabled()) {
        return [];
    }

    return array_map(static function ($species) {
        list($col_id, $name, $last_modified) = $species;

        return ['loc' => champis_net_species_url($col_id, 0, $name), 'lastmod' => $last_modified];
    }, get_option('champis_net_species_list', []));
}

/**
 * Relit la liste des espèces sur champis.net, et refait le plan si elle a
 * changé. Chaque heure, mais la réponse de champis.net sert un jour : c'est
 * après une panne, ou l'ajout de la page porteuse, que l'heure compte.
 */
function champis_net_update_species_list() {
    $list = [];

    if (champis_net_species_sitemap_enabled()) {
        $path = champis_net_embeddable_path() . '&list=species';
        $response = champis_net_api([$path => DAY_IN_SECONDS])[$path];
        if (! is_array($response) || ! isset($response['data']) || ! is_array($response['data'])) {
            return;
        }

        foreach ($response['data'] as $species) {
            if (! empty($species['colId'])) {
                $list[] = [(string) $species['colId'], (string) ($species['canonicalName'] ?? ''), (string) ($species['lastModified'] ?? '')];
            }
        }
    }

    if ($list === get_option('champis_net_species_list', [])) {
        return;
    }

    update_option('champis_net_species_list', $list, false);
    champis_net_forget_species_sitemap();
}
add_action('champis_net_species_list', 'champis_net_update_species_list');

add_action('wp_loaded', function () {
    if (! wp_next_scheduled('champis_net_species_list')) {
        wp_schedule_event(time(), 'hourly', 'champis_net_species_list');
    }
});

/**
 * Rank Math garde ses plans en cache jusqu'à ce qu'un contenu du site
 * change. Tous sont à refaire, pas seulement le nôtre et l'index : Rank Math
 * ne retrouve ceux d'un type que par une option, qu'une visite au même
 * moment peut avoir changée.
 */
function champis_net_forget_species_sitemap() {
    if (class_exists('\RankMath\Sitemap\Cache')) {
        \RankMath\Sitemap\Cache::invalidate_storage();
    }
}

// Les classes ne sont lues qu'ici : celles qu'elles étendent ne sont chargées
// que pour un plan du site.
add_filter('rank_math/sitemap/providers', function ($providers) {
    require_once __DIR__ . '/class-champis-net-rank-math-sitemap.php';
    $providers[] = new Champis_Net_Rank_Math_Sitemap();

    return $providers;
});

// Rank Math et Yoast SEO, quand ils font le plan du site, désactivent celui
// de WordPress.
add_action('wp_sitemaps_init', function () {
    require_once __DIR__ . '/class-champis-net-core-sitemap.php';
    wp_register_sitemap_provider(CHAMPIS_NET_SITEMAP, new Champis_Net_Core_Sitemap());
});

// La page porteuse n'est, sans espèce, qu'une recherche : pas dans le plan
// de WordPress. Dans celui de Rank Math, son réglage « No Index » en décide.
add_filter('wp_sitemaps_posts_query_args', function ($args, $post_type) {
    if ($post_type === 'page' && champis_net_species_page_id()) {
        $args['post__not_in'] = array_merge($args['post__not_in'] ?? [], [champis_net_species_page_id()]);
    }

    return $args;
}, 10, 2);
