<?php
/**
 * Champis.net
 *
 * @package           PluginPackage
 * @author            Félicien Corbat
 * @copyright         2021 Champis.net
 * @license           GPL-2.0-or-later
 *
 * @wordpress-plugin
 * Plugin Name:       Champis.net
 * Plugin URI:        https://champis.net/article/2011478
 * Description:       Shows the upcoming mycological events and the species lists of exhibitions published on the champis.net forum, species pages with their search, and the Mycoclé identification keys.
 * Version:           4.2.0
 * Requires at least: 6.6
 * Requires PHP:      7.4
 * Author:            Félicien Corbat
 * Author URI:        https://champis.net
 * License:           GPL v2 or later
 * License URI:       http://www.gnu.org/licenses/gpl-2.0.txt
 */

/*
Champis.net is free software: you can redistribute it and/or modify
it under the terms of the GNU General Public License as published by
the Free Software Foundation, either version 2 of the License, or
any later version.
 
Champis.net is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
GNU General Public License for more details.
*/

// --- Traductions ---
//
// Les textes du plugin sont en anglais ; les traductions (français de France,
// de Belgique et du Canada ; WordPress n'a pas de français de Suisse, les
// sites suisses romands utilisent celui de France) viennent des paquets de
// langue de translate.wordpress.org et, en attendant qu'ils soient publiés, du
// dossier languages/ du plugin : .mo et .l10n.php pour le PHP, .json pour
// les scripts (wp i18n make-json).
define('CHAMPIS_NET_LANGUAGES', plugin_dir_path(__FILE__) . 'languages');

function champis_net_load_textdomain() {
    load_plugin_textdomain('champis-net', false, dirname(plugin_basename(__FILE__)) . '/languages');
}
add_action('init', 'champis_net_load_textdomain', 1);

// Les traductions des scripts du site, déclarés plus bas.
function champis_net_script_translations() {
    foreach (['champis-expo', 'champis-events-flarum', 'champis-cles', 'champis-species-search', 'champis-species-gallery'] as $handle) {
        wp_set_script_translations($handle, 'champis-net', CHAMPIS_NET_LANGUAGES);
    }

    // Les scripts des blocs dans l'éditeur : WordPress leur donne déjà les
    // paquets de langue (textdomain de block.json) ; le dossier du plugin en
    // plus.
    $registry = WP_Block_Type_Registry::get_instance();
    foreach (['expo', 'evenements', 'cles', 'espece', 'recherche-espece'] as $name) {
        $block_type = $registry->get_registered('champis-net/' . $name);
        foreach ($block_type ? $block_type->editor_script_handles : [] as $handle) {
            wp_set_script_translations($handle, 'champis-net', CHAMPIS_NET_LANGUAGES);
        }
    }
}
add_action('init', 'champis_net_script_translations', 20);

// Les scripts React ne sont que déclarés ici (wp_register_script) : chaque
// filtre the_content ci-dessous ne les met en file (wp_enqueue_script) que
// s'il trouve son shortcode, et chaque bloc (src/, compilé dans build/)
// les a comme viewScript, que WordPress met en file quand il affiche le
// bloc - les pages sans widget ne les téléchargent pas. Ça marche parce
// qu'ils sont chargés en pied de page, imprimé après le contenu.
//
// Déclarés dès init, et pas au crochet wp_enqueue_scripts : un thème à
// blocs affiche le contenu de la page avant wp_head(), donc avant ce
// crochet.

// Le forum champis.net (Flarum depuis le 10 octobre 2026), lu directement
// par le navigateur du visiteur : CORS y est ouvert pour les expositions
// et les événements (AllowCorsForPublicExhibitions et
// AllowCorsForUpcomingEvents côté champis-flarum). Pour tester avec une
// autre instance, par exemple une copie locale du forum, définir cette
// constante dans wp-config.php.
if (! defined('CHAMPIS_FLARUM_API_BASE')) {
    define('CHAMPIS_FLARUM_API_BASE', 'https://champis.net');
}

// L'API des clés de détermination Mycoclé (dépôt github.com/Mycocle/cles),
// lue elle aussi par le navigateur du visiteur, CORS ouvert à tout site.
// Pour tester avec une copie locale, définir cette constante dans
// wp-config.php (par exemple https://mycocle-api.ddev.site).
if (! defined('CHAMPIS_CLES_API_BASE')) {
    define('CHAMPIS_CLES_API_BASE', 'https://api.mycolim.fr');
}

