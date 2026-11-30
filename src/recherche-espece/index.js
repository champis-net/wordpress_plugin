/**
 * Bloc « Recherche d'espèce champis.net » : un champ pour chercher une
 * espèce, qui mène à sa fiche sur le site (bloc « Fiche espèce
 * champis.net »).
 *
 * Bloc dynamique : rien n'est enregistré dans la page à part son libellé ;
 * render.php écrit la cible que species-search.js remplit.
 */
import { registerBlockType } from '@wordpress/blocks';

import Edit from './edit';
import metadata from './block.json';

registerBlockType( metadata.name, {
	edit: Edit,
} );
