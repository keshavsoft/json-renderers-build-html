let context = { htmlEditor: null };

const setContext = (nextContext) => {
    context = nextContext;
};

const showStepHtmlAction = ({ mainKey, subKey, stepCount, totalSteps, stepLabel, html = "", time } = {}) => {
    const titleEl = document.getElementById("pokaTitleId");
    const statusEl = document.getElementById("pokaStatusId");
    const linesEl = document.getElementById("pokaLinesId");

    context.htmlEditor.setValue(html);
    if (titleEl) titleEl.textContent = `${mainKey} - ${subKey} · ${stepLabel} (${stepCount}/${totalSteps})`;
    if (statusEl) statusEl.textContent = `Received from Raka at ${time || new Date().toLocaleTimeString()}`;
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
    showStepHtmlAction,
    copyHtmlAction
};
