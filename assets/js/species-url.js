// L'adresse de la fiche d'une espèce sur le site, depuis le modèle que
// donne WordPress (champis_net_species_url_template()) :
// « https://exemple.ch/taxon/{id}/{slug}/ », ou /species/ pour les numéros de
// GBIF d'une liste d'espèces. Le nom en adresse comme le fait WordPress
// (sanitize_title) et champis.net : « Amanita muscaria var. americana »
// donne « amanita-muscaria-var-americana ».

export function slugify(name) {
    return (name ?? "")
        .toString()
        .normalize("NFD")
        .replace(/[̀-ͯ]/g, "")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
}

export function speciesUrl(template, id, name) {
    const slug = slugify(name);
    return template
        .replace("{id}", encodeURIComponent(id))
        .replace("{slug}/", slug ? `${slug}/` : "")
        .replace("{slug}", slug);
}
