import { __ } from "@wordpress/i18n";

// Les rangs et les statuts que champis.net donne déjà traduits en français
// (SpeciesCorrectionLookup::RANK_LABELS, côté champis-species), traduits
// ici dans la langue du site. Une valeur inconnue reste telle quelle.
export function rankLabel(rank) {
    const labels = {
        "Espèce": __("Species", "champis-net"),
        "Genre": __("Genus", "champis-net"),
        "Famille": __("Family", "champis-net"),
        "Ordre": __("Order", "champis-net"),
        "Classe": __("Class", "champis-net"),
        "Embranchement": __("Phylum", "champis-net"),
        "Règne": __("Kingdom", "champis-net"),
        "Sous-espèce": __("Subspecies", "champis-net"),
        "Variété": __("Variety", "champis-net"),
        "Forme": __("Form", "champis-net"),
    };
    return labels[rank] ?? rank;
}

export function statusLabel(status) {
    const labels = {
        "Valide": __("Accepted", "champis-net"),
        "Synonyme": __("Synonym", "champis-net"),
    };
    return labels[status] ?? status;
}
