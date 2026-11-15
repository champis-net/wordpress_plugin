/**
 * Bloc « Clés de détermination champis.net » : les clés libres de
 * champis.net, comme le code court [champis-cles], avec la langue choisie
 * d'abord en réglage.
 *
 * Bloc dynamique : rien n'est enregistré dans la page à part cette langue,
 * render.php écrit la même cible que le code court.
 */
import { registerBlockType } from '@wordpress/blocks';

import Edit from './edit';
import icon from './icon';
import metadata from './block.json';

registerBlockType( metadata.name, {
	icon,
	edit: Edit,
} );
