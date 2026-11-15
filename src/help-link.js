import { __ } from '@wordpress/i18n';
import { ExternalLink } from '@wordpress/components';

// La page d'aide de l'extension sur champis.net, au bas des réglages de
// chaque bloc. La même adresse que CHAMPIS_NET_HELP_URL (champis-net.php)
// et que le readme.
export const HELP_URL = 'https://champis.net/article/2011478';

export default function HelpLink() {
	return (
		<p className="champis-net-help">
			<ExternalLink href={ HELP_URL }>
				{ __( "Aide de l'extension Champis.net", 'champis-net' ) }
			</ExternalLink>
		</p>
	);
}
