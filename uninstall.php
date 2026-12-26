<?php
/**
 * L'extension est supprimée du site : ses options avec elle.
 *
 * @package ChampisNet
 */

if (! defined('WP_UNINSTALL_PLUGIN')) {
    exit;
}

delete_option('champis_net_species_page');
delete_option('champis_net_species_rules');
delete_option('champis_net_species_list');
// Le choix entre GBIF et Catalogue of Life de la version 4.1, si elle a été
// désactivée avant la mise à jour qui l'efface (champis_net_species_update()).
delete_option('champis_net_species_source');
