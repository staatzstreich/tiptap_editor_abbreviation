<?php

$EM_CONF[$_EXTKEY] = [
    'title'       => 'TipTap Editor Abbr-Tag',
    'description' => 'Add abbreviations information through the TipTap Editor',
    'category'    => 'be',
    'author'      => 'Michael Staatz',
    'author_email' => 'michael@staatzstreich.de',
    'state'       => 'stable',
    'version'     => '1.0.0',
    'constraints' => [
        'depends'   => [
            'typo3' => '13.4.0-13.99.99',
        ],
        'conflicts' => [],
        'suggests'  => [],
    ],
];
