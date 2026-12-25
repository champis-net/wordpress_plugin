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
	SpeciesSourceControl,
	useSiteEnabled,
	useSpeciesSource,
} from '../species-editor';

export default function Edit( { attributes, setAttributes } ) {
	const { label, headingLevel } = attributes;
	const state = useSiteEnabled();
	const { source } = useSpeciesSource();

	return (
		<>
			<InspectorControls>
				<PanelBody title={ __( 'Settings', 'champis-net' ) }>
					<TextControl
						__next40pxDefaultSize
						__nextHasNoMarginBottom
						label={ __( 'Label', 'champis-net' ) }
						value={ label }
						placeholder={ __( 'Search for a species', 'champis-net' ) }
						onChange={ ( value ) =>
							setAttributes( { label: value } )
						}
					/>
					<SelectControl
						__next40pxDefaultSize
						__nextHasNoMarginBottom
						label={ __( 'Label style', 'champis-net' ) }
						help={ __(
							'As a heading, the label takes the size and style your theme gives to headings of that level: choose the level of the neighbouring headings.',
							'champis-net'
						) }
						value={ String( headingLevel ?? 0 ) }
						options={ [
							{
								label: __( 'Plain text', 'champis-net' ),
								value: '0',
							},
							{
								label: __( 'Heading 2', 'champis-net' ),
								value: '2',
							},
							{
								label: __( 'Heading 3', 'champis-net' ),
								value: '3',
							},
							{
								label: __( 'Heading 4', 'champis-net' ),
								value: '4',
							},
						] }
						onChange={ ( value ) =>
							setAttributes( {
								headingLevel: parseInt( value, 10 ) || 0,
							} )
						}
					/>
					<SpeciesSourceControl />
					<HelpLink />
				</PanelBody>
			</InspectorControls>
			<div { ...useBlockProps() }>
				<SiteNotice state={ state } />
				{ ! speciesPageId() && (
					<Notice status="warning" isDismissible={ false }>
						{ __(
							'No page shows the species pages yet: add the “Champis.net species page” block to a published page. The search is only shown on the site after that.',
							'champis-net'
						) }
					</Notice>
				) }
				<Disabled>
					<SpeciesSearch
						urlTemplate={
							( source === 'col'
								? config().taxonUrl
								: config().speciesUrl ) || ''
						}
						source={ source }
						label={ label }
						headingLevel={ headingLevel }
					/>
				</Disabled>
			</div>
		</>
	);
}
