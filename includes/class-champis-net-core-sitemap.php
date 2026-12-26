<?php
/**
 * Les fiches espèces dans le plan du site de WordPress : voir
 * species-sitemap.php.
 *
 * @package ChampisNet
 */

if (! defined('ABSPATH')) {
    exit;
}

class Champis_Net_Core_Sitemap extends WP_Sitemaps_Provider {
    public function __construct() {
        $this->name = CHAMPIS_NET_SITEMAP;
        $this->object_type = CHAMPIS_NET_SITEMAP;
    }

    public function get_url_list($page_num, $object_subtype = '') {
        $max = wp_sitemaps_get_max_urls($this->object_type);

        return array_map('array_filter', array_slice(champis_net_species_sitemap_entries(), ($page_num - 1) * $max, $max));
    }

    public function get_max_num_pages($object_subtype = '') {
        return (int) ceil(count(champis_net_species_sitemap_entries()) / wp_sitemaps_get_max_urls($this->object_type));
    }
}
