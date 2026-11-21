import { __, sprintf } from '@wordpress/i18n';
import { InspectorControls, useBlockProps } from '@wordpress/block-editor';
import { Disabled, PanelBody, SelectControl } from '@wordpress/components';
import { useMemo } from '@wordpress/element';

// La liste du site elle-même, en aperçu : elle lit l'adresse de l'API des
// clés dans window.champisClesConfig, que champis-net.php donne aussi à
// l'éditeur.
import { Cles, languagesOf, useKeys } from '../../assets/js/cles-widget.jsx';
// Les styles de la liste, que le code court ajoute lui-même à la page :
// compilés dans index.css, l'editorStyle du bloc, chargé dans l'éditeur.
import '../../assets/js/cles.css';
import HelpLink from '../help-link';

export default function Edit( { attributes, setAttributes } ) {
	const { language } = attributes;
	const { keys } = useKeys();
	const languages = useMemo( () => languagesOf( keys ), [ keys ] );

	const options = [
		{ label: __( 'Toutes les langues', 'champis-net' ), value: '' },
		...languages.map( ( item ) => ( {
			label: sprintf(
				/* translators: 1: langue des clés, 2: leur nombre */
				__( '%1$s (%2$d)', 'champis-net' ),
				item.language,
				item.count
			),
			value: item.language,
		} ) ),
	];
	// Une langue réglée auparavant, même si plus aucune clé ne l'a.
	if (
		language &&
		! languages.some( ( item ) => item.language === language )
	) {
		options.push( { label: language, value: language } );
	}

	return (
		<>
			<InspectorControls>
				<PanelBody title={ __( 'Réglages', 'champis-net' ) }>
					<SelectControl
						__next40pxDefaultSize
						__nextHasNoMarginBottom
						label={ __( 'Langue', 'champis-net' ) }
						help={ __(
							'Les clés montrées au chargement de la page. Les visiteurs peuvent choisir une autre langue dans la liste.',
							'champis-net'
						) }
						value={ language }
						options={ options }
						onChange={ ( value ) =>
							setAttributes( { language: value } )
						}
					/>
					<HelpLink />
				</PanelBody>
			</InspectorControls>
			<div { ...useBlockProps() }>
				<Disabled>
					<Cles language={ language } routing={ false } />
				</Disabled>
			</div>
		</>
	);
}
