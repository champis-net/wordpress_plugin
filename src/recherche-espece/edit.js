import { __ } from '@wordpress/i18n';
import { InspectorControls, useBlockProps } from '@wordpress/block-editor';
import {
	Disabled,
	Notice,
	PanelBody,
	SelectControl,
	TextControl,
} from '@wordpress/components';

// La recherche du site elle-même, en aperçu.
import { SpeciesSearch } from '../../assets/js/species-search-widget.jsx';
// Ses styles, que species-search.js ajoute lui-même à la page : compilés
// dans index.css, l'editorStyle du bloc.
import '../../assets/js/species-search.css';
import HelpLink from '../help-link';
import {
	config,
	SiteNotice,
	speciesPageId,
	useSiteEnabled,
} from '../species-editor';

export default function Edit( { attributes, setAttributes } ) {
	const { label, headingLevel } = attributes;
	const state = useSiteEnabled();

	return (
		<>
			<InspectorControls>
				<PanelBody title={ __( 'Réglages', 'champis-net' ) }>
					<TextControl
						__next40pxDefaultSize
						__nextHasNoMarginBottom
						label={ __( 'Libellé', 'champis-net' ) }
						value={ label }
						onChange={ ( value ) =>
							setAttributes( { label: value } )
						}
					/>
					<SelectControl
						__next40pxDefaultSize
						__nextHasNoMarginBottom
						label={ __( 'Style du libellé', 'champis-net' ) }
						help={ __(
							'En titre, le libellé prend la taille et le style que votre thème donne aux titres de ce niveau : choisissez celui des titres voisins.',
							'champis-net'
						) }
						value={ String( headingLevel ?? 0 ) }
						options={ [
							{
								label: __( 'Texte simple', 'champis-net' ),
								value: '0',
							},
							{ label: __( 'Titre 2', 'champis-net' ), value: '2' },
							{ label: __( 'Titre 3', 'champis-net' ), value: '3' },
							{ label: __( 'Titre 4', 'champis-net' ), value: '4' },
						] }
						onChange={ ( value ) =>
							setAttributes( {
								headingLevel: parseInt( value, 10 ) || 0,
							} )
						}
					/>
					<HelpLink />
				</PanelBody>
			</InspectorControls>
			<div { ...useBlockProps() }>
				<SiteNotice state={ state } />
				{ ! speciesPageId() && (
					<Notice status="warning" isDismissible={ false }>
						{ __(
							'Aucune page n’affiche encore les fiches espèces : ajoutez le bloc « Fiche espèce champis.net » à une page publiée. La recherche ne s’affiche sur le site qu’ensuite.',
							'champis-net'
						) }
					</Notice>
				) }
				<Disabled>
					<SpeciesSearch
						urlTemplate={ config().speciesUrl || '' }
						label={ label }
						headingLevel={ headingLevel }
					/>
				</Disabled>
			</div>
		</>
	);
}
