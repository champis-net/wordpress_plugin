<?php
// This file is generated. Do not modify it manually.
return array(
	'cles' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'champis-net/cles',
		'version' => '3.7.1',
		'title' => 'Clés de détermination champis.net',
		'category' => 'widgets',
		'description' => 'Les clés de détermination Mycoclé, à chercher par titre, auteur ou langue et à parcourir choix après choix.',
		'keywords' => array(
			'champignons',
			'mycologie',
			'détermination',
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
		'version' => '3.7.1',
		'title' => 'Fiche espèce champis.net',
		'category' => 'widgets',
		'description' => 'Fait de cette page celle des fiches espèces : /species/{numéro}/ y affiche les noms, les référentiels, la systématique et les synonymes d\'une espèce de champis.net, et vos expositions qui l\'ont présentée. Sans espèce, la page affiche la recherche.',
		'keywords' => array(
			'champignons',
			'mycologie',
			'espèce',
			'synonymes',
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
		'version' => '3.7.1',
		'title' => 'Événements champis.net',
		'category' => 'widgets',
		'icon' => 'calendar-alt',
		'description' => 'Les prochains événements mycologiques annoncés sur champis.net : expositions, sorties, journées d\'étude.',
		'keywords' => array(
			'champignons',
			'mycologie',
			'agenda',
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
		'viewScript' => 'champis-events-flarum',
		'render' => 'file:./render.php'
	),
	'expo' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'champis-net/expo',
		'version' => '3.7.1',
		'title' => 'Exposition champis.net',
		'category' => 'widgets',
		'description' => 'La liste des espèces d\'une exposition de votre société sur champis.net : recherche, tri, photos, exports Excel et PDF.',
		'keywords' => array(
			'champignons',
			'mycologie',
			'espèces',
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
		'version' => '3.7.1',
		'title' => 'Recherche d\'espèce champis.net',
		'category' => 'widgets',
		'icon' => 'search',
		'description' => 'Un champ pour chercher une espèce par son nom scientifique, qui mène à sa fiche sur votre site : noms, référentiels, synonymes et vos expositions qui l\'ont présentée.',
		'keywords' => array(
			'champignons',
			'mycologie',
			'espèce',
			'recherche',
			'champis'
		),
		'attributes' => array(
			'label' => array(
				'type' => 'string',
				'default' => 'Chercher une espèce'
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
