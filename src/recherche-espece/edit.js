import { __ } from '@wordpress/i18n';
import { InspectorControls, useBlockProps } from '@wordpress/block-editor';
import {
	Disabled,
	Notice,
	PanelBody,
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
	const { label } = attributes;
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
					/>
				</Disabled>
			</div>
		</>
	);
}
