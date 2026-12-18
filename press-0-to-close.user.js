// ==UserScript==
// @name         Narrow One - Press 0 to Close
// @match        https://*.narrow.one/*
// @author       ocean man
// @run-at       document-start
// @grant        window.close
// ==/UserScript==

window.addEventListener('keydown', (event) => {
    if (event.key !== '0' || event.repeat || event.isComposing ||
        event.ctrlKey || event.altKey || event.metaKey || event.shiftKey) {
        return;
    }

    const target = event.target;
    if (target instanceof HTMLElement &&
        (target.isContentEditable ||
         target.closest('input, textarea, select, [role="textbox"]'))) {
        return;
    }

    event.preventDefault();
    window.close();
}, true);
