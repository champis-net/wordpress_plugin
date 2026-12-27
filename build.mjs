// Build des scripts du plugin : npm run build
//
// - expo.js, events.js, cles.js et species-search.js utilisent le React
//   fourni par WordPress (scripts 'react', 'react-dom' et
//   'react-jsx-runtime', WordPress 6.6+) au lieu d'embarquer leur propre
//   copie (~170 Ko de moins chacun).
// - expo.js, events.js, cles.js et species-search.js n'ont pas de
//   bibliothèque d'interface, et leurs styles (assets/js/expo.css,
//   events.css, cles.css, species-search.css) y sont embarqués comme texte
//   (loader "text") : un seul fichier à charger.

import * as esbuild from "esbuild";

const WP_REACT_GLOBALS = {
    "react": "React",
    "react-dom": "ReactDOM",
    "react-dom/client": "ReactDOM",
    "react/jsx-runtime": "ReactJSXRuntime",
    // Les traductions (__, _n, sprintf) : wp.i18n, chargé par WordPress avec
    // les fichiers de langue du script (wp_set_script_translations()).
    "@wordpress/i18n": "wp.i18n",
};

// Remplace chaque import de React et de @wordpress/i18n par la variable
// globale correspondante de WordPress.
const wpReact = {
    name: "wp-react",
    setup(build) {
        build.onResolve({ filter: /^(react(-dom)?(\/client|\/jsx-runtime)?|@wordpress\/i18n)$/ }, (args) => ({
            path: args.path,
            namespace: "wp-react",
        }));
        build.onLoad({ filter: /.*/, namespace: "wp-react" }, (args) => ({
            contents: `module.exports = window.${WP_REACT_GLOBALS[args.path]};`,
        }));
    },
};

const common = {
    bundle: true,
    minify: true,
    loader: { ".js": "jsx", ".css": "text" },
    define: { "process.env.NODE_ENV": '"production"' },
    logLevel: "info",
};

await Promise.all([
    esbuild.build({ ...common, entryPoints: ["assets/js/expo.jsx"], outfile: "assets/dist/expo.js", plugins: [wpReact] }),
    esbuild.build({ ...common, entryPoints: ["assets/js/events.jsx"], outfile: "assets/dist/events.js", plugins: [wpReact] }),
    esbuild.build({ ...common, entryPoints: ["assets/js/cles.jsx"], outfile: "assets/dist/cles.js", plugins: [wpReact] }),
    esbuild.build({ ...common, entryPoints: ["assets/js/species-search.jsx"], outfile: "assets/dist/species-search.js", plugins: [wpReact] }),
    // Le diaporama d'une fiche espèce, avec la visionneuse d'expo.js.
    esbuild.build({ ...common, entryPoints: ["assets/js/species-gallery.jsx"], outfile: "assets/dist/species-gallery.js", plugins: [wpReact] }),
]);
