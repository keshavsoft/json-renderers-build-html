let context = { htmlEditor: null };

const setContext = (nextContext) => {
    context = nextContext;
};

const showOutputAction = ({ mainKey, subKey, raka = {}, time } = {}) => {
    const titleEl = document.getElementById("pokaTitleId");
    const statusEl = document.getElementById("pokaStatusId");
    const linesEl = document.getElementById("pokaLinesId");

    const label = `${mainKey} - ${subKey}`;
    const html = window.ks.jsonRenderers.build.html.render({
        mainKey,
        subKey,
        raka
    });

    context.htmlEditor.setValue(html);
    if (titleEl) titleEl.textContent = label;
    if (statusEl) statusEl.textContent = `Built at ${time || new Date().toLocaleTimeString()}`;
    if (linesEl) linesEl.textContent = `${html.split("\n").length} lines · html`;
};

const copyHtmlAction = async () => {
    const statusEl = document.getElementById("pokaStatusId");
    try {
        await navigator.clipboard.writeText(context.htmlEditor.getValue());
        if (statusEl) statusEl.textContent = "Copied HTML to clipboard";
    } catch {
        if (statusEl) statusEl.textContent = "Copy failed";
    }
};

export default {
    setContext,
    showOutputAction,
    copyHtmlAction
};
