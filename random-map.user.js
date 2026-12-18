// ==UserScript==
// @name         Narrow One - Random Map
// @version      1.1
// @author       ocean man
// @match        https://*.narrow.one/*
// @run-at       document-idle
// @grant        none
// ==/UserScript==

(() => {
    'use strict';

    const cardSelector = '.map-item';
    const joinSelector = '.map-item-join-button';
    const toolbarClass = 'ocean-random-map-toolbar';
    let updatePending = false;

    const style = document.createElement('style');
    style.textContent = `
        .${toolbarClass} {
            --random-map-bg: #e1e1e1;
            --random-map-text: #202020;
            --random-map-border: #a7a7a7;
            display: flex;
            justify-content: center;
            grid-column: 1 / -1;
            flex: 0 0 100%;
        }

        html.theme-dark .${toolbarClass} {
            --random-map-bg: #202d47;
            --random-map-text: #ffffff;
            --random-map-border: #62708a;
        }

        .${toolbarClass} > button {
            margin: 6px;
            padding: 8px 18px;
            border: 1px solid var(--default-wrinkled-paper-border-color, var(--random-map-border));
            border-radius: 6px;
            background: var(--secondary-ui-bg-color, var(--random-map-bg));
            color: var(--default-text-color, var(--random-map-text));
            font-size: 17px;
            cursor: pointer;
        }

        .${toolbarClass} > button:hover {
            filter: brightness(.92);
        }

        html.theme-dark .${toolbarClass} > button:hover {
            filter: brightness(1.16);
        }

        .${toolbarClass} > button:focus-visible {
            outline: 2px solid currentColor;
            outline-offset: 2px;
        }
    `;
    document.head.append(style);

    function addRandomButtons() {
        for (const card of document.querySelectorAll(cardSelector)) {
            if (!card.querySelector(joinSelector)) continue;

            const list = card.parentElement;
            if (list.querySelector(`:scope > .${toolbarClass}`)) continue;

            const toolbar = document.createElement('div');
            toolbar.className = toolbarClass;

            const button = document.createElement('button');
            button.type = 'button';
            button.className = 'blueNight';
            button.textContent = 'Random Map';

            button.addEventListener('click', (event) => {
                event.stopPropagation();

                const available = Array.from(
                    list.querySelectorAll(`:scope > ${cardSelector} ${joinSelector}`)
                ).filter((join) =>
                    !join.matches(':disabled, [aria-disabled="true"]') &&
                    !join.closest('[hidden], [inert]') &&
                    join.getClientRects().length > 0 &&
                    getComputedStyle(join).visibility === 'visible'
                );

                if (!available.length) return;

                const index = Math.floor(Math.random() * available.length);
                available[index].click();
            });

            toolbar.append(button);
            list.prepend(toolbar);
        }
    }

    new MutationObserver((changes) => {
        const mapsAdded = changes.some(({ addedNodes }) =>
            Array.from(addedNodes).some((node) =>
                node instanceof Element &&
                (node.matches(cardSelector) || node.matches(joinSelector) ||
                 node.querySelector(`${cardSelector}, ${joinSelector}`))
            )
        );

        if (!mapsAdded || updatePending) return;

        updatePending = true;
        requestAnimationFrame(() => {
            updatePending = false;
            addRandomButtons();
        });
    }).observe(document.body, { childList: true, subtree: true });

    addRandomButtons();
})();
