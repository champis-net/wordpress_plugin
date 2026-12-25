<?php
/**
 * Fiches espèces : /species/{numéro}/{nom}/ sur le site de la société, avec
 * les noms, les référentiels, la systématique, les taxons enfants et les
 * synonymes de l'espèce sur champis.net, et les expositions de la société
 * qui l'ont présentée.
 *
 * - Le bloc « Fiche espèce champis.net » (src/espece) se place dans une
 *   page, la page porteuse : /species/{numéro}/ affiche cette page, avec la
 *   fiche de l'espèce à la place du bloc et son nom pour titre. Le thème
 *   donne la mise en page (en-tête, menu, pied de page), quel qu'il soit.
 *   Sans espèce, la page porteuse affiche la recherche.
 * - Le bloc « Recherche d'espèce champis.net » (src/recherche-espece) y
 *   mène, et les noms d'espèces du bloc Exposition aussi.
 * - Les noms et la classification viennent de GBIF ou, au choix du site
 *   (champis_net_species_source(), réglé dans l'éditeur), de Catalogue of
 *   Life : les fiches sont alors à /taxon/{numéro}/{nom}/, comme sur
 *   champis.net, et l'adresse de l'un mène à celle de l'autre.
 * - Le tout seulement pour un site autorisé : une société au moins a mis
 *   son adresse dans ses « Domaines autorisés (partage externe) » sur
 *   champis.net, et y a des expositions. Sinon /species/… répond « page
 *   introuvable » et les blocs n'affichent rien.
 *
 * Les données sont lues par le serveur du site (pas de CORS à ouvrir, une
 * page complète pour les moteurs de recherche) et gardées en cache :
 * champis_net_api().
 *
 * @package ChampisNet
 */

if (! defined('ABSPATH')) {
    exit;
}

// Le début de l'adresse des fiches : /species/8168319/amanita-muscaria/,
// comme sur champis.net.
define('CHAMPIS_NET_SPECIES_BASE', 'species');

// Et avec Catalogue of Life : /taxon/5TYZ9/amanita-muscaria/.
define('CHAMPIS_NET_TAXON_BASE', 'taxon');

// À changer quand une règle d'adresse ci-dessous change : les règles du site
// sont alors réenregistrées (champis_net_species_flush_rules()).
define('CHAMPIS_NET_SPECIES_RULES_VERSION', '2');

// --- Référentiel : GBIF ou Catalogue of Life ---

/**
 * Le référentiel des noms d'espèces du site : 'gbif', ou 'col' (Catalogue of
 * Life). Un réglage du site entier, choisi dans les réglages des blocs des
 * fiches espèces (src/species-editor.js) par un administrateur.
 */
function champis_net_species_source() {
    return get_option('champis_net_species_source') === 'col' ? 'col' : 'gbif';
}

// Lu et écrit par l'éditeur (/wp/v2/settings).
function champis_net_register_species_source() {
    register_setting('champis_net', 'champis_net_species_source', [
        'type' => 'string',
        'label' => __('Champis.net: source of the species names', 'champis-net'),
        'description' => __('GBIF or Catalogue of Life, for the species pages and the species search.', 'champis-net'),
        'default' => 'gbif',
        'sanitize_callback' => static fn ($value) => $value === 'col' ? 'col' : 'gbif',
        'show_in_rest' => ['schema' => ['type' => 'string', 'enum' => ['gbif', 'col']]],
    ]);
}
add_action('init', 'champis_net_register_species_source');

// --- Lecture de l'API de champis.net ---

/**
 * Lit des adresses de l'API de champis.net, depuis le serveur du site,
 * toutes à la fois (une fiche en demande jusqu'à quatre) et gardées en
 * cache (transients, dans Redis si le site en a un) :
 *
 * - une réponse reste fraîche $fresh_for secondes, puis est redemandée ;
 * - si champis.net ne répond pas, la dernière réponse reçue sert encore
 *   (deux jours au plus), et champis.net n'est redemandé qu'une minute plus
 *   tard : une panne ne ralentit pas chaque page.
 *
 * @param array<string, int> $requests chemin (« /api/species/8168319 ») => fraîcheur en secondes
 * @return array<string, array|false|null> chemin => le JSON décodé ; false
 *   si champis.net répond 404 ; null s'il ne répond pas et qu'aucune
 *   réponse n'est en cache.
 */
function champis_net_api($requests) {
    $results = [];
    $stale = [];
    $missing = [];

    foreach ($requests as $path => $fresh_for) {
        $cached = get_transient(champis_net_api_cache_key($path));

        if (is_array($cached) && isset($cached['time']) && array_key_exists('body', $cached)) {
            if ($cached['time'] + $fresh_for > time()) {
                $results[$path] = $cached['body'];
                continue;
            }
            $stale[$path] = $cached['body'];
        }

        $missing[$path] = $fresh_for;
    }

    if (! $missing) {
        return $results;
    }

    $responses = get_transient('champis_net_api_down') ? [] : champis_net_http_get(array_keys($missing));

    foreach ($missing as $path => $fresh_for) {
        $response = $responses[$path] ?? ['status' => 0, 'body' => ''];
        $body = $response['status'] === 200 ? json_decode($response['body'], true) : null;

        if (is_array($body) || $response['status'] === 404) {
            $value = is_array($body) ? $body : false;
            set_transient(champis_net_api_cache_key($path), ['time' => time(), 'body' => $value], 2 * DAY_IN_SECONDS);
            $results[$path] = $value;
            continue;
        }

        // Pas de réponse utilisable : la dernière reçue, redemandée dans
        // cinq minutes au plus tôt.
        if ($responses) {
            set_transient('champis_net_api_down', 1, MINUTE_IN_SECONDS);
        }
        if (array_key_exists($path, $stale)) {
            set_transient(champis_net_api_cache_key($path), ['time' => time() - $fresh_for + 5 * MINUTE_IN_SECONDS, 'body' => $stale[$path]], 2 * DAY_IN_SECONDS);
            $results[$path] = $stale[$path];
        } else {
            $results[$path] = null;
        }
    }

    return $results;
}

function champis_net_api_cache_key($path) {
    return 'champis_net_api_' . md5(CHAMPIS_FLARUM_API_BASE . $path);
}

/**
 * Les requêtes GET de champis_net_api(), en parallèle : Requests, la
 * bibliothèque derrière wp_remote_get(), avec la même vérification des
 * certificats (les autorités de WordPress, le filtre https_ssl_verify).
 *
 * @param string[] $paths
 * @return array<string, array{status: int, body: string}> chemin => réponse (status 0 : pas de réponse)
 */
