import { __, sprintf } from '@wordpress/i18n';
import { InspectorControls, useBlockProps } from '@wordpress/block-editor';
import {
	Button,
	Disabled,
	ExternalLink,
	Notice,
	PanelBody,
	Placeholder,
	RangeControl,
	SelectControl,
	Spinner,
} from '@wordpress/components';
import { useCallback, useEffect, useState } from '@wordpress/element';

import { Expo } from '../../assets/js/expo-widget.jsx';
// Les styles de la liste, que le code court ajoute lui-même à la page :
// compilés dans index.css, l'editorStyle du bloc, chargé dans l'éditeur.
import '../../assets/js/expo.css';
import icon from './icon';
import HelpLink from '../help-link';

// window.champisExpoConfig : l'adresse du forum (apiBase) et celle du site
// (siteOrigin), données par champis-net.php à l'éditeur.
function config() {
	return window.champisExpoConfig || {};
}

function apiBase() {
	return config().apiBase || 'https://champis.net';
}

function formatDate( isoDate ) {
	const [ year, month, day ] = isoDate.split( '-' );
	return `${ day }.${ month }.${ year }`;
}

function exhibitionLabel( exhibition ) {
	const { name, startDate, endDate } = exhibition;
	const dates =
		endDate && endDate !== startDate
			? `${ formatDate( startDate ) } - ${ formatDate( endDate ) }`
			: formatDate( startDate );
	return `${ name } (${ dates })`;
}

// Les expositions que ce site peut afficher, les plus récentes d'abord :
// celles des sociétés qui ont indiqué son adresse dans « Domaines autorisés
// (partage externe) » sur champis.net (ListEmbeddableExhibitionsController
// côté champis-flarum). Ce sont aussi les seules que champis.net laisse ce
// site lire ensuite.
function useExhibitions() {
	const [ exhibitions, setExhibitions ] = useState( [] );
	// loading | ready | error
	const [ status, setStatus ] = useState( 'loading' );

	const load = useCallback( () => {
		setStatus( 'loading' );
		const origin = encodeURIComponent( config().siteOrigin || '' );
		fetch(
			`${ apiBase() }/api/champis-exhibitions-embeddable?origin=${ origin }`
		)
			.then( ( res ) => {
				if ( ! res.ok ) {
					throw new Error( `HTTP ${ res.status }` );
				}
				return res.json();
			} )
			.then( ( json ) => {
				setExhibitions( json.data ?? [] );
				setStatus( 'ready' );
			} )
			.catch( () => setStatus( 'error' ) );
	}, [] );

	useEffect( () => {
		load();
	}, [ load ] );

	return { exhibitions, status, reload: load };
}

function ExhibitionOptions( { exhibitions } ) {
	return exhibitions.map( ( exhibition ) => (
		<option key={ exhibition.id } value={ String( exhibition.id ) }>
			{ exhibitionLabel( exhibition ) }
		</option>
	) );
}

// Le menu des expositions, groupées par société quand plusieurs sociétés ont
// autorisé ce site. Une exposition déjà choisie qui n'y est plus (son
// adresse retirée des domaines autorisés) reste choisie, sous son numéro.
function ExhibitionSelect( { exhibitions, value, onChange } ) {
	const societies = [
		...new Set(
			exhibitions.map( ( exhibition ) => exhibition.societyName )
		),
	];
	const isListed = exhibitions.some(
		( exhibition ) => exhibition.id === value
	);

	return (
		<SelectControl
			__next40pxDefaultSize
			__nextHasNoMarginBottom
			label={ __( 'Exhibition', 'champis-net' ) }
			value={ value ? String( value ) : '' }
			onChange={ ( newValue ) =>
				onChange( newValue ? parseInt( newValue, 10 ) : undefined )
			}
		>
			<option value="">
				{ __( 'Choose an exhibition…', 'champis-net' ) }
			</option>
			{ value && ! isListed && (
				<option value={ String( value ) }>
					{ sprintf(
						/* translators: %d: the exhibition number on champis.net */
						__( 'Exhibition no. %d', 'champis-net' ),
						value
					) }
				</option>
			) }
			{ societies.length > 1 ? (
				societies.map( ( society ) => (
					<optgroup key={ society } label={ society }>
						<ExhibitionOptions
							exhibitions={ exhibitions.filter(
								( exhibition ) =>
									exhibition.societyName === society
							) }
						/>
					</optgroup>
				) )
			) : (
				<ExhibitionOptions exhibitions={ exhibitions } />
			) }
		</SelectControl>
	);
}

