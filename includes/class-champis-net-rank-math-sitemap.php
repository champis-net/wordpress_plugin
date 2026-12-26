<?php
/**
 * Les fiches espèces dans le plan du site de Rank Math : voir
 * species-sitemap.php.
 *
 * @package ChampisNet
 */

if (! defined('ABSPATH')) {
    exit;
}

class Champis_Net_Rank_Math_Sitemap implements \RankMath\Sitemap\Providers\Provider {
    public function handles_type($type) {
        return $type === CHAMPIS_NET_SITEMAP;
    }

    public function get_index_links($max_entries) {
        $links = [];
        foreach (array_chunk(champis_net_species_sitemap_entries(), $max_entries) as $index => $entries) {
            $links[] = [
                'loc' => \RankMath\Sitemap\Router::get_base_url(CHAMPIS_NET_SITEMAP . '-sitemap' . ($index ? $index + 1 : '') . '.xml'),
                'lastmod' => max(array_column($entries, 'lastmod')),
            ];
        }

        return $links;
    }

    public function get_sitemap_links($type, $max_entries, $current_page) {
        return array_map(
            static fn ($entry) => ['loc' => $entry['loc'], 'mod' => $entry['lastmod']],
            array_slice(champis_net_species_sitemap_entries(), ($current_page - 1) * $max_entries, $max_entries)
        );
    }
}
