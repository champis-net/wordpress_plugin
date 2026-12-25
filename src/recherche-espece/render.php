<?php
/**
 * Bloc « Recherche d'espèce champis.net » sur le site : la cible que
 * species-search.js (le viewScript du bloc, déclaré dans champis-net.php)
 * remplit, avec l'adresse des fiches espèces. Rien sur un site que
 * champis.net n'autorise pas, ni tant qu'aucune page n'affiche les fiches
 * (bloc « Fiche espèce champis.net ») : la recherche ne mènerait nulle part.
 *
 * @var array $attributes Les attributs du bloc.
 *
 * @package ChampisNet
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

if ( ! champis_net_species_page_id() || ! champis_net_species_enabled() ) {
	return;
}

$champis_net_label = isset( $attributes['label'] ) ? sanitize_text_field( $attributes['label'] ) : '';
// 0 : le libellé en texte simple ; 2 à 4 : dans un titre de ce niveau.
$champis_net_heading = isset( $attributes['headingLevel'] ) && in_array( (int) $attributes['headingLevel'], array( 2, 3, 4 ), true ) ? (int) $attributes['headingLevel'] : 0;
$champis_net_source  = champis_net_species_source();
?>
<div <?php echo get_block_wrapper_attributes( array( 'class' => 'champis-species-search', 'data-species-url' => champis_net_species_url_template( $champis_net_source ), 'data-source' => $champis_net_source, 'data-label' => $champis_net_label, 'data-heading' => (string) $champis_net_heading ) ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- échappé par get_block_wrapper_attributes(). ?>></div>