function NoExhibition() {
	return (
		<div>
			<p>
				{ sprintf(
					/* translators: %s: the site address, for example https://www.example.ch */
					__(
						'No exhibition is offered for this site yet. On champis.net, open your society’s page, click “Modifier” and add %s to the “Domaines autorisés (partage externe)”.',
						'champis-net'
					),
					config().siteOrigin || window.location.origin
				) }
			</p>
			<HelpLink />
		</div>
	);
}

function LoadError( { onRetry } ) {
	return (
		<>
			<p>
				{ __(
					'The exhibitions could not be loaded from champis.net.',
					'champis-net'
				) }
			</p>
			<Button variant="secondary" onClick={ onRetry }>
				{ __( 'Try again', 'champis-net' ) }
			</Button>
		</>
	);
}

export default function Edit( { attributes, setAttributes } ) {
	const { exhibitionId, pageSize } = attributes;
	const { exhibitions, status, reload } = useExhibitions();
	const blockProps = useBlockProps();

	const onChange = ( newId ) => setAttributes( { exhibitionId: newId } );

	let choice;
	if ( status === 'loading' ) {
		choice = <Spinner />;
	} else if ( status === 'error' ) {
		choice = <LoadError onRetry={ reload } />;
	} else if ( exhibitions.length === 0 && ! exhibitionId ) {
		choice = <NoExhibition />;
	} else {
		choice = (
			<ExhibitionSelect
				exhibitions={ exhibitions }
				value={ exhibitionId }
				onChange={ onChange }
			/>
		);
	}

	if ( ! exhibitionId ) {
		return (
			<div { ...blockProps }>
				<Placeholder
					icon={ icon }
					label={ __( 'Champis.net exhibition', 'champis-net' ) }
					instructions={ __(
						'Choose an exhibition of your society: its list of species will be shown here.',
						'champis-net'
					) }
				>
					{ choice }
				</Placeholder>
			</div>
		);
	}

	const isListed =
		status !== 'ready' ||
		exhibitions.some( ( exhibition ) => exhibition.id === exhibitionId );

	return (
		<>
			<InspectorControls>
				<PanelBody title={ __( 'Settings', 'champis-net' ) }>
					{ choice }
					<p>
						<ExternalLink
							href={ `${ apiBase() }/expo/${ exhibitionId }` }
						>
							{ __( 'View on champis.net', 'champis-net' ) }
						</ExternalLink>
					</p>
					<RangeControl
						__next40pxDefaultSize
						__nextHasNoMarginBottom
						label={ __( 'Species shown', 'champis-net' ) }
						help={ __(
							'When the page loads, then at each click on “Show more”.',
							'champis-net'
						) }
						value={ pageSize }
						onChange={ ( value ) =>
							setAttributes( { pageSize: value ?? 20 } )
						}
						min={ 5 }
						max={ 200 }
					/>
					<HelpLink />
				</PanelBody>
			</InspectorControls>
			<div { ...blockProps }>
				{ ! isListed && (
					<Notice status="warning" isDismissible={ false }>
						{ __(
							'This exhibition is not offered for this site: its address is not in the society’s “Domaines autorisés (partage externe)” on champis.net, and the list will not be shown on the published page.',
							'champis-net'
						) }
					</Notice>
				) }
				<Disabled>
					<Expo
						key={ exhibitionId }
						exhibitionId={ exhibitionId }
						pageSize={ pageSize }
					/>
				</Disabled>
			</div>
		</>
	);
}
