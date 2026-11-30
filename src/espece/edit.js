import { __, sprintf } from '@wordpress/i18n';
import { InspectorControls, useBlockProps } from '@wordpress/block-editor';
import {
	ExternalLink,
	Notice,
	PanelBody,
	Placeholder,
	Spinner,
	ToggleControl,
} from '@wordpress/components';
import { useSelect } from '@wordpress/data';

import icon from '../expo/icon';
import HelpLink from '../help-link';
import {
	config,
	SiteNotice,
	speciesPageId,
	useSiteEnabled,
} from '../species-editor';
import { speciesUrl } from '../../assets/js/species-url.js';

// Dans l'éditeur, une explication plutôt qu'un aperçu : la fiche dépend de
// l'adresse demandée, /species/{numéro}/. Avec ce qui empêcherait les
// fiches de s'afficher : site non autorisé, bloc hors d'une page, autre
// page porteuse déjà publiée.
export default function Edit( { attributes, setAttributes } ) {
	const { showName } = attributes;
	const state = useSiteEnabled();
	const { postType, postId } = useSelect( ( select ) => {
		const editor = select( 'core/editor' );
		return {
			postType: editor?.getCurrentPostType(),
			postId: editor?.getCurrentPostId(),
		};
	}, [] );

	const pageId = speciesPageId();
	const example =
		pageId && pageId === postId && config().speciesUrl
			? speciesUrl( config().speciesUrl, 8168319, 'Amanita muscaria' )
			: '';

	return (
		<>
			<InspectorControls>
				<PanelBody title={ __( 'Réglages', 'champis-net' ) }>
					<ToggleControl
						__nextHasNoMarginBottom
						label={ __(
							"Afficher le nom de l'espèce dans la fiche",
							'champis-net'
						) }
						help={ __(
							"Le nom de l'espèce remplace le titre de la page. Activez ce réglage si votre thème n'affiche pas ce titre.",
							'champis-net'
						) }
						checked={ showName }
						onChange={ ( value ) =>
							setAttributes( { showName: value } )
						}
					/>
					<HelpLink />
				</PanelBody>
			</InspectorControls>
			<div { ...useBlockProps() }>
				<Placeholder
					icon={ icon }
					label={ __( 'Fiche espèce champis.net', 'champis-net' ) }
					instructions={ __(
						"Cette page affiche les fiches espèces, à l'adresse /species/{numéro}/{nom}/ : les noms, les référentiels, la systématique et les synonymes de l'espèce sur champis.net, et vos expositions qui l'ont présentée. Le nom de l'espèce en devient le titre. Sans espèce, la page affiche la recherche.",
						'champis-net'
					) }
				>
					<div className="champis-species-editor-notes">
						{ state === 'loading' && <Spinner /> }
						<SiteNotice state={ state } />
						{ postType && postType !== 'page' && (
							<Notice status="warning" isDismissible={ false }>
								{ __(
									'Placez ce bloc dans une page : c’est elle qui affichera les fiches.',
									'champis-net'
								) }
							</Notice>
						) }
						{ postType === 'page' &&
							pageId > 0 &&
							pageId !== postId && (
								<Notice status="info" isDismissible={ false }>
									{ sprintf(
										/* translators: %s: titre de la page qui affiche déjà les fiches */
										__(
											'La page « %s » affiche déjà les fiches espèces : celle-ci n’affichera que la recherche.',
											'champis-net'
										),
										config().speciesPageTitle
									) }
								</Notice>
							) }
						{ postType === 'page' && ! pageId && (
							<p>
								{ __(
									'Les fiches s’afficheront une fois la page publiée.',
									'champis-net'
								) }
							</p>
						) }
						{ example && (
							<p>
								<ExternalLink href={ example }>
									{ __(
										'Exemple : la fiche d’Amanita muscaria',
										'champis-net'
									) }
								</ExternalLink>
							</p>
						) }
					</div>
				</Placeholder>
			</div>
		</>
	);
}
