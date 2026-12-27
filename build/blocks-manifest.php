<?php
// This file is generated. Do not modify it manually.
return array(
	'cles' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'champis-net/cles',
		'version' => '4.4.0',
		'title' => 'Champis.net identification keys',
		'category' => 'widgets',
		'description' => 'Mycoclé identification keys, to search by title, author or language and to follow choice after choice.',
		'keywords' => array(
			'mushrooms',
			'mycology',
			'identification',
			'mycoclé',
			'champis'
		),
		'attributes' => array(
			'language' => array(
				'type' => 'string',
				'default' => ''
			)
		),
		'supports' => array(
			'html' => false,
			'align' => array(
				'wide'
			)
		),
		'textdomain' => 'champis-net',
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'viewScript' => 'champis-cles',
		'render' => 'file:./render.php'
	),
	'espece' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'champis-net/espece',
		'version' => '4.4.0',
		'title' => 'Champis.net species page',
		'category' => 'widgets',
		'description' => 'Makes this page the species page: /taxon/{number}/ shows the names, references, classification and synonyms of a champis.net species, and your society’s observations of it. Without a species, the page shows the search.',
		'keywords' => array(
			'mushrooms',
			'mycology',
			'species',
			'synonyms',
			'champis'
		),
		'attributes' => array(
			'showName' => array(
				'type' => 'boolean',
				'default' => false
			)
		),
		'supports' => array(
			'html' => false,
			'multiple' => false,
			'align' => array(
				'wide'
			)
		),
		'textdomain' => 'champis-net',
		'editorScript' => 'file:./index.js',
		'style' => 'file:./style-index.css',
		'viewScript' => 'champis-species-search',
		'render' => 'file:./render.php'
	),
	'evenements' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'champis-net/evenements',
		'version' => '4.4.0',
		'title' => 'Champis.net events',
		'category' => 'widgets',
		'icon' => 'calendar-alt',
		'description' => 'The upcoming mycological events announced on champis.net: exhibitions, forays, study days.',
		'keywords' => array(
			'mushrooms',
			'mycology',
			'calendar',
			'champis'
		),
		'attributes' => array(
			'limit' => array(
				'type' => 'integer',
				'default' => 10
			)
		),
		'example' => array(
			'attributes' => array(
				'limit' => 3
			)
		),
		'supports' => array(
			'html' => false
		),
		'textdomain' => 'champis-net',
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'viewScript' => 'champis-events-flarum',
		'render' => 'file:./render.php'
	),
	'expo' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'champis-net/expo',
		'version' => '4.4.0',
		'title' => 'Champis.net exhibition',
		'category' => 'widgets',
		'description' => 'The species list of an exhibition of your society on champis.net: search, sorting, photos, Excel and PDF exports.',
		'keywords' => array(
			'mushrooms',
			'mycology',
			'species',
			'champis'
		),
		'attributes' => array(
			'exhibitionId' => array(
				'type' => 'integer'
			),
			'pageSize' => array(
				'type' => 'integer',
				'default' => 20
			)
		),
		'supports' => array(
			'html' => false,
			'align' => array(
				'wide',
				'full'
			)
		),
		'textdomain' => 'champis-net',
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'viewScript' => 'champis-expo',
		'render' => 'file:./render.php'
	),
	'recherche-espece' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'champis-net/recherche-espece',
		'version' => '4.4.0',
		'title' => 'Champis.net species search',
		'category' => 'widgets',
		'icon' => 'search',
		'description' => 'A field to search for a species by its scientific or French name, leading to its page on your site: names, references, synonyms and your society’s observations of it.',
		'keywords' => array(
			'mushrooms',
			'mycology',
			'species',
			'search',
			'champis'
		),
		'attributes' => array(
			'label' => array(
				'type' => 'string',
				'default' => ''
			),
			'headingLevel' => array(
				'type' => 'integer',
				'default' => 0
			)
		),
		'supports' => array(
			'html' => false
		),
		'textdomain' => 'champis-net',
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'viewScript' => 'champis-species-search',
		'render' => 'file:./render.php'
	)
);
