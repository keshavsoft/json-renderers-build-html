let context = { htmlEditor: null };

const setContext = (nextContext) => {
    context = nextContext;
};

const showOutputAction = (msg = {}) => {
    const titleEl = document.getElementById("pokaTitleId");
    const statusEl = document.getElementById("pokaStatusId");
    const linesEl = document.getElementById("pokaLinesId");

    const label = msg.mainKey && msg.subKey ? `${msg.mainKey} - ${msg.subKey}` : "definition";
    let html = msg.html || "";

    if (!html && window.ks?.jsonRenderers?.build?.html?.render && msg.mainKey && msg.subKey) {
        try {
            html = window.ks.jsonRenderers.build.html.render({
                mainKey: msg.mainKey,
                subKey: msg.subKey,
                raka: {}
            });
        } catch (err) {
            html = `<!-- Error compiling ${label}: ${err.message} -->\n`;
        }
    }

    if (!html) {
        html = `<!-- Definition received: ${label} -->\n<!-- Waiting for window.ks.jsonRenderers.build.html -->\n<pre>\n${JSON.stringify(msg.definition || {}, null, 2)}\n</pre>\n`;
    }

    context.htmlEditor.setValue(html);
    if (titleEl) titleEl.textContent = label;
    if (statusEl) statusEl.textContent = `Received from Raka at ${msg.time || new Date().toLocaleTimeString()}`;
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