// L'adresse du site telle que champis.net la compare aux « Domaines
// autorisés (partage externe) » d'une société : celle de sa page d'accueil.
// Pour tester une copie locale du site (https://exemple.ddev.site) avec les
// expositions et les fiches espèces du vrai site, définir cette constante
// dans wp-config.php : define('CHAMPIS_NET_SITE_ORIGIN', 'https://www.exemple.ch');

// La page d'aide de l'extension sur champis.net : liste des extensions
// (champis_net_plugin_row_meta() plus bas), réglages des blocs
// (src/help-link.js) et readme.
define('CHAMPIS_NET_HELP_URL', 'https://champis.net/article/2011478');

// --- Expositions ---

// Place réservée à la liste tant qu'elle se charge (style en ligne : la
// feuille de style n'arrive qu'avec le script) : la hauteur de l'écran, au
// plus celle d'une liste de $page_size espèces. La suite de la page ne saute
// plus quand la liste arrive (CLS) ; expo.jsx retire la réserve dès que la
// liste, ou un message, est affichée.
function champis_net_expo_reserved_style($page_size = 20) {
    return 'min-height:min(100vh,' . (250 + 45 * max(1, (int) $page_size)) . 'px)';
}

// Injecte les div cibles à la place des shortcodes [champis-expo-N]. Seul
// sur sa ligne, le shortcode a déjà été entouré d'un <p> par wpautop
// (priorité 10, ce filtre-ci est à 20) : le <p> est remplacé avec lui, un
// <div> dans un <p> n'étant pas du HTML valide (le navigateur coupe le
// paragraphe et laisse des marges vides autour du widget).
function champis_net_add_expo_react($content) {
    return preg_replace_callback(
        '#<p>\s*\[champis-expo-(\d+)\]\s*</p>|\[champis-expo-(\d+)\]#',
        function ($matches) {
            $id = $matches[1] !== '' ? $matches[1] : $matches[2];
            wp_enqueue_script('champis-expo');
            return '<div class="champis-expo" data-exhibition-id="' . esc_attr($id) . '" style="' . esc_attr(champis_net_expo_reserved_style()) . '"></div>';
        },
        $content
    );
}
add_filter('the_content', 'champis_net_add_expo_react', 20);

// Déclare le script React compilé, avec l'URL de base de l'API Flarum
// injectée en JS (window.champisExpoConfig.apiBase) plutôt que codée en
// dur dans le bundle - un changement de domaine (dev -> prod) ne demande
// alors qu'un changement de la constante ci-dessus, pas une recompilation.
// React vient de WordPress (voir build.mjs) ; les fichiers Excel et PDF,
// de champis.net.
function champis_register_expo_react() {
    wp_register_script(
        'champis-expo',
        plugin_dir_url(__FILE__) . 'assets/dist/expo.js',
        ['react', 'react-dom', 'react-jsx-runtime', 'wp-i18n'],
        filemtime(plugin_dir_path(__FILE__) . 'assets/dist/expo.js'),
        true
    );
    wp_localize_script('champis-expo', 'champisExpoConfig', [
        'apiBase' => CHAMPIS_FLARUM_API_BASE,
    ]);
}
add_action('init', 'champis_register_expo_react');

// --- Prochains événements ---
//
// Pas de paramètre de nombre d'événements dans le shortcode pour l'instant
// (data-limit fixé à 10, même défaut que côté Flarum) - à ajouter si
// besoin plus tard.
//
// Le <p> que wpautop a mis autour du shortcode seul sur sa ligne est
// remplacé avec lui - voir champis_net_add_expo_react().
function champis_net_add_events_react($content) {
    return preg_replace_callback(
        '#<p>\s*\[champis-evenements\]\s*</p>|\[champis-evenements\]#',
        function () {
            wp_enqueue_script('champis-events-flarum');
            return '<div class="champis-events-flarum" data-limit="10"></div>';
        },
        $content
    );
}
add_filter('the_content', 'champis_net_add_events_react', 20);

function champis_register_events_react() {
    wp_register_script(
        'champis-events-flarum',
        plugin_dir_url(__FILE__) . 'assets/dist/events.js',
        ['react', 'react-dom', 'react-jsx-runtime', 'wp-i18n'],
        filemtime(plugin_dir_path(__FILE__) . 'assets/dist/events.js'),
        true
    );
    wp_localize_script('champis-events-flarum', 'champisEventsConfig', [
        'apiBase' => CHAMPIS_FLARUM_API_BASE,
    ]);
}
add_action('init', 'champis_register_events_react');

