import { __, sprintf } from '@wordpress/i18n';
import { Notice, RadioControl } from '@wordpress/components';
import { store as coreStore, useEntityProp } from '@wordpress/core-data';
import { useSelect } from '@wordpress/data';
import { useEffect, useState } from '@wordpress/element';

// Ce que les blocs des fiches espèces partagent dans l'éditeur.

// window.champisSpeciesConfig : l'adresse du forum (apiBase), celle du site
// (siteOrigin), le référentiel du site (source), les modèles d'adresse des
// fiches (speciesUrl et taxonUrl, celles de Catalogue of Life) et la page
// porteuse (speciesPageId, speciesPageTitle), donnés par champis-net.php
// (champis_net_species_editor_config()).
export function config() {
	return window.champisSpeciesConfig || {};
}

// Le numéro de la page porteuse, 0 sans elle : wp_localize_script() donne
// toutes les valeurs en texte (« 38941 », « 0 »).
export function speciesPageId() {
	return Number( config().speciesPageId ) || 0;
}

// Le référentiel des noms d'espèces, un réglage du site entier
// (champis_net_register_species_source()) : la valeur choisie dans
// l'éditeur, avant même d'être enregistrée ; celle du site pour qui ne peut
// pas la changer.
export function useSpeciesSource() {
	const canEdit = useSelect(
		( select ) => select( coreStore ).canUser( 'update', 'settings' ),
		[]
	);
	const edited = useSelect(
		( select ) =>
			canEdit
				? select( coreStore ).getEditedEntityRecord( 'root', 'site' )
						?.champis_net_species_source
				: undefined,
		[ canEdit ]
	);

	return {
		canEdit: !! canEdit,
		source: edited ?? config().source ?? 'gbif',
	};
}

const sourceName = ( source ) =>
	source === 'col' ? 'Catalogue of Life' : 'GBIF';

function EditableSpeciesSource( { source } ) {
	const [ , setSource ] = useEntityProp(
		'root',
		'site',
		'champis_net_species_source'
	);

	return (
		<RadioControl
			label={ __( 'Species names from', 'champis-net' ) }
			help={ __(
				'For the whole site: the species pages and the search. The species lists keep the names entered on champis.net. When you save the page, also save the “Site” setting.',
				'champis-net'
			) }
			selected={ source }
			options={ [ 'gbif', 'col' ].map( ( value ) => ( {
				label: sourceName( value ),
				value,
			} ) ) }
			onChange={ setSource }
		/>
	);
}

// Le réglage, dans les blocs des fiches espèces ; en lecture seule sans le
// droit de changer les réglages du site.
export function SpeciesSourceControl() {
	const { canEdit, source } = useSpeciesSource();

	return canEdit ? (
		<EditableSpeciesSource source={ source } />
	) : (
		<p>
			{ sprintf(
				/* translators: %s: "GBIF" or "Catalogue of Life" */
				__(
					'Species names from %s. Only an administrator of the site can change this.',
					'champis-net'
				),
				sourceName( source )
			) }
		</p>
	);
}

// Le site est-il autorisé ? Oui si champis.net y propose des expositions,
// comme le menu du bloc Exposition : la même question que celle que pose le
// site (champis_net_species_enabled()).
// loading | enabled | disabled | error
export function useSiteEnabled() {
	const [ state, setState ] = useState( 'loading' );

	useEffect( () => {
		const origin = encodeURIComponent( config().siteOrigin || '' );
		fetch(
			`${
				config().apiBase || 'https://champis.net'
			}/api/champis-exhibitions-embeddable?origin=${ origin }`
		)
			.then( ( res ) => {
				if ( ! res.ok ) {
					throw new Error( `HTTP ${ res.status }` );
				}
				return res.json();
			} )
			.then( ( json ) =>
				setState( ( json.data ?? [] ).length ? 'enabled' : 'disabled' )
			)
			.catch( () => setState( 'error' ) );
	}, [] );

	return state;
}

export function SiteNotice( { state } ) {
	if ( state === 'disabled' ) {
		return (
			<Notice status="warning" isDismissible={ false }>
				{ sprintf(
					/* translators: %s: the site address, for example https://www.example.ch */
					__(
						'The species pages and the search are only shown on the site of a society that has exhibitions on champis.net and allows this site there. On champis.net, open your society’s page, click “Modifier” and add %s to the “Domaines autorisés (partage externe)”.',
						'champis-net'
					),
					config().siteOrigin || window.location.origin
				) }
			</Notice>
		);
	}

	if ( state === 'error' ) {
		return (
			<Notice status="warning" isDismissible={ false }>
				{ __(
					'champis.net is not responding: unable to check that this site is allowed to show species pages.',
					'champis-net'
				) }
			</Notice>
		);
	}

	return null;
}
