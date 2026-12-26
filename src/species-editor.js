import { __, sprintf } from '@wordpress/i18n';
import { Notice } from '@wordpress/components';
import { useEffect, useState } from '@wordpress/element';

// Ce que les blocs des fiches espèces partagent dans l'éditeur.

// window.champisSpeciesConfig : l'adresse du forum (apiBase), celle du site
// (siteOrigin), le modèle d'adresse des fiches (speciesUrl) et la page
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
