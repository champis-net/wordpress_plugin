<?php
/**
 * Bloc « Fiche espèce champis.net » sur le site : sur la page porteuse
 * affichée à /taxon/{numéro}/, la fiche de l'espèce
 * (champis_net_render_species(), includes/species.php), suivie de la
 * recherche ; sans espèce, la recherche seule. Si champis.net ne répond pas,
 * un message. Rien sur un site qu'il n'autorise pas.
 *
 * @var array $attributes Les attributs du bloc.
 *
 * @package ChampisNet
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$champis_net_species = champis_net_current_species();

if ( $champis_net_species ) {
	$champis_net_html = champis_net_render_species( $champis_net_species, ! empty( $attributes['showName'] ) )
		. champis_net_species_search_html( __( 'Search for another species', 'champis-net' ) );
} elseif ( false === $champis_net_species ) {
	$champis_net_html = '<p class="champis-species-note">' . esc_html__( 'This species page is temporarily unavailable: champis.net is not responding. Please try again in a few minutes.', 'champis-net' ) . '</p>'
		. ( champis_net_species_enabled() ? champis_net_species_search_html() : '' );
} elseif ( champis_net_species_enabled() ) {
	$champis_net_html = champis_net_species_search_html();
} else {
	return;
}
?>
<div <?php echo get_block_wrapper_attributes( array( 'class' => 'champis-species' ) ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- échappé par get_block_wrapper_attributes(). ?>>
<?php echo $champis_net_html; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- échappé par champis_net_render_species() et champis_net_species_search_html(). ?>
</div>
