import { __ } from '@wordpress/i18n';
import { InspectorControls, useBlockProps } from '@wordpress/block-editor';
import { Disabled, PanelBody, RangeControl } from '@wordpress/components';

// La liste du site elle-même, en aperçu : elle lit l'adresse du forum dans
// window.champisEventsConfig, que champis-net.php donne aussi à l'éditeur.
import { Events } from '../../assets/js/events-list.jsx';
// Les styles de la liste, que events.js ajoute lui-même à la page : compilés
// dans index.css, l'editorStyle du bloc, chargé dans l'éditeur.
import '../../assets/js/events.css';
import HelpLink from '../help-link';

export default function Edit( { attributes, setAttributes } ) {
	const { limit } = attributes;

	return (
		<>
			<InspectorControls>
				<PanelBody title={ __( 'Settings', 'champis-net' ) }>
					<RangeControl
						__next40pxDefaultSize
						__nextHasNoMarginBottom
						label={ __( 'Number of events', 'champis-net' ) }
						value={ limit }
						onChange={ ( value ) =>
							setAttributes( { limit: value ?? 10 } )
						}
						min={ 1 }
						max={ 50 }
					/>
					<HelpLink />
				</PanelBody>
			</InspectorControls>
			<div { ...useBlockProps() }>
				<Disabled>
					<Events limit={ limit } />
				</Disabled>
			</div>
		</>
	);
}