// --- Clés de détermination ---
//
// [champis-cles] : les clés de détermination Mycoclé (cles.js), toutes ou
// d'abord celles d'une langue : [champis-cles langue="Français"] (ou son
// code, langue="fr"). Un vrai
// code court (add_shortcode), contrairement aux deux autres dont le nom
// contient le numéro : WordPress lit l'attribut, et retire lui-même le <p>
// que wpautop met autour du code court seul sur sa ligne
// (shortcode_unautop).
function champis_net_cles_shortcode($atts) {
    $atts = shortcode_atts(['langue' => ''], $atts, 'champis-cles');
    wp_enqueue_script('champis-cles');

    return '<div class="champis-cles" data-language="' . esc_attr(sanitize_text_field($atts['langue'])) . '"></div>';
}
add_shortcode('champis-cles', 'champis_net_cles_shortcode');

function champis_register_cles_react() {
    wp_register_script(
        'champis-cles',
        plugin_dir_url(__FILE__) . 'assets/dist/cles.js',
        ['react', 'react-dom', 'react-jsx-runtime', 'wp-i18n'],
        filemtime(plugin_dir_path(__FILE__) . 'assets/dist/cles.js'),
        true
    );
    wp_localize_script('champis-cles', 'champisClesConfig', [
        'apiBase' => CHAMPIS_CLES_API_BASE,
    ]);
}
add_action('init', 'champis_register_cles_react');

// --- Fiches espèces et recherche d'espèce ---
//
// Les pages /taxon/{numéro}/ et leurs données : includes/species.php.
// La recherche (species-search.js) : le bloc « Recherche d'espèce
// champis.net », et la page porteuse des fiches. Elle interroge champis.net
// depuis le navigateur (CORS ouvert aux sites autorisés,
// AllowCorsForSpeciesSearch côté champis-flarum), et mène aux fiches du
// site : leur adresse est dans l'attribut data-species-url de sa cible.
require_once __DIR__ . '/includes/species.php';
require_once __DIR__ . '/includes/species-sitemap.php';

function champis_register_species_search() {
    wp_register_script(
        'champis-species-search',
        plugin_dir_url(__FILE__) . 'assets/dist/species-search.js',
        ['react', 'react-dom', 'react-jsx-runtime', 'wp-i18n'],
        filemtime(plugin_dir_path(__FILE__) . 'assets/dist/species-search.js'),
        true
    );
    wp_localize_script('champis-species-search', 'champisSpeciesConfig', [
        'apiBase' => CHAMPIS_FLARUM_API_BASE,
    ]);

    // Le diaporama des photos d'une fiche (champis_net_render_species_gallery()),
    // avec la visionneuse plein écran des listes d'espèces ; mis en file par
    // la fiche quand elle a des photos.
    wp_register_script(
        'champis-species-gallery',
        plugin_dir_url(__FILE__) . 'assets/dist/species-gallery.js',
        ['react', 'react-dom', 'react-jsx-runtime', 'wp-i18n'],
        filemtime(plugin_dir_path(__FILE__) . 'assets/dist/species-gallery.js'),
        true
    );
}
add_action('init', 'champis_register_species_search');

// Les règles d'adresse /taxon/ et /species/ retirées avec l'extension :
// WordPress recalcule ses règles au chargement suivant, sans elles. Et les
// fiches, du plan du site.
register_deactivation_hook(__FILE__, function () {
    delete_option('rewrite_rules');
    delete_option('champis_net_species_rules');
    wp_clear_scheduled_hook('champis_net_species_list');
    delete_option('champis_net_species_list');
    champis_net_forget_species_sitemap();
});

// Les noms d'espèces de la liste d'une exposition mènent aux fiches du
// site plutôt qu'à champis.net, si le site en a - par leur numéro de GBIF,
// que la fiche traduit en celui de Catalogue of Life : ajouté à
// champisExpoConfig seulement sur les pages qui affichent une exposition,
// juste avant que WordPress n'écrive les scripts du pied de page
// (wp_footer, priorité 20).
function champis_net_expo_species_links() {
    if (! wp_script_is('champis-expo', 'enqueued') || ! champis_net_species_page_id() || ! champis_net_species_enabled()) {
        return;
    }

    wp_add_inline_script(
        'champis-expo',
        'window.champisExpoConfig = Object.assign(window.champisExpoConfig || {}, ' . wp_json_encode(['speciesUrl' => champis_net_species_url_template('gbif')]) . ');',
        'before'
    );
}
add_action('wp_footer', 'champis_net_expo_species_links', 5);

