<?php

return [
    // required import configurations of other extensions,
    // in case a module imports from another package
    'dependencies' => [
        'backend',
    ],
    'tags' => [
        'backend.form',
    ],
    // recursive definition, all *.js files in this folder are import-mapped
    // trailing slash is required per importmap-specification
    'imports' => [
        '@michaelstaatz/tiptap_editor_abbreviation/' => 'EXT:tiptap_editor_abbreviation/Resources/Public/JavaScript/',
    ],
];