function champis_net_http_get($paths) {
    $requests = [];
    foreach ($paths as $path) {
        $requests[$path] = [
            'url' => CHAMPIS_FLARUM_API_BASE . $path,
            'headers' => ['Accept' => 'application/json'],
            'type' => 'GET',
        ];
    }

    $options = [
        'timeout' => 8,
        'connect_timeout' => 4,
        'useragent' => 'WordPress/' . get_bloginfo('version') . '; ' . home_url('/'),
        'verify' => apply_filters('https_ssl_verify', true, CHAMPIS_FLARUM_API_BASE) ? ABSPATH . WPINC . '/certificates/ca-bundle.crt' : false,
    ];

    try {
        $responses = \WpOrg\Requests\Requests::request_multiple($requests, $options);
    } catch (\Throwable $e) {
        $responses = [];
    }

    $results = [];
    foreach ($paths as $path) {
        $response = $responses[$path] ?? null;
        $results[$path] = $response instanceof \WpOrg\Requests\Response
            ? ['status' => (int) $response->status_code, 'body' => (string) $response->body]
            : ['status' => 0, 'body' => ''];
    }

    return $results;
}

/**
 * /api/champis-exhibitions-embeddable : les expositions des sociétés qui
 * autorisent ce site, ou seulement celles qui ont présenté une espèce
 * (sous son nom ou un synonyme), avec ses numéros.
 */
function champis_net_embeddable_path($species_id = 0, $source = 'gbif') {
    $path = '/api/champis-exhibitions-embeddable?origin=' . rawurlencode(champis_net_site_origin());

    if (! $species_id) {
        return $path;
    }

    return $path . ($source === 'col' ? '&taxon=' . rawurlencode($species_id) : '&species=' . absint($species_id));
}

/**
 * Les expositions que ce site peut montrer (gardées une heure), ou null si
 * champis.net ne répond pas.
 *
 * @return array<int, array>|null
 */
function champis_net_site_exhibitions() {
    static $exhibitions = false;

    if ($exhibitions === false) {
        $path = champis_net_embeddable_path();
        $response = champis_net_api([$path => HOUR_IN_SECONDS])[$path];
        $exhibitions = is_array($response) && isset($response['data']) && is_array($response['data']) ? $response['data'] : null;
    }

    return $exhibitions;
}

/**
 * Les fiches espèces et la recherche sont-elles ouvertes sur ce site ? Oui
 * si champis.net y propose des expositions (voir l'en-tête du fichier).
 */
function champis_net_species_enabled() {
    return ! empty(champis_net_site_exhibitions());
}

// --- Page porteuse et adresses ---

/**
 * La page porteuse : la première page publiée qui contient le bloc « Fiche
 * espèce champis.net », 0 s'il n'y en a pas. Retenue dans une option,
 * oubliée à chaque modification d'un contenu (champis_net_forget_pages()).
 */
function champis_net_species_page_id() {
    $page_id = get_option('champis_net_species_page');

    if ($page_id === false) {
        global $wpdb;
        $page_id = (int) $wpdb->get_var($wpdb->prepare(
            "SELECT ID FROM {$wpdb->posts} WHERE post_type = 'page' AND post_status = 'publish' AND post_content LIKE %s ORDER BY ID LIMIT 1",
            '%' . $wpdb->esc_like('<!-- wp:champis-net/espece ') . '%'
        ));
        update_option('champis_net_species_page', $page_id, true);
    }

    return (int) $page_id;
}

/**
 * Les pages qui montrent chaque exposition (bloc Exposition ou code court
 * [champis-expo-N]), pour « Nos observations » et le diaporama : numéro de
 * l'exposition => numéro du contenu, le plus récent s'il y en a plusieurs.
 * Gardées un jour, oubliées à chaque modification d'un contenu.
 *
 * @return array<int, int>
 */
