/**
 * Bloc « Fiche espèce champis.net » : fait de la page qui le contient celle
 * des fiches espèces, /species/{numéro}/ (includes/species.php).
 *
 * Bloc dynamique : rien n'est enregistré dans la page à part le réglage
 * « Afficher le nom de l'espèce » ; render.php écrit la fiche de l'espèce
 * demandée, ou la recherche.
 */
import { registerBlockType } from '@wordpress/blocks';

import Edit from './edit';
import icon from '../expo/icon';
import metadata from './block.json';
// Les styles de la fiche, sur le site et dans l'éditeur : compilés dans
// style-index.css, le style du bloc.
import './style.css';

registerBlockType( metadata.name, {
	icon,
	edit: Edit,
} );
