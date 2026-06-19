<?php

use MichaelStaatz\TiptapEditorAbbreviation\Hooks\PageRendererHook;

defined('TYPO3') or die();

$GLOBALS['TYPO3_CONF_VARS']['RTE']['Presets']['tiptap'] = 'EXT:tiptap_editor_abbreviation/Configuration/RTE/TipTap.yaml';
$GLOBALS['TYPO3_CONF_VARS']['SC_OPTIONS']['t3lib/class.t3lib_pagerenderer.php']['render-preProcess']['tiptap_editor_abbreviation'] = PageRendererHook::class . '->addLanguageLabels';