function champis_net_exhibition_pages() {
    $pages = get_transient('champis_net_exhibition_pages');

    if (is_array($pages)) {
        return $pages;
    }

    global $wpdb;
    $types = array_values(get_post_types(['public' => true]));
    $rows = $wpdb->get_results($wpdb->prepare(
        "SELECT ID, post_content FROM {$wpdb->posts}
        WHERE post_status = 'publish' AND post_type IN (" . implode(',', array_fill(0, count($types), '%s')) . ')
        AND (post_content LIKE %s OR post_content LIKE %s)
        ORDER BY post_date DESC',
        array_merge($types, [
            '%' . $wpdb->esc_like('<!-- wp:champis-net/expo ') . '%',
            '%' . $wpdb->esc_like('[champis-expo-') . '%',
        ])
    ));

    $pages = [];
    foreach ($rows as $row) {
        $ids = [];
        if (preg_match_all('#<!-- wp:champis-net/expo (\{.*?\}) /?-->#', $row->post_content, $matches)) {
            foreach ($matches[1] as $json) {
                $attributes = json_decode($json, true);
                $ids[] = isset($attributes['exhibitionId']) ? (int) $attributes['exhibitionId'] : 0;
            }
        }
        if (preg_match_all('#\[champis-expo-(\d+)\]#', $row->post_content, $matches)) {
            $ids = array_merge($ids, array_map('intval', $matches[1]));
        }
        foreach ($ids as $id) {
            if ($id && ! isset($pages[$id])) {
                $pages[$id] = (int) $row->ID;
            }
        }
    }

    set_transient('champis_net_exhibition_pages', $pages, DAY_IN_SECONDS);

    return $pages;
}

function champis_net_forget_pages() {
    delete_option('champis_net_species_page');
    delete_transient('champis_net_exhibition_pages');
}
add_action('save_post', 'champis_net_forget_pages');
add_action('deleted_post', 'champis_net_forget_pages');
add_action('trashed_post', 'champis_net_forget_pages');
add_action('untrashed_post', 'champis_net_forget_pages');

/**
 * L'adresse de la fiche d'une espèce : /species/{numéro}/{nom}/, ou
 * ?champis_species={numéro} si le site n'a pas de permaliens ; avec un
 * numéro de Catalogue of Life ($source 'col'), /taxon/{numéro}/{nom}/ ou
 * ?champis_taxon={numéro}.
 */
function champis_net_species_url($id, $name = '', $source = 'gbif') {
    $template = champis_net_species_url_template($source);
    $slug = sanitize_title($name);
    $id = $source === 'col' ? rawurlencode($id) : (string) absint($id);

    return str_replace(['{id}', '{slug}/', '{slug}'], [$id, $slug === '' ? '' : $slug . '/', $slug], $template);
}

/**
 * Le modèle de ces adresses, avec {id} et {slug}, pour les scripts (bloc
 * Exposition, recherche) : https://exemple.ch/species/{id}/{slug}/.
 */
function champis_net_species_url_template($source = 'gbif') {
    if (! get_option('permalink_structure')) {
        return add_query_arg($source === 'col' ? 'champis_taxon' : 'champis_species', '{id}', home_url('/'));
    }

    return home_url('/' . ($source === 'col' ? CHAMPIS_NET_TAXON_BASE : CHAMPIS_NET_SPECIES_BASE) . '/{id}/' . user_trailingslashit('{slug}'));
}

// /species/{numéro}/ et /taxon/{numéro}/, suivi ou non du nom.
function champis_net_species_rewrite() {
    add_rewrite_rule('^' . CHAMPIS_NET_SPECIES_BASE . '/([0-9]+)(?:/[^/]*)?/?$', 'index.php?champis_species=$matches[1]', 'top');
    add_rewrite_rule('^' . CHAMPIS_NET_TAXON_BASE . '/([A-Za-z0-9]{1,20})(?:/[^/]*)?/?$', 'index.php?champis_taxon=$matches[1]', 'top');
}
add_action('init', 'champis_net_species_rewrite');

// Une fois après l'activation ou une mise à jour qui change la règle.
function champis_net_species_flush_rules() {
    if (get_option('champis_net_species_rules') !== CHAMPIS_NET_SPECIES_RULES_VERSION) {
        flush_rewrite_rules(false);
        update_option('champis_net_species_rules', CHAMPIS_NET_SPECIES_RULES_VERSION, true);
    }
}
add_action('wp_loaded', 'champis_net_species_flush_rules');

add_filter('query_vars', function ($vars) {
    $vars[] = 'champis_species';
    $vars[] = 'champis_taxon';

    return $vars;
});

// /species/{numéro}/ et /taxon/{numéro}/ affichent la page porteuse ; sans
// elle, « page introuvable ».
add_filter('request', function ($vars) {
    $requested = array_intersect_key($vars, ['champis_species' => true, 'champis_taxon' => true]);
    if (! $requested) {
        return $vars;
    }

    $page_id = champis_net_species_page_id();
    if (! $page_id) {
        return ['error' => '404'];
    }

    return ['page_id' => $page_id] + $requested;
});

/**
 * La fiche que demande l'adresse : son référentiel et son numéro
 * (['gbif', 8168319] ou ['col', '5TYZ9']), 0 ou '' pour un numéro qui n'en
 * est pas un ; null hors des fiches.
 *
 * @return array{0: string, 1: int|string}|null
 */
function champis_net_requested_species() {
    $taxon = get_query_var('champis_taxon');
    if ($taxon !== '') {
        return ['col', is_string($taxon) && preg_match('/^[A-Za-z0-9]{1,20}$/', $taxon) ? $taxon : ''];
    }

    $id = get_query_var('champis_species');

    return $id === '' ? null : ['gbif', absint($id)];
}

// WordPress redirigerait ?page_id=N vers l'adresse de la page porteuse.
add_filter('redirect_canonical', function ($redirect_url) {
    return champis_net_requested_species() ? false : $redirect_url;
});

/**
 * L'adresse de la même fiche dans le référentiel du site, si elle est
 * demandée dans l'autre : un lien d'une liste d'espèces (numéros de GBIF),
 * ou une adresse d'avant un changement de réglage. Null si c'est déjà le
 * bon, ou si l'espèce n'a pas de numéro dans celui-ci : sa fiche s'affiche
 * alors telle qu'on la demande.
 */
function champis_net_species_redirect_url($requested) {
    list($source, $id) = $requested;
    $wanted = champis_net_species_source();

    if ($source === $wanted || ! $id) {
        return null;
    }

    $path = champis_net_species_paths($id, $source)['species'];
    $record = champis_net_api([$path => DAY_IN_SECONDS])[$path];
    $attributes = is_array($record) && isset($record['data']['attributes']) ? $record['data']['attributes'] : [];
    $counterpart = $wanted === 'col'
        ? (string) ($attributes['colId'] ?? '')
        : (! empty($attributes['gbifBacked']) ? (int) $record['data']['id'] : 0);

    // « Non déterminé » a un numéro chez l'un et l'autre, mais pas de fiche.
    $species = $counterpart ? champis_net_species($counterpart, $wanted) : null;
    if (! $species) {
        return null;
    }

    return champis_net_species_url($counterpart, $species['synonym']['canonicalName'] ?? $species['attributes']['canonicalName'] ?? '', $wanted);
}

// Une espèce que champis.net ne connaît pas, ou un site qui n'est pas
// autorisé : « page introuvable ».
add_action('wp', function () {
    $requested = champis_net_requested_species();
    if (! $requested || is_404()) {
        return;
    }

    // Provisoire (302) : le réglage du site peut changer.
    $redirect_url = champis_net_species_enabled() ? champis_net_species_redirect_url($requested) : null;
    if ($redirect_url) {
        wp_safe_redirect($redirect_url, 302, 'Champis.net');
        exit;
    }

    if (! champis_net_current_species()) {
        global $wp_query;
        $wp_query->set_404();
        status_header(404);
        nocache_headers();
    }
});

// --- L'espèce affichée ---

/**
 * L'espèce de la page affichée (/species/{numéro}/ ou /taxon/{numéro}/), ou
 * null : voir champis_net_species().
 */
function champis_net_current_species() {
    static $species = false;

    if ($species === false) {
        list($source, $id) = champis_net_requested_species() ?? ['gbif', 0];
        $species = $id && (int) get_queried_object_id() === champis_net_species_page_id() && champis_net_species_enabled()
            ? champis_net_species($id, $source)
            : null;
    }

    return $species;
}

/**
 * Une espèce de champis.net, pour sa fiche, par son numéro de GBIF ou de
 * Catalogue of Life ($source) : null si champis.net ne la connaît pas ou ne
 * répond pas.
 *
 * Pour un synonyme, champis.net donne l'espèce acceptée (les champs
 * synonym* décrivent alors le nom demandé) : la fiche est la sienne, avec
 * ses référentiels, demandés à son propre numéro.
 *
 * id : le numéro de l'espèce acceptée dans $source. gbifId : son numéro sur
 * champis.net, 0 si elle n'est que dans Catalogue of Life.
 *
 * @return array{source: string, id: int|string, gbifId: int, attributes: array, synonym: ?array, synonyms: array, children: array, exhibitions: array}|null
 */
function champis_net_species($id, $source = 'gbif') {
    // 0 : non déterminé ; 1000000000 : aucune espèce (champis.net).
    if (! $id || ($source === 'gbif' && ($id < 0 || $id === 1000000000))) {
        return null;
    }

    $fresh_for = static fn ($paths) => array_fill_keys($paths, DAY_IN_SECONDS);
    $observations_path = champis_net_embeddable_path($id, $source);
    $paths = champis_net_species_paths($id, $source);
    $responses = champis_net_api($fresh_for($paths) + [$observations_path => HOUR_IN_SECONDS]);

    $record = $responses[$paths['species']];
    if (! is_array($record) || empty($record['data']['attributes'])) {
        return null;
    }

    $attributes = $record['data']['attributes'];
    // « Non déterminé » et « aucune espèce », par leur numéro de Catalogue
    // of Life.
    if (! empty($attributes['gbifBacked']) && in_array((int) $record['data']['id'], [0, 1000000000], true)) {
        return null;
    }

    $accepted_id = $source === 'col' ? (string) ($attributes['synonymAcceptedColId'] ?? $id) : (int) $record['data']['id'];
    $synonym = null;

    if ($accepted_id && $accepted_id !== $id) {
        $synonym = [
            'canonicalName' => $attributes['synonymCanonicalName'] ?? '',
            'scientificName' => $attributes['synonymScientificName'] ?? '',
            'rank' => $attributes['synonymRank'] ?? '',
        ];
        $paths = champis_net_species_paths($accepted_id, $source);
        $responses = champis_net_api($fresh_for($paths)) + $responses;
        $accepted = $responses[$paths['species']];
        if (is_array($accepted) && ! empty($accepted['data']['attributes'])) {
            $record = $accepted;
            $attributes = $accepted['data']['attributes'];
        }
    }

    $list = static function ($response) use ($source) {
        return is_array($response) && isset($response['data']) && is_array($response['data'])
            ? array_map(static function ($item) use ($source) {
                $attributes = $item['attributes'] ?? [];
                $id = $source === 'col' ? (string) ($attributes['colId'] ?? '') : (int) ($attributes['gbifId'] ?? $item['id'] ?? 0);

                return ['id' => $id, 'source' => $source] + $attributes;
            }, $response['data'])
            : [];
    };
    $exhibitions = $responses[$observations_path];

    return [
        'source' => $source,
        'id' => $accepted_id,
        // Une fiche de Catalogue of Life dit si l'espèce a aussi un numéro
        // de GBIF (gbifBacked) : c'est alors celui de la réponse.
        'gbifId' => $source === 'gbif' ? $accepted_id : (empty($attributes['gbifBacked']) ? 0 : (int) $record['data']['id']),
        'attributes' => $attributes,
        'synonym' => $synonym,
        'synonyms' => $list($responses[$paths['synonyms']]),
        'children' => $list($responses[$paths['children']]),
        'exhibitions' => is_array($exhibitions) && isset($exhibitions['data']) && is_array($exhibitions['data']) ? $exhibitions['data'] : [],
    ];
}

function champis_net_species_paths($id, $source = 'gbif') {
    $filter = $source === 'col' ? '?filter%5BcolId%5D=' : '?filter%5BgbifId%5D=';
    $id = rawurlencode((string) $id);

    return [
        'species' => ($source === 'col' ? '/api/taxon/' : '/api/species/') . $id . '?includeReferences=true&vernacularName=true',
        'synonyms' => '/api/species-synonyms' . $filter . $id,
        'children' => '/api/species-children' . $filter . $id,
    ];
}

/**
 * Le nom de l'espèce suivi de ses premiers noms français, pour le titre de
 * l'onglet : « Amanita muscaria – Amanite tue-mouches ».
 */
function champis_net_species_title($species) {
    $title = (string) ($species['attributes']['canonicalName'] ?? '');
    $vernacular = trim(explode(',', (string) ($species['attributes']['vernacularName'] ?? ''))[0]);

    return $vernacular === '' ? $title : $title . ' – ' . $vernacular;
}

function champis_net_species_description($species) {
    $attributes = $species['attributes'];
    $name = trim((string) ($attributes['scientificName'] ?? $attributes['canonicalName'] ?? ''));
    $vernacular = trim((string) ($attributes['vernacularName'] ?? ''));
    $text = sprintf(
        /* translators: %s: species name, with its common names */
        __('%s: references, classification and synonyms.', 'champis-net'),
        $vernacular === '' ? $name : $name . ' (' . $vernacular . ')'
    );

    $years = array_unique(array_filter(array_map(static fn ($exhibition) => substr((string) ($exhibition['startDate'] ?? ''), 0, 4), $species['exhibitions'])));
    if ($years) {
        sort($years);
        /* translators: %s: years, for example "2023, 2025" */
        $text .= ' ' . sprintf(__('Our observations: %s.', 'champis-net'), implode(', ', $years));
    }

    return $text;
}

/**
 * Indexée par les moteurs de recherche seulement si une exposition de la
 * société l'a présentée, et à l'adresse de son nom accepté : les autres
 * fiches ne font que reprendre champis.net.
 */
function champis_net_species_indexable($species) {
    return ! empty($species['exhibitions']) && $species['synonym'] === null;
}

/** L'adresse de la fiche elle-même, celle de l'espèce acceptée. */
function champis_net_species_canonical_url($species) {
    return champis_net_species_url($species['id'], $species['attributes']['canonicalName'] ?? '', $species['source']);
}

// --- Titre, adresse canonique et moteurs de recherche ---

// Le titre de la page porteuse devient le nom de l'espèce (en italique,
// avec son auteur), seulement là où il est le titre de la page affichée,
// dans la boucle principale : pas dans un menu ni une liste des pages
// (wp_list_pages(), le menu par défaut des thèmes classiques), écrits hors
// de la boucle.
add_filter('the_title', function ($title, $post_id = 0) {
    $species = is_admin() || ! in_the_loop() ? null : champis_net_current_species();

    if (! $species || (int) $post_id !== champis_net_species_page_id() || (int) $post_id !== (int) get_queried_object_id()) {
        return $title;
    }

    return champis_net_species_heading_html($species['attributes']);
}, 10, 2);

add_filter('document_title_parts', function ($parts) {
    $species = champis_net_current_species();
    if ($species) {
        $parts['title'] = champis_net_species_title($species);
    }

    return $parts;
});

add_filter('get_canonical_url', function ($url, $post) {
    $species = champis_net_current_species();
    if ($species && $post && (int) $post->ID === champis_net_species_page_id()) {
        return champis_net_species_canonical_url($species);
    }

    return $url;
}, 10, 2);

add_filter('wp_robots', function ($robots) {
    $species = champis_net_current_species();
    if ($species && ! champis_net_species_indexable($species)) {
        $robots['noindex'] = true;
        $robots['follow'] = true;
        unset($robots['index']);
    }

    return $robots;
});

// La description, sans extension de référencement qui l'écrive.
add_action('wp_head', function () {
    $species = champis_net_current_species();
    if ($species && ! defined('RANK_MATH_VERSION') && ! defined('WPSEO_VERSION')) {
        echo '<meta name="description" content="' . esc_attr(champis_net_species_description($species)) . '" />' . "\n";
    }
}, 1);

// Rank Math et Yoast SEO écrivent leurs propres balises pour la page
// porteuse : celles de l'espèce à la place.
function champis_net_seo_title($title) {
    $species = champis_net_current_species();

    return $species ? champis_net_species_title($species) . ' – ' . get_bloginfo('name') : $title;
}

function champis_net_seo_description($description) {
    $species = champis_net_current_species();

    return $species ? champis_net_species_description($species) : $description;
}

function champis_net_seo_canonical($canonical) {
    $species = champis_net_current_species();

    return $species ? champis_net_species_canonical_url($species) : $canonical;
}

add_filter('rank_math/frontend/title', 'champis_net_seo_title');
add_filter('rank_math/frontend/description', 'champis_net_seo_description');
add_filter('rank_math/frontend/canonical', 'champis_net_seo_canonical');
add_filter('rank_math/opengraph/url', 'champis_net_seo_canonical');
add_filter('rank_math/frontend/robots', function ($robots) {
    $species = champis_net_current_species();
    if ($species && ! champis_net_species_indexable($species)) {
        $robots['index'] = 'noindex';
        $robots['follow'] = 'follow';
    }

    return $robots;
});

add_filter('wpseo_title', 'champis_net_seo_title');
add_filter('wpseo_metadesc', 'champis_net_seo_description');
add_filter('wpseo_canonical', 'champis_net_seo_canonical');
add_filter('wpseo_opengraph_url', 'champis_net_seo_canonical');
add_filter('wpseo_robots', function ($robots) {
    $species = champis_net_current_species();

    return $species && ! champis_net_species_indexable($species) ? 'noindex, follow' : $robots;
});

// --- Affichage ---

/**
 * Un nom scientifique en HTML : en italique du genre à la forme, comme
 * l'usage le veut, sauf les mots ajoutés au nom (« cf. », « var. »,
 * « sp. »...) ; en romain au-dessus du genre (famille, ordre...).
 */
function champis_net_species_name_html($name, $rank = '') {
    $name = trim((string) $name);
    if ($name === '') {
        return '';
    }

    if (in_array($rank, ['Famille', 'Ordre', 'Classe', 'Embranchement', 'Règne'], true)) {
        return esc_html($name);
    }

    $markers = ['cf.', 'aff.', 'sp.', 'spp.', 's.l.', 's.str.', 'subsp.', 'ssp.', 'var.', 'f.'];
    $html = '';
    $italic = [];
    foreach (preg_split('/\s+/', $name) as $word) {
        if (in_array(strtolower($word), $markers, true)) {
            $html .= ($italic ? '<i>' . esc_html(implode(' ', $italic)) . '</i> ' : '') . esc_html($word) . ' ';
            $italic = [];
        } else {
            $italic[] = $word;
        }
    }
    if ($italic) {
        $html .= '<i>' . esc_html(implode(' ', $italic)) . '</i>';
    }

    return trim($html);
}

/**
 * Le nom scientifique complet en HTML, son auteur en romain :
 * « <i>Amanita muscaria</i> (L.) Lam. ».
 */
function champis_net_scientific_name_html($canonical_name, $scientific_name, $rank = '') {
    $canonical_name = trim((string) $canonical_name);
    $scientific_name = trim((string) $scientific_name);
    $author = $canonical_name !== '' && strpos($scientific_name, $canonical_name) === 0
        ? trim(substr($scientific_name, strlen($canonical_name)))
        : '';

    // « Amanita sp. » pour le genre Amanita, mais son nom complet
    // « Amanita Dill. ex Boehm., 1760 » : le nom sans « sp. », puis l'auteur.
    if ($author === '' && preg_match('/^(.*\S)\s+sp\.$/', $canonical_name, $matches) && strpos($scientific_name, $matches[1] . ' ') === 0) {
        return champis_net_species_name_html($matches[1], $rank) . ' <span class="champis-species-author">' . esc_html(trim(substr($scientific_name, strlen($matches[1])))) . '</span>';
    }

    $html = champis_net_species_name_html($canonical_name !== '' ? $canonical_name : $scientific_name, $rank);

    return $author === '' ? $html : $html . ' <span class="champis-species-author">' . esc_html($author) . '</span>';
}

function champis_net_species_heading_html($attributes) {
    return champis_net_scientific_name_html($attributes['canonicalName'] ?? '', $attributes['scientificName'] ?? '', $attributes['rank'] ?? '');
}

/**
 * Un lien vers une autre fiche du site (synonyme, taxon parent ou enfant) :
 * rel="nofollow", pour que les robots ne parcourent pas toute la
 * classification de champis.net depuis le site.
 */
function champis_net_species_link_html($id, $canonical_name, $label_html, $source = 'gbif') {
    return '<a href="' . esc_url(champis_net_species_url($id, $canonical_name, $source)) . '" rel="nofollow">' . $label_html . '</a>';
}

/**
 * « 18–19 octobre 2025 », « 30 septembre – 1er octobre 2025 » ou
 * « 7 novembre 2026 », dans la langue du site : les formats de date sont
 * traduisibles (« October 18–19, 2025 » en anglais).
 */
function champis_net_format_dates($start, $end = null) {
    $start_time = strtotime((string) $start . ' 12:00:00 UTC');
    if (! $start_time) {
        return '';
    }

    $timezone = new DateTimeZone('UTC');
    /* translators: date format of a single day, see https://www.php.net/manual/datetime.format.php */
    $full = _x('F j, Y', 'single date', 'champis-net');
    $end_time = $end ? strtotime((string) $end . ' 12:00:00 UTC') : false;
    if (! $end_time || $end_time === $start_time) {
        return wp_date($full, $start_time, $timezone);
    }

    if (wp_date('Y-m', $start_time, $timezone) === wp_date('Y-m', $end_time, $timezone)) {
        /* translators: date formats of a range within one month ("October 18–19, 2025"): its first day, then its last day */
        return wp_date(_x('F j', 'first day of a range within one month', 'champis-net'), $start_time, $timezone) . '–' . wp_date(_x('j, Y', 'last day of a range within one month', 'champis-net'), $end_time, $timezone);
    }

    /* translators: date format of the first day of a range within one year ("September 30 – October 1, 2025") */
    $start_format = wp_date('Y', $start_time, $timezone) === wp_date('Y', $end_time, $timezone) ? _x('F j', 'first day of a range within one year', 'champis-net') : $full;

    return wp_date($start_format, $start_time, $timezone) . ' – ' . wp_date($full, $end_time, $timezone);
}

/**
 * Les rangs et les statuts que champis.net donne déjà traduits en français
 * (SpeciesCorrectionLookup::RANK_LABELS, côté champis-species), dans la
 * langue du site. Une valeur inconnue reste telle quelle.
 */
function champis_net_taxon_label($value) {
    $labels = [
        'Espèce' => __('Species', 'champis-net'),
        'Genre' => __('Genus', 'champis-net'),
        'Famille' => __('Family', 'champis-net'),
        'Ordre' => __('Order', 'champis-net'),
        'Classe' => __('Class', 'champis-net'),
        'Embranchement' => __('Phylum', 'champis-net'),
        'Règne' => __('Kingdom', 'champis-net'),
        'Sous-espèce' => __('Subspecies', 'champis-net'),
        'Variété' => __('Variety', 'champis-net'),
        'Forme' => __('Form', 'champis-net'),
        'Valide' => __('Accepted', 'champis-net'),
        'Synonyme' => __('Synonym', 'champis-net'),
    ];

    return $labels[$value] ?? $value;
}

/**
 * « GBIF : », « Règne : » : le libellé d'une ligne des cadres de la fiche,
 * avec la ponctuation de la langue du site (« GBIF: » en anglais).
 */
function champis_net_label_html($label) {
    /* translators: %s: a label, such as "GBIF" or "Kingdom" */
    return '<span class="champis-species-source">' . esc_html(sprintf(__('%s:', 'champis-net'), $label)) . '</span> ';
}

/**
 * La fiche d'une espèce, pour le bloc « Fiche espèce champis.net ».
 *
 * @param array $species champis_net_species()
 * @param bool $show_name le nom en tête de la fiche, pour un thème qui
 *   n'affiche pas le titre de la page
 */
function champis_net_render_species($species, $show_name = false) {
    $attributes = $species['attributes'];
    $rank = (string) ($attributes['rank'] ?? '');

    ob_start();

    $kind = array_map('champis_net_taxon_label', array_filter([$rank, $attributes['status'] ?? '']));
    if ($kind) {
        echo '<p class="champis-species-kind">' . esc_html(implode(' · ', $kind)) . '</p>';
    }

    if ($show_name) {
        echo '<p class="champis-species-name">' . champis_net_species_heading_html($attributes) . '</p>'; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- échappé par champis_net_species_heading_html().
    }

    if (! empty($attributes['vernacularName'])) {
        echo '<p class="champis-species-vernacular">' . esc_html($attributes['vernacularName']) . '</p>';
    }

    if ($species['synonym'] !== null) {
        echo '<p class="champis-species-note">'
            . sprintf(
                /* translators: %s: the name searched for, a synonym */
                esc_html__('%s is a synonym: this is the page of the accepted name.', 'champis-net'),
                champis_net_scientific_name_html($species['synonym']['canonicalName'], $species['synonym']['scientificName'], $species['synonym']['rank'])
            ) // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- échappé.
            . '</p>';
    }

    if (! empty($attributes['basionymId']) && ! empty($attributes['basionym'])) {
        echo '<p class="champis-species-basionym">'
            . sprintf(
                /* translators: %s: the basionym, with a link to its page */
                esc_html__('Basionym: %s', 'champis-net'),
                champis_net_species_link_html((int) $attributes['basionymId'], '', esc_html($attributes['basionym']))
            ) // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- échappé.
            . '</p>';
    }

    champis_net_render_species_gallery($species);
    champis_net_render_species_exhibitions($species);

    echo '<div class="champis-species-boxes">';
    champis_net_render_species_references($species);
    champis_net_render_species_classification($species);

    if ($species['children']) {
        champis_net_render_species_list(__('Child taxa', 'champis-net'), $species['children']);
    }
    if ($species['synonyms']) {
        champis_net_render_species_list(__('Synonyms', 'champis-net'), $species['synonyms']);
    }
    echo '</div>';

    return ob_get_clean();
}

/**
 * L'adresse d'une liste (exposition, sortie) : la page du site qui la
 * montre (champis_net_exhibition_pages()), sinon champis.net.
 */
function champis_net_exhibition_url($exhibition_id) {
    $pages = champis_net_exhibition_pages();

    return isset($pages[$exhibition_id]) ? get_permalink($pages[$exhibition_id]) : CHAMPIS_FLARUM_API_BASE . '/expo/' . $exhibition_id;
}

/**
 * « Nos observations » : les listes de la société (expositions, sorties,
 * inventaires...) où figure l'espèce, les plus récentes d'abord. Une ligne
 * par liste : sa date à gauche, son nom (lien vers sa page) et, dessous, son
 * lieu, le numéro de l'espèce et le nom noté s'il diffère. Rien si l'espèce
 * ne figure dans aucune.
 */
function champis_net_render_species_exhibitions($species) {
    $exhibitions = $species['exhibitions'];
    if (! $exhibitions) {
        return;
    }

    $societies = array_unique(array_column((array) champis_net_site_exhibitions(), 'societyName'));
    $accepted_name = (string) ($species['attributes']['canonicalName'] ?? '');

    echo '<section class="champis-species-observations"><h2>' . esc_html__('Our observations', 'champis-net') . '</h2><ul class="champis-species-observations-list">';
    foreach ($exhibitions as $exhibition) {
        $start = (string) ($exhibition['startDate'] ?? '');
        $meta = array_map('esc_html', array_filter([
            $exhibition['location'] ?? '',
            count($societies) > 1 ? ($exhibition['societyName'] ?? '') : '',
        ]));

        foreach ($exhibition['findings'] ?? [] as $finding) {
            if (! empty($finding['label'])) {
                /* translators: %s: the species number in the list */
                $meta[] = esc_html(sprintf(__('no. %s', 'champis-net'), $finding['label']));
            }
            if (! empty($finding['canonicalName']) && $finding['canonicalName'] !== $accepted_name) {
                /* translators: %s: the name under which the species was listed */
                $meta[] = sprintf(esc_html__('as %s', 'champis-net'), champis_net_species_name_html($finding['canonicalName']));
            }
        }

        echo '<li class="champis-species-observation">'
            . '<time class="champis-species-observation-date" datetime="' . esc_attr($start) . '">' . esc_html(champis_net_format_dates($start, $exhibition['endDate'] ?? null)) . '</time>'
            . '<span class="champis-species-observation-body">'
            . '<a class="champis-species-observation-title" href="' . esc_url(champis_net_exhibition_url((int) ($exhibition['id'] ?? 0))) . '">' . esc_html($exhibition['name'] ?? '') . '</a>'
            . ($meta ? '<span class="champis-species-observation-meta">' . implode(' · ', $meta) . '</span>' : '') // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- échappé ci-dessus.
            . '</span></li>';
    }
    echo '</ul></section>';
}

/**
 * Le diaporama des photos de l'espèce prises lors de nos observations, en tête de
 * fiche comme sur champis.net : une photo à la fois, légendée du nom de
 * l'espèce (tel que la liste l'a noté) et de son numéro, puis de la liste et
 * de sa date. Les plus récentes d'abord.
 *
 * Écrit en entier dans la page (les moteurs de recherche voient les photos
 * et leurs légendes) : une rangée que l'on fait défiler du doigt, une photo
 * par cran (scroll-snap) ; species-gallery.js y ajoute les flèches, le
 * compteur, le clavier et le plein écran (la visionneuse des listes
 * d'espèces, ouverte par un clic sur la photo ou le bouton du coin). Chaque
 * photo est la miniature de champis.net (800 px), liée à la photo entière,
 * que la visionneuse affiche.
 */
function champis_net_render_species_gallery($species) {
    $slides = [];

    foreach ($species['exhibitions'] as $exhibition) {
        $list_html = '<a href="' . esc_url(champis_net_exhibition_url((int) ($exhibition['id'] ?? 0))) . '">' . esc_html($exhibition['name'] ?? '') . '</a>';
        $dates = champis_net_format_dates($exhibition['startDate'] ?? '', $exhibition['endDate'] ?? null);
        if ($dates !== '') {
            $list_html .= ', ' . esc_html($dates);
        }

        foreach ($exhibition['findings'] ?? [] as $finding) {
            $name = (string) ($finding['canonicalName'] ?? $species['attributes']['canonicalName'] ?? '');
            /* translators: %s: the species number in the list */
            $name_html = champis_net_species_name_html($name) . (! empty($finding['label']) ? ', ' . esc_html(sprintf(__('no. %s', 'champis-net'), $finding['label'])) : '');
            $alt = trim($name . ', ' . ($exhibition['name'] ?? '') . ($dates !== '' ? ', ' . $dates : ''), ', ');

            foreach ($finding['photos'] ?? [] as $photo) {
                if (! empty($photo['url'])) {
                    $slides[] = [$photo, $name_html, $list_html, $alt];
                }
            }
        }
    }

    if (! $slides) {
        return;
    }

    wp_enqueue_script('champis-species-gallery');
    $count = count($slides);

    echo '<section class="champis-species-gallery" aria-label="' . esc_attr__('Photos from our observations', 'champis-net') . '">';
    echo '<div class="champis-species-gallery-viewer">';
    echo '<ul class="champis-species-gallery-track" tabindex="0" aria-label="' . esc_attr(sprintf(/* translators: %d: number of photos */ _n('%d photo', '%d photos', $count, 'champis-net'), $count)) . '">';

    foreach ($slides as $index => list($photo, $name_html, $list_html, $alt)) {
        $size = ! empty($photo['width']) && ! empty($photo['height'])
            ? ' width="' . absint($photo['width']) . '" height="' . absint($photo['height']) . '"'
            : '';
        // Les deux premières tout de suite, les suivantes à l'approche.
        $loading = $index < 2 ? '' : ' loading="lazy"';

        echo '<li class="champis-species-gallery-slide"><figure>'
            . '<a class="champis-species-gallery-photo" href="' . esc_url($photo['url']) . '">'
            . '<img src="' . esc_url(! empty($photo['thumbnailUrl']) ? $photo['thumbnailUrl'] : $photo['url']) . '" alt="' . esc_attr($alt) . '"' . $size . $loading . ' decoding="async"></a>'
            . '<figcaption><span class="champis-species-gallery-name">' . $name_html . '</span>' // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- échappé ci-dessus.
            . '<span class="champis-species-gallery-list">' . $list_html . '</span></figcaption>' // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- échappé ci-dessus.
            . '</figure></li>';
    }

    echo '</ul>';

    $icon = static fn ($path) => '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="' . $path . '"/></svg>';
    echo '<button type="button" class="champis-species-gallery-expand" aria-label="' . esc_attr__('Show fullscreen', 'champis-net') . '" title="' . esc_attr__('Fullscreen', 'champis-net') . '" hidden>' . $icon('M5 19h3v2H3v-5h2v3zm0-14v3H3V3h5v2H5zm14 14v-3h2v5h-5v-2h3zM16 5V3h5v5h-2V5h-3z') . '</button>'; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- SVG fixe.

    if ($count > 1) {
        $arrow = $icon;
        echo '<button type="button" class="champis-species-gallery-nav champis-species-gallery-prev" aria-label="' . esc_attr__('Previous photo', 'champis-net') . '" hidden>' . $arrow('M14 18l-6-6 6-6 1.4 1.4-4.6 4.6 4.6 4.6z') . '</button>'; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- SVG fixe.
        echo '<button type="button" class="champis-species-gallery-nav champis-species-gallery-next" aria-label="' . esc_attr__('Next photo', 'champis-net') . '" hidden>' . $arrow('M12.6 12 8 7.4 9.4 6l6 6-6 6L8 16.6z') . '</button>'; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- SVG fixe.
        echo '<p class="champis-species-gallery-count" aria-live="polite" hidden>1 / ' . (int) $count . '</p>';
    }

    echo '</div></section>';
}

function champis_net_render_species_references($species) {
    $attributes = $species['attributes'];
    $canonical_name = (string) ($attributes['canonicalName'] ?? '');
    $links = [];

    // Une espèce que champis.net a numérotée lui-même (au-dessus de
    // 1000000000) n'a pas de page chez GBIF ; chez Catalogue of Life, si
    // elle en vient.
    $col_id = $species['source'] === 'col' ? $species['id'] : (string) ($attributes['colId'] ?? '');
    if ($species['source'] === 'gbif' && $species['id'] < 1000000000) {
        $links[] = ['GBIF', 'https://www.gbif.org/species/' . $species['id'], champis_net_species_heading_html($attributes)];
    } elseif ($col_id !== '') {
        $links[] = ['Catalogue of Life', 'https://www.catalogueoflife.org/data/taxon/' . rawurlencode($col_id), champis_net_species_heading_html($attributes)];
    }

    if (! empty($attributes['inpnUrl'])) {
        $links[] = ['INPN', $attributes['inpnUrl'], esc_html($attributes['inpnLabel'] ?? $canonical_name)];
    }
    if (! empty($attributes['speciesFungorumUrl'])) {
        $links[] = ['Species Fungorum', $attributes['speciesFungorumUrl'], esc_html($attributes['speciesFungorumLabel'] ?? $canonical_name)];
    }

    // MycoBank et MycoDB : construits depuis le nom, comme sur champis.net,
    // pour une espèce de champignon seulement (« Genre épithète »).
    $words = preg_split('/\s+/', trim($canonical_name));
    if (($attributes['rank'] ?? '') === 'Espèce' && ($attributes['kingdom'] ?? '') === 'Fungi' && count($words) >= 2) {
        $genus = $words[0];
        $epithet = end($words);
        $links[] = ['MycoBank', 'https://www.mycobank.org/name/' . rawurlencode($genus . ' ' . $epithet), esc_html($canonical_name)];
        $links[] = ['MycoDB', 'https://www.mycodb.fr/fiche.php?genre=' . rawurlencode($genus) . '&espece=' . rawurlencode($epithet), esc_html($canonical_name)];
    }

    // Champis.net : sa page de l'espèce (photos, discussions, clés) porte le
    // même numéro que celle de GBIF ; elle s'affiche dans le référentiel que
    // préfère le visiteur.
    $champis_path = $species['gbifId'] ? '/species/' . $species['gbifId'] : '/taxon/' . rawurlencode($species['id']);
    $links[] = ['Champis.net', CHAMPIS_FLARUM_API_BASE . $champis_path . '/' . sanitize_title($canonical_name), champis_net_species_heading_html($attributes)];

    // Catalogue of Life ne donne que l'adresse de la Liste rouge, sans la
    // catégorie.
    if (! empty($attributes['iucnCategoryLabel']) || ! empty($attributes['iucnUrl'])) {
        $links[] = [__('Red List (IUCN)', 'champis-net'), $attributes['iucnUrl'] ?? '', esc_html(! empty($attributes['iucnCategoryLabel']) ? $attributes['iucnCategoryLabel'] : $canonical_name)];
    }

    echo '<section class="champis-species-box"><h2>' . esc_html__('References', 'champis-net') . '</h2><ul>';
    foreach ($links as list($source, $url, $label_html)) {
        echo '<li>' . champis_net_label_html($source) // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- échappé.
            . ($url ? '<a href="' . esc_url($url) . '">' . $label_html . '</a>' : $label_html) // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- échappé ci-dessus.
            . '</li>';
    }
    echo '</ul></section>';
}

function champis_net_render_species_classification($species) {
    $attributes = $species['attributes'];
    $source = $species['source'];
    $levels = [
        'kingdom' => __('Kingdom', 'champis-net'),
        'phylum' => __('Phylum', 'champis-net'),
        'class' => __('Class', 'champis-net'),
        'order' => __('Order', 'champis-net'),
        'family' => __('Family', 'champis-net'),
        'genus' => __('Genus', 'champis-net'),
    ];

    $items = [];
    foreach ($levels as $field => $label) {
        $name = (string) ($attributes[$field] ?? '');
        $key = $source === 'col' ? (string) ($attributes[$field . 'ColId'] ?? '') : (int) ($attributes[$field . 'Key'] ?? 0);
        if ($name === '') {
            continue;
        }

        $name_html = $field === 'genus' ? '<i>' . esc_html($name) . '</i>' : esc_html($name);
        // Le genre a pour fiche « Amanita sp. » sur champis.net.
        $slug_name = $attributes['classificationSlugs'][$field] ?? $name;
        $items[] = '<li>' . champis_net_label_html($label)
            . ($key && $key !== $species['id'] ? champis_net_species_link_html($key, $slug_name, $name_html, $source) : $name_html)
            . '</li>';
    }

    if (! $items) {
        return;
    }

    echo '<section class="champis-species-box"><h2>' . esc_html__('Classification', 'champis-net') . '</h2><ul>' . implode('', $items) . '</ul></section>'; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- échappé ci-dessus.
}

/**
 * Taxons enfants ou synonymes : les 15 premiers, les autres dans un volet
 * à ouvrir (sans script).
 */
function champis_net_render_species_list($title, $items) {
    $html = array_map(static function ($item) {
        $name_html = champis_net_scientific_name_html($item['canonicalName'] ?? '', $item['scientificName'] ?? '');

        return '<li>' . ($item['id'] ? champis_net_species_link_html($item['id'], $item['pageSlug'] ?? $item['canonicalName'] ?? '', $name_html, $item['source']) : $name_html) . '</li>';
    }, $items);

    echo '<section class="champis-species-box"><h2>' . esc_html($title) . '</h2><ul>' . implode('', array_slice($html, 0, 15)) . '</ul>'; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- échappé ci-dessus.
    if (count($html) > 15) {
        echo '<details><summary>' . esc_html(sprintf(/* translators: %d: number of other names */ _n('Show %d more', 'Show %d more', count($html) - 15, 'champis-net'), count($html) - 15)) . '</summary><ul>' . implode('', array_slice($html, 15)) . '</ul></details>'; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- échappé ci-dessus.
    }
    echo '</section>';
}

/**
 * La recherche d'espèce (species-search.js), pour la page porteuse : son
 * libellé dans un titre <h2>, de la taille des autres parties de la fiche.
 */
function champis_net_species_search_html($label = '') {
    wp_enqueue_script('champis-species-search');
    $source = champis_net_species_source();

    return '<div class="champis-species-search" data-species-url="' . esc_attr(champis_net_species_url_template($source)) . '" data-source="' . esc_attr($source) . '" data-heading="2"'
        . ($label !== '' ? ' data-label="' . esc_attr($label) . '"' : '')
        . '></div>';
}
