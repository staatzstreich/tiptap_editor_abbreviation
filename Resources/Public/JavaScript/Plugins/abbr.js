/**
 * TipTap plugin: <abbr title="..."> for TYPO3
 *
 * Language labels are retrieved via TYPO3.lang[‘abbr_*’].
 * The labels are loaded from locallang.xlf via PageRendererHook.
 */
import {
    defineTipTapPlugin,
    Mark,
    mergeAttributes,
} from '@typo3-tiptap/tiptap/index.js';

import Modal from '@typo3/backend/modal.js';

// ---------------------------------------------------------------------------
// Helper
// ---------------------------------------------------------------------------

function escapeHtml(str) {
    if (!str) return '';
    return str
        .replace(/&/g, '&amp;')
        .replace(/"/g, '&quot;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
}

/**
 * Retrieve the translation from TYPO3.lang.
 * The prefix ‘abbr_’ corresponds to the second parameter of addInlineLanguageLabelFile().
 */
function t(key, fallback) {
    return window.TYPO3?.lang?.['abbr_' + key] || fallback;
}

// ---------------------------------------------------------------------------
// TipTap-Mark-Definition
// ---------------------------------------------------------------------------

const AbbrMark = Mark.create({
    name: 'abbr',
    priority: 1000,
    keepOnSplit: false,

    addAttributes() {
        return {
            title: {
                default: null,
                parseHTML: element => element.getAttribute('title'),
                renderHTML: attributes => {
                    if (!attributes.title) return {};
                    return { title: attributes.title };
                },
            },
        };
    },

    parseHTML() {
        return [{ tag: 'abbr' }];
    },

    renderHTML({ HTMLAttributes }) {
        return ['abbr', mergeAttributes(HTMLAttributes), 0];
    },

    addCommands() {
        return {
            setAbbr: attributes => ({ commands }) =>
                commands.setMark(this.name, attributes),
            unsetAbbr: () => ({ commands }) =>
                commands.unsetMark(this.name),
        };
    },
});

// ---------------------------------------------------------------------------
// TYPO3-Modal-Dialog
// ---------------------------------------------------------------------------

function showAbbrDialog(editor) {
    const isActive = editor.isActive('abbr');
    const currentTitle = isActive
        ? (editor.getAttributes('abbr').title || '')
        : '';

    const content = document.createElement('div');
    content.innerHTML = `
        <div class="form-group">
            <label class="form-label" for="abbr-title-input">
                ${escapeHtml(t('dialog.label', 'Meaning of the abbreviation (title attribute)'))}
            </label>
            <input
                type="text"
                id="abbr-title-input"
                class="form-control"
                value="${escapeHtml(currentTitle)}"
                placeholder="${escapeHtml(t('dialog.placeholder', 'e.g. HyperText Markup Language'))}"
                autocomplete="off"
            >
        </div>
    `;

    function getTitle() {
        return content.querySelector('#abbr-title-input')?.value?.trim() ?? '';
    }

    let modal;

    const buttons = [
        {
            text: t('dialog.button.cancel', 'Cancel'),
            btnClass: 'btn-default btn-sm',
            trigger: () => modal.hideModal(),
        },
    ];

    if (isActive) {
        buttons.push({
            text: t('dialog.button.remove', 'Remove'),
            btnClass: 'btn-warning btn-sm',
            trigger: () => {
                editor.commands.unsetAbbr();
                modal.hideModal();
            },
        });
    }

    buttons.push({
        text: t('dialog.button.save', 'Save'),
        btnClass: 'btn-primary btn-sm',
        trigger: () => {
            const title = getTitle();
            if (title) {
                editor.commands.setAbbr({ title });
            } else if (isActive) {
                editor.commands.unsetAbbr();
            }
            modal.hideModal();
        },
    });

    modal = Modal.advanced({
        title: isActive
            ? t('dialog.title.edit', 'Edit abbreviation')
            : t('dialog.title.add', 'Add abbreviation'),
        content: content,
        severity: -1,
        size: Modal.sizes ? Modal.sizes.small : 'small',
        buttons: buttons,
    });

    setTimeout(() => {
        const input = content.querySelector('#abbr-title-input');
        if (!input) return;
        input.focus();
        if (currentTitle) input.select();

        input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                const title = getTitle();
                if (title) {
                    editor.commands.setAbbr({ title });
                } else if (isActive) {
                    editor.commands.unsetAbbr();
                }
                modal.hideModal();
            }
        });
    }, 100);
}

// ---------------------------------------------------------------------------
// Plugin-Registration
// ---------------------------------------------------------------------------

export default function () {
    return defineTipTapPlugin({
        extensions: [AbbrMark],
        commands: [
            {
                id: 'abbr',
                label: t('toolbar.label', 'Abbreviation (abbr)'),
                iconIdentifier: 'actions-document-info',
                position: {
                    toolbarGroupId: 'formatting',
                    bubbleMenuGroupId: 'formatting',
                },
                status: {
                    isActive: ({ editor }) => editor.isActive('abbr'),
                    isDisabled: ({ editor }) =>
                        !editor.isActive('abbr') && editor.state.selection.empty,
                },
                onExecute: ({ editor }) => {
                    showAbbrDialog(editor);
                },
            },
        ],
    });
}
