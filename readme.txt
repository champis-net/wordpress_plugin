=== Champis.net ===
Contributors: feliciencorbat
Tags: mushrooms, mycology, events, exhibition, society
Requires at least: 6.6
Tested up to: 7.1
Requires PHP: 7.4
Stable tag: 4.4.1
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

Shows upcoming mycological events, your exhibitions' species, species pages from champis.net and the Mycoclé identification keys on your site.

== Description ==

[Champis.net](https://champis.net) is the French-speaking mycology forum. This plugin lets mycological societies show on their site, with blocks or simple shortcodes:

* **upcoming mycological events** (exhibitions, forays, study days...) announced on champis.net;
* **the species list of an exhibition** entered by your society on champis.net;
* **species pages** on your site, with their search: names, references, classification and synonyms from champis.net, and your society's observations (exhibitions, forays...), with a slideshow of their photos;
* **the Mycoclé identification keys** by G. Fannechère, to follow choice after choice.

The display uses your theme's font and colours, and adapts to small screens.

The user guide is on champis.net: [WordPress plugin](https://champis.net/article/2011478).

= Species list of an exhibition =

The "Champis.net exhibition" block offers in a menu the exhibitions of the societies that have allowed your site on champis.net (see the FAQ), and shows the list in the editor. Its "Species shown" setting sets the number of species shown when the page loads, then at each click on "Show more" (20 by default).

The `[champis-expo-N]` shortcode, where N is the exhibition number, shows the same list, 20 species at a time.

The list includes:

* the dates of the exhibition, its place and its number of species;
* for each species, its scientific name (with a link to its page on champis.net) and its common name, its number if the exhibition numbers its species, and a thumbnail of its photos;
* the notes entered by your society for a species: an "i" icon next to its name opens them in a small window;
* a search by name (and by number if the exhibition numbers its species), which ignores accents;
* a "Sort by" menu: number (by default if the exhibition numbers its species), scientific name (otherwise), common name, latest or first additions;
* the first 20 species (or the number chosen in the block), then as many more at each click on "Show more";
* a slideshow of all the photos of the list, from the first one or from that of a species (on-screen or keyboard arrows, swipe), captioned with their number, scientific name and common name;
* links to download the full list as Excel or PDF, prepared by champis.net.

If your site shows species pages (see below), the species names of the list lead to them; otherwise, to their page on champis.net.

= Species pages and species search =

For the sites that champis.net allows: at least one society has exhibitions there and has added the site address to its "Domaines autorisés (partage externe)" (see the FAQ). On other sites, these two blocks show nothing.

The "Champis.net species page" block goes in a page, for example "Species": the address `/taxon/{number}/{name}/` of the site (for example `/taxon/5TYZ9/amanita-muscaria/`, as on champis.net) then shows that page with the species page, in your theme's layout. The species name becomes its title. The page includes:

* its rank and status, its common names, its basionym;
* a slideshow of the photos of the species taken for your lists, as on champis.net: one photo at a time (arrows, swipe, keyboard arrows), captioned with the species name and number, then with the list and its date; a click on the photo, or its button, shows it fullscreen in the same viewer as the slideshow of an exhibition;
* "Our observations": the lists of your society (exhibitions, forays, inventories...) where it appears, under its name or a synonym, one row per list with its date, its place and the species number; each one leads to the page of the site that shows it (Exhibition block or shortcode), otherwise to champis.net. Nothing if it appears in none;
* its references (Catalogue of Life, GBIF, INPN, SwissFungi, Species Fungorum, MycoBank, MycoDB, iNaturalist, Danish Fungal Atlas, Wikipedia, Champis.net), its classification, its child taxa and its synonyms;
* a search to move on to another species.

The names, the classification and the number in the address come from Catalogue of Life, as on champis.net. The addresses used before version 4.2, `/species/{number}/{name}/` with the number of GBIF, redirect to the new ones, so the links already made keep working; a species Catalogue of Life does not have keeps its page there. The species lists keep the names entered on champis.net.

Opened without a species, the page shows the search. The address of a synonym shows the page of the accepted name. Search engines only index the pages of the species that appear in your lists, whatever the setting of the page that holds the block, and find them in the site's sitemap (that of Rank Math SEO or of WordPress). Robots are refused the other species pages.

The "Champis.net species search" block goes wherever you want (page, sidebar): it suggests champis.net species from 3 letters and leads to their page. As on champis.net, you type the beginning of the genus then of the species ("ama musca" for *Amanita muscaria*), or a French name ("cèpe de Bordeaux"), shown before the scientific one; when nothing matches, the closest names are suggested, in case of a typing mistake. The "?" button explains it. Its "Label" setting changes the text above the field, and "Label style" makes it a heading (level 2, 3 or 4) that takes the style your theme gives to the neighbouring headings. In the species page, "Search for another species" is a heading the size of the other parts.

= Upcoming events =

The "Champis.net events" block shows the upcoming events, one card per event: its date in a badge ("16–17 Oct" for an event over several days), its title (with a link to the announcement on champis.net), its full dates in the language of your site, its place and a link to the event's site. Their number is set in the block, from 1 to 50 (10 by default).

The `[champis-evenements]` shortcode shows the next 10 events.

= Identification keys =

The "Champis.net identification keys" block and the `[champis-cles]` shortcode show the identification keys of [Mycoclé](https://mycolim.fr/logiciels/mycocle/), the software by G. Fannechère: more than 730 keys to follow, read from the Mycoclé keys API (api.mycolim.fr), which publishes the catalogue of the [Mycocle/cles](https://github.com/Mycocle/cles) repository. Their source, "Mycoclé, G. Fannechère", is credited under the list and under each key.

* The list can be searched by title, author or year, ignoring accents, and filtered by language. It shows 20 keys, then 20 more at each click on "Show more".
* An opened key replaces the list: its choices are shown step by step, down to the name of the species. "Back" returns to the previous step, "Start over" to the first one, and the path followed lets you go back to any choice made.
* The figures of a key (drawings, photos) are shown in the step that calls them, its documents (PDF) open in a new tab, and a key that calls another one (a sub-key) opens it in the same page.
* Each key can also be downloaded for Mycoclé (`.cle` file).
* The page address shows the opened key (`#cle-aleuria-haffner-1993`): the browser's Back button returns to the previous key or list, and the address can be shared.
* The block's "Language" setting chooses the keys shown when the page loads (all by default); visitors can choose another one. With the shortcode: `[champis-cles langue="Français"]` or `[champis-cles langue="fr"]`.

Keys in Mycoclé's encoded format, which can only be downloaded, are not in the list; a sub-key in that format offers its download.

= Languages =

The plugin is written in English and translated into French (France, Belgium and Canada). French-speaking Swiss sites use French (France): WordPress has no French (Switzerland). Champis.net and its data (species, exhibitions, keys) remain in French.

== Installation ==

1. Install the plugin from the Plugins > Add New Plugin menu (search for "Champis.net"), then activate it.
2. In a page or a post, add the "Champis.net exhibition", "Champis.net events" or "Champis.net identification keys" block (search for "champis" in the block inserter), then choose the exhibition, the number of events or the language of the keys in the block. For species pages, add the "Champis.net species page" block to a page (for example "Species"), then, if you wish, the "Champis.net species search" block elsewhere on the site.
3. Save: the list is shown on the published page.

The `[champis-expo-N]`, `[champis-evenements]` and `[champis-cles]` shortcodes remain available, in a "Shortcode" block.

The full user guide: [WordPress plugin](https://champis.net/article/2011478) on champis.net.

== Frequently Asked Questions ==

= My exhibition does not appear in the block's menu =

The menu only offers the exhibitions of the societies that have allowed your site. On champis.net, open your society's page, click "Modifier" and add your site's address (for example `https://www.example.ch`, that of the home page, without a path) to the "Domaines autorisés (partage externe)". "Visible sans compte" must also be checked.

= Where do I find the number of my exhibition? =

Open the exhibition on champis.net: its number is at the end of its address. For `https://champis.net/exhibitions/879`, use `[champis-expo-879]`.

= The site shows "This exhibition does not exist or is not public" =

Check the exhibition number, then your society's settings on champis.net: "Visible sans compte" must be checked, and if "Domaines autorisés (partage externe)" is filled in, your site's address must be in it (for example `https://www.example.ch`).

= The /taxon/… address of a species shows "page not found" =

Check that a published page contains the "Champis.net species page" block, and that your site is allowed: on champis.net, your society must have exhibitions, "Visible sans compte" checked and the site's address in its "Domaines autorisés (partage externe)". If the /taxon/… addresses still do not work, save the permalink settings once (Settings > Permalinks).

= Which names does the species search know? =

The same as on champis.net: the scientific names, by the beginning of the genus then of the species (for example "bol edu" for *Boletus edulis*), and the French names of common species ("cèpe de Bordeaux", "girolle"). It does not know the common names in other languages.

= How long does it take for a change to appear on my site? =

At most 5 minutes for the list of an exhibition: each visitor's browser keeps it in memory for that time. One hour for the lists of a species page and one day for its other data, which the site keeps in cache.

= Do the identification keys require an authorization? =

No: the Mycoclé keys are shown on any site, without settings. Only exhibitions and species pages require your society to allow your site on champis.net.

= Where can I get help? =

The plugin's user guide is on champis.net: [WordPress plugin](https://champis.net/article/2011478). The "Help" link under the plugin, in the plugins list, and the one in each block's settings also lead to it. For a question, write to info@champis.net.

== External services ==

The blocks and shortcodes read public data, directly from the visitor's browser, except species pages, read by the site's server. No data about the site's visitors is sent there, apart from what any web request contains (IP address, browser) and, for the species search, the text searched for.

* **The champis.net forum** (https://champis.net): exhibitions, events and species. The site sends it its address, to know the exhibitions that allow it (in the editor, and from the server for species pages). Species pages and, for the sitemap, the list of the species that appear in your lists are requested by the site's server and kept in cache (one hour to one day). The species search sends champis.net the text the visitor types. Terms of use and privacy: https://champis.net
* **The Mycoclé keys API** (https://api.mycolim.fr): the list of identification keys, then each key the visitor opens, its figures and documents, and its file when they download it. It publishes the catalogue of the public repository https://github.com/Mycocle/cles; the keys link to the page of Mycoclé, the software they come from: https://mycolim.fr/logiciels/mycocle/

== Changelog ==

= 4.4.1 =
* Species pages: SwissFungi, iNaturalist, the Danish Fungal Atlas and Wikipedia (in French) in the references, when they have a page for the species.

= 4.4.0 =
* Species search: a species found by its French name ("cèpe de Bordeaux", "girolle") now shows it, before the scientific name.
* Species search: when nothing matches what is typed, the closest names are suggested and announced as such ("Did you mean"), in case of a typing mistake. The Enter key then no longer opens the first one: the visitor chooses.
* The help of the search and the FAQ no longer say that it only knows scientific names.

= 4.3.2 =
* Species pages: the page refused to a robot is no longer read from champis.net first. The robots were refused since 4.3.1, but the requests to champis.net went on.

= 4.3.1 =
* Species pages: robots (search engines, AI crawlers...) only get the pages of the species that appear in your lists, those of the sitemap. They used to follow the links to parent and child taxa through the whole classification: tens of thousands of pages a day on a single site, each one read from champis.net. Nothing changes for visitors, for the preview of a shared link, or for an assistant opening a page for someone.

= 4.3.0 =
* Upcoming events: one card per event, with its date in a badge. An event over several days shows all of them ("16–17 Oct", or one line per date over two months), and the full dates are written out with the days of the week, in the language of your site. The cards use your theme's font and colours; a theme can give the badge its own with the `champis-event-date` class.

= 4.2.1 =
* Species pages: the link to GBIF is back among the references, next to the one to Catalogue of Life.

= 4.2.0 =
* Species pages and species search: the names, the classification and the synonyms always come from Catalogue of Life, as on champis.net. The "Species names from" setting is removed.
* Species pages: their address is `/taxon/{number}/{name}/`. The old one, `/species/{number}/{name}/`, redirects there permanently: the links already made keep working. A species Catalogue of Life does not have keeps its page at the old address.
* Species pages: search engines index the pages of the species that appear in your lists even if the page that holds the block is set to "No Index" in your SEO plugin, which used to apply to them too. The other species pages stay out, and so does a whole site closed to search engines.
* Species pages: those of the species that appear in your lists are in the site's sitemap (that of Rank Math SEO or of WordPress), updated once a day.
* Species pages: when champis.net does not respond, a page the site does not have in cache says it is temporarily unavailable (503) instead of "page not found", so search engines keep it; a page shown without part of its data is not kept in the page cache.

= 4.1.0 =
* Species pages and species search: a new "Species names from" setting, GBIF (as before) or Catalogue of Life, for the whole site. An administrator changes it in the settings of the "Champis.net species page" or "Champis.net species search" block.
* Species pages: no more link to GBIF for a species GBIF does not have (added on champis.net).

= 4.0.1 =
* Exhibition block and shortcode: the space of the species list is reserved while it loads, so the rest of the page (text, gallery) no longer jumps when the list appears.
* The French (Switzerland) translation files are removed: WordPress has no French (Switzerland), French-speaking Swiss sites use French (France).

= 4.0.0 =
* The plugin is now written in English and translated into French (France, Belgium and Canada): French-speaking sites keep everything in French, other sites show it in English. The translations come with the plugin and from translate.wordpress.org.
* Dates and sorting follow the site's language.
* The default label of the species search block follows the site's language; a label set in the block is kept.

= 3.7.2 =
* Species pages: Champis.net in the references, after MycoDB, with a link to the species page on champis.net (photos, discussions, identification keys).

= 3.7.1 =
* Species pages: the photos of your lists as a slideshow at the top of the page, as on champis.net (arrows, swipe, keyboard), each captioned with the species name and number, then with the list and its date, and fullscreen in the viewer of the exhibitions' slideshow. They replace the thumbnails under each list.
* Species pages: "Dans nos listes" becomes "Our observations", one row per list (date, name, place and number), and no longer appears for a species that appears in none.
* Species search: the label can be a heading (the block's "Label style" setting), styled like the neighbouring headings; in the species page, "Search for another species" is the size of the other parts.

= 3.7.0 =
* New "Champis.net species page" block: placed in a page, it shows at the site's `/species/{number}/{name}/` address the page of a champis.net species (names, references, classification, child taxa, synonyms) and the lists of your society where it appears, with their photos. For the sites champis.net allows, like exhibitions.
* New "Champis.net species search" block: a field that suggests champis.net species and leads to their page on the site.
* Exhibitions: species names lead to their page on the site, if it has one, rather than to champis.net.

= 3.6.0 =
* Identification keys: they now come from the Mycoclé keys API (api.mycolim.fr), which publishes the catalogue of the Mycocle/cles repository: more than 730 keys to follow instead of 570, with their authors, year and language.
* Keys: the figures (drawings, photos) are shown in the step that calls them, PDF documents open in a new tab, and a sub-key opens in the same page (Back returns to the previous key).
* Keys: each key can be downloaded for Mycoclé; the link to its discussion on champis.net is removed.
* Keys: the address of an opened key becomes `#cle-` followed by its identifier (`#cle-aleuria-haffner-1993`); the old addresses with `#cle-` followed by a number no longer open it. The shortcode also accepts the language code: `[champis-cles langue="fr"]`.
* The "Mycoclé, G. Fannechère" link leads to Mycoclé's new site, mycolim.fr.

= 3.5.0 =
* New "Champis.net identification keys" block and new `[champis-cles]` shortcode: the freely available identification keys of champis.net (more than 570, those of the Champis app), to search by title or author, filter by language and follow choice after choice down to the species name. The source, "Mycoclé, G. Fannechère", is credited. The block's "Language" setting, or `langue="…"` in the shortcode, chooses the keys shown first.
* Help: a link to the plugin's user guide on champis.net (https://champis.net/article/2011478) in the plugins list, in each block's settings and in this file. It replaces the old link to the forum, which no longer worked.

= 3.4.0 =
* New "Champis.net exhibition" block: the exhibition is chosen from a menu, which offers those of the societies that have entered the site's address in their "Domaines autorisés (partage externe)" on champis.net. The list is shown in the editor. The "Species shown" setting sets the number of species shown first and at each click on "Show more".
* New "Champis.net events" block: the upcoming events, with their number as a setting (from 1 to 50).
* The `[champis-expo-N]` and `[champis-evenements]` shortcodes work as before.

= 3.3.0 =
* Exhibitions: the notes entered for a species on champis.net are shown, as on the exhibition's public page. An "i" icon next to the species name opens them in a small window (also with the keyboard and a screen reader); Escape, the Close button or a click outside close it.

= 3.2.2 =
* Exhibitions: more discreet "Slideshow" and "Show more" buttons, with a thin outline rather than the theme's filled button. "Slideshow" joins the summary line, "Show more" is centred under the list.
* Exhibitions: an icon before the Excel and PDF links.
* Exhibitions: the search field says "Search by name or number…", or only "Search by name…" if the exhibition does not number its species.

= 3.2.1 =
* Exhibitions: the list stays readable whatever the theme (text size, fields, buttons and table), for example with Divi.
* Removal of the old `[champis-events]` and `[champis-exhibition-N]` shortcodes, whose services (api.champis.net and intranet.champis.net) no longer exist. Use `[champis-evenements]` and `[champis-expo-N]`.

= 3.2.0 =
* Exhibitions: a script about 15 times lighter (16 KB instead of 236), without an interface library; the list takes the style of the theme's fields, lists and buttons.
* Exhibitions: a "Species" column brings together the scientific name and the common name, the Family column is removed; sorting is done with a "Sort by" menu, which also offers the latest and first additions.
* Exhibitions: "Show more" (20 more species at each click) replaces pagination by pages.
* Exhibitions: a slideshow of all the photos of the list; a thumbnail opens it at the photo of its species.
* Exhibitions: the Excel and PDF files are those of champis.net (the Excel library is no longer loaded), and the PDF is new.

= 3.1.0 =
* Exhibitions: if the exhibition numbers its species, a No. column (sortable) is shown first and the list is first in number order ("2a" before "10a"), including in the Excel export. Without numbers, nothing changes: no No. column and alphabetical order by scientific name.

= 3.0.3 =
* Exhibitions: the text of the list is no longer shown very small with themes that reduce the page's base size (for example html { font-size: 62.5% }).

= 3.0.2 =
* Exhibitions: the exhibition name is no longer shown above the list, it duplicated the title of the post or page.

= 3.0.1 =
* Exhibitions: the Photos column only appears if the exhibition has photos.

= 3.0.0 =
* New `[champis-expo-N]` shortcode: species list of an exhibition, read from the new champis.net forum.
* New `[champis-evenements]` shortcode: upcoming events, read from the new champis.net forum.
* Exhibitions: search by common name and family ignoring accents, sorting by column, Family column, photo thumbnails, viewer with caption, keyboard arrows and swipe, dates and number of species, links to the champis.net species pages, full Excel export (number, author, family), error messages, small screens.
* Events: e-mail addresses become links, links show the site name rather than the full address, message in case of failure.
* The display uses the theme's font and link colour.
* Scripts are only loaded on the pages that use them, use the React version provided by WordPress, and the Excel library is only loaded on clicking "Download".
* Requires WordPress 6.6 or later.

== Upgrade Notice ==

= 4.2.0 =
Species pages and species search always use Catalogue of Life, as on champis.net. The old `/species/…` addresses redirect to the new `/taxon/…` ones.

= 4.0.1 =
The rest of the page no longer jumps when an exhibition's species list appears.

= 4.0.0 =
The plugin is now written in English and translated into French (France, Belgium, Canada): French-speaking sites keep everything in French.

= 3.7.0 =
Species pages and species search on your site, for the sites champis.net allows. Add the "Champis.net species page" block to a page to enable them.

= 3.6.0 =
The identification keys come from the Mycoclé keys API (api.mycolim.fr): more keys, with their figures. Shared links to a key (`#cle-` followed by a number) change.

= 3.2.1 =
The old `[champis-events]` and `[champis-exhibition-N]` shortcodes are removed: replace them with `[champis-evenements]` and `[champis-expo-N]`.

= 3.0.0 =
Requires WordPress 6.6. New `[champis-expo-N]` and `[champis-evenements]` shortcodes; the old ones still work.

== Development ==

The shortcode widgets and the species search are in `assets/js/` and are built into `assets/dist/` by esbuild (`build.mjs`). Species pages (addresses, reading champis.net, display) are in `includes/species.php`. The blocks are in `src/` and are built into `build/` by `@wordpress/scripts`, as in the WordPress tutorial. A single command builds both:

    npm install
    npm run build

`expo.js`, `events.js`, `cles.js` and `species-search.js` use the React provided by WordPress, and `wp.i18n` for their translations. The styles of `expo.js`, `events.js` and `cles.js` (`assets/js/expo.css`, `assets/js/events.css`, `assets/js/cles.css`) are embedded in them. In the editor, each block shows the same component (`expo-widget.jsx`, `events-list.jsx`, `cles-widget.jsx`).

The texts are in English; the French translations are in `languages/` (`.po`, `.mo`, `.l10n.php` and, for the scripts, `.json` made by `wp i18n make-json`). After changing a text: `wp i18n make-pot . languages/champis-net.pot --exclude=src,assets/js,node_modules,languages`, update the `.po` files, then `wp i18n make-json languages --no-purge`, `wp i18n make-mo languages` and `wp i18n make-php languages`.

To test with another instance of the forum, define the `CHAMPIS_FLARUM_API_BASE` constant (for example in `wp-config.php`) before the plugin loads; for another instance of the keys API (for example a local copy of mycocle-api), the `CHAMPIS_CLES_API_BASE` constant. For a local copy of the site to pass for the real one (exhibitions and species pages allowed), the `CHAMPIS_NET_SITE_ORIGIN` constant (for example `https://www.example.ch`).
