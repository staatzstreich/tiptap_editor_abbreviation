<?php

declare(strict_types=1);

namespace MichaelStaatz\TiptapEditorAbbreviation\Hooks;

use TYPO3\CMS\Core\Page\PageRenderer;

/**
 * Adds the language labels for this extension to the backend JavaScript object
 * TYPO3.lang so that abbr.js can retrieve them via window.TYPO3.lang[‘abbr_*’]
 */
class PageRendererHook
{
    public function addLanguageLabels(array $params, PageRenderer $pageRenderer): void
    {
        $pageRenderer->addInlineLanguageLabelFile(
            'EXT:tiptap_editor_abbreviation/Resources/Private/Language/locallang.xlf',
            'abbr_'
        );
    }
}
