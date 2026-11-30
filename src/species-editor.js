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
					/* translators: %s: adresse du site, par exemple https://www.exemple.ch */
					__(
						"Les fiches espèces et la recherche ne s'affichent que sur le site d'une société qui a des expositions sur champis.net et qui y autorise ce site. Sur champis.net, ouvrez la page de votre société, cliquez sur « Modifier » et ajoutez %s aux « Domaines autorisés (partage externe) ».",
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
					"champis.net ne répond pas : impossible de vérifier que ce site est autorisé à afficher les fiches espèces.",
					'champis-net'
				) }
			</Notice>
		);
	}

	return null;
}
