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
	SpeciesSourceControl,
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
				<PanelBody title={ __( 'Settings', 'champis-net' ) }>
					<ToggleControl
						__nextHasNoMarginBottom
						label={ __(
							'Show the species name in the page',
							'champis-net'
						) }
						help={ __(
							'The species name replaces the page title. Turn this setting on if your theme does not display that title.',
							'champis-net'
						) }
						checked={ showName }
						onChange={ ( value ) =>
							setAttributes( { showName: value } )
						}
					/>
					<SpeciesSourceControl />
					<HelpLink />
				</PanelBody>
			</InspectorControls>
			<div { ...useBlockProps() }>
				<Placeholder
					icon={ icon }
					label={ __( 'Champis.net species page', 'champis-net' ) }
					instructions={ __(
						'This page shows the species pages, at the address /species/{number}/{name}/: the names, references, classification and synonyms of the species on champis.net, and your society’s observations of it. The species name becomes the page title. Without a species, the page shows the search.',
						'champis-net'
					) }
				>
					<div className="champis-species-editor-notes">
						{ state === 'loading' && <Spinner /> }
						<SiteNotice state={ state } />
						{ postType && postType !== 'page' && (
							<Notice status="warning" isDismissible={ false }>
								{ __(
									'Place this block in a page: that page will show the species pages.',
									'champis-net'
								) }
							</Notice>
						) }
						{ postType === 'page' &&
							pageId > 0 &&
							pageId !== postId && (
								<Notice status="info" isDismissible={ false }>
									{ sprintf(
										/* translators: %s: title of the page that already shows the species pages */
										__(
											'The page “%s” already shows the species pages: this one will only show the search.',
											'champis-net'
										),
										config().speciesPageTitle
									) }
								</Notice>
							) }
						{ postType === 'page' && ! pageId && (
							<p>
								{ __(
									'The species pages will be shown once the page is published.',
									'champis-net'
								) }
							</p>
						) }
						{ example && (
							<p>
								<ExternalLink href={ example }>
									{ __(
										'Example: the page of Amanita muscaria',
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