// --- Blocs ---
//
// « Exposition champis.net » (src/expo), « Événements champis.net »
// (src/evenements), « Clés de détermination champis.net » (src/cles),
// « Fiche espèce champis.net » (src/espece) et « Recherche d'espèce
// champis.net » (src/recherche-espece),
// compilés par @wordpress/scripts dans build/ avec
// build/blocks-manifest.php (npm run build). Enregistrés comme le fait
// @wordpress/create-block : la fonction de WordPress 6.8 si elle existe,
// sinon celle de 6.7 suivie de register_block_type(), sinon
// register_block_type() seul.
function champis_net_register_blocks() {
    if (function_exists('wp_register_block_types_from_metadata_collection')) {
        wp_register_block_types_from_metadata_collection(__DIR__ . '/build', __DIR__ . '/build/blocks-manifest.php');
        return;
    }

    if (function_exists('wp_register_block_metadata_collection')) {
        wp_register_block_metadata_collection(__DIR__ . '/build', __DIR__ . '/build/blocks-manifest.php');
    }

    $manifest_data = require __DIR__ . '/build/blocks-manifest.php';
    foreach (array_keys($manifest_data) as $block_type) {
        register_block_type(__DIR__ . "/build/{$block_type}");
    }
}
add_action('init', 'champis_net_register_blocks');

// L'adresse du site (« https://www.exemple.ch »), telle que champis.net la
// compare aux « Domaines autorisés (partage externe) » d'une société.
function champis_net_site_origin() {
    if (defined('CHAMPIS_NET_SITE_ORIGIN')) {
        return rtrim(strtolower((string) CHAMPIS_NET_SITE_ORIGIN), '/');
    }

    $parts = wp_parse_url(home_url());
    if (empty($parts['scheme']) || empty($parts['host'])) {
        return '';
    }

    $port = isset($parts['port']) ? ':' . $parts['port'] : '';

    return strtolower($parts['scheme'] . '://' . $parts['host'] . $port);
}

// La configuration des blocs des fiches espèces dans l'éditeur : l'adresse
// du site, pour demander à champis.net si ce site est autorisé, et la page
// porteuse des fiches.
function champis_net_species_editor_config() {
    $page_id = champis_net_species_page_id();

    return [
        'apiBase' => CHAMPIS_FLARUM_API_BASE,
        'siteOrigin' => champis_net_site_origin(),
        'speciesUrl' => champis_net_species_url_template(),
        'speciesPageId' => $page_id,
        'speciesPageTitle' => $page_id ? get_the_title($page_id) : '',
    ];
}

// Dans l'éditeur, les blocs montrent les vrais widgets en aperçu : ils
// lisent la même configuration que sur le site, sous le même nom. Le bloc
// des expositions reçoit aussi l'adresse du site, pour demander à
// champis.net les expositions autorisées sur ce site ; ceux des fiches
// espèces aussi (champis_net_species_editor_config()).
function champis_net_configure_block_editor() {
    $registry = WP_Block_Type_Registry::get_instance();
    $configs = [
        'champis-net/expo' => ['champisExpoConfig', [
            'apiBase' => CHAMPIS_FLARUM_API_BASE,
            'siteOrigin' => champis_net_site_origin(),
        ]],
        'champis-net/evenements' => ['champisEventsConfig', [
            'apiBase' => CHAMPIS_FLARUM_API_BASE,
        ]],
        'champis-net/cles' => ['champisClesConfig', [
            'apiBase' => CHAMPIS_CLES_API_BASE,
        ]],
        'champis-net/espece' => ['champisSpeciesConfig', champis_net_species_editor_config()],
        'champis-net/recherche-espece' => ['champisSpeciesConfig', champis_net_species_editor_config()],
    ];

    foreach ($configs as $block_name => list($object_name, $config)) {
        $block_type = $registry->get_registered($block_name);
        if (! $block_type) {
            continue;
        }
        foreach ($block_type->editor_script_handles as $handle) {
            wp_localize_script($handle, $object_name, $config);
        }
    }
}
add_action('enqueue_block_editor_assets', 'champis_net_configure_block_editor');

// --- Aide ---
//
// Un lien vers la page d'aide sous la description de l'extension, dans la
// liste des extensions : celui de « Plugin URI » n'y apparaît pas pour une
// extension de wordpress.org, remplacé par « Afficher les détails ».
function champis_net_plugin_row_meta($links, $file) {
    if ($file === plugin_basename(__FILE__)) {
        $links[] = '<a href="' . esc_url(CHAMPIS_NET_HELP_URL) . '" target="_blank" rel="noopener noreferrer">' . esc_html__('Help', 'champis-net') . '</a>';
    }

    return $links;
}
add_filter('plugin_row_meta', 'champis_net_plugin_row_meta', 10, 2);
