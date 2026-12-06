<?php
/**
 * Bloc « Fiche espèce champis.net » sur le site : sur la page porteuse
 * affichée à /species/{numéro}/, la fiche de l'espèce
 * (champis_net_render_species(), includes/species.php), suivie de la
 * recherche ; sans espèce, la recherche seule. Rien sur un site que
 * champis.net n'autorise pas.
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
} elseif ( champis_net_species_enabled() ) {
	$champis_net_html = champis_net_species_search_html();
} else {
	return;
}
?>
<div <?php echo get_block_wrapper_attributes( array( 'class' => 'champis-species' ) ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- échappé par get_block_wrapper_attributes(). ?>>
<?php echo $champis_net_html; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- échappé par champis_net_render_species() et champis_net_species_search_html(). ?>
</div>
