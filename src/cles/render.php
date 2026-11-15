<?php
/**
 * Bloc « Clés de détermination champis.net » sur le site : la même cible
 * que le code court [champis-cles], que cles.js (le viewScript du bloc,
 * déclaré dans champis-net.php) remplit, avec la langue choisie d'abord.
 *
 * @var array $attributes Les attributs du bloc.
 *
 * @package ChampisNet
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$champis_net_language = isset( $attributes['language'] ) ? sanitize_text_field( $attributes['language'] ) : '';
?>
<div <?php echo get_block_wrapper_attributes( array( 'class' => 'champis-cles', 'data-language' => $champis_net_language ) ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- échappé par get_block_wrapper_attributes(). ?>></div>
