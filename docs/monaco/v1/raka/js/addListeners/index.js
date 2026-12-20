import instructionTypeButtons from './instructionTypeButtons/index.js';

const showSubKeys = (inDefinition) => {
    const keys = Object.keys(inDefinition);

    window.ks.jsonRenderers.build.simple.render({
        type: "selectOptionsOnly", raka: keys,
        targetHtmlId: "subKeySelect"
    });
};

let jFLocalToInputshowSelectedJsonId = (inMainKey, inSubKey) => {
    let jVarLocalHtmlId = 'showSelectedJsonId';
    let jVarLocalshowSelectedJsonId = document.getElementById(jVarLocalHtmlId);

    if (jVarLocalshowSelectedJsonId === null === false) {
        const parts = [inMainKey, inSubKey].filter(Boolean);
        jVarLocalshowSelectedJsonId.innerHTML = parts
            .map(part => `<span class="copy-key-label" role="button" tabindex="0" style="cursor: pointer;" title="Click to copy">${part}</span>`)
            .join(' - ');
    };
};

const showSubKeysButton = (editorInstances, definitions) => {
    const renderButton = document.getElementById("showSubKeysButtonId");

    renderButton.addEventListener("click", () => {
        const selectedValue = jFLocalmainKeySelect();

        jFLocalToInputshowSelectedJsonId(selectedValue);

        const mainKeyJson = definitions[selectedValue];

        showSubKeys(mainKeyJson);

        editorInstances.selectedJson.setValue(JSON.stringify(mainKeyJson, null, 2));
    });
};

let jFLocalmainKeySelect = () => {
    let jVarLocalmainKeySelect = 'mainKeySelect'
    let jVarLocalHtmlId = document.getElementById(jVarLocalmainKeySelect);

    if (jVarLocalHtmlId === null === false) {
        return jVarLocalHtmlId.value.trim();
    };
};

let jFLocalsubKeySelect = () => {
    let jVarLocalsubKeySelect = 'subKeySelect'
    let jVarLocalHtmlId = document.getElementById(jVarLocalsubKeySelect);

    if (jVarLocalHtmlId === null === false) {
        return jVarLocalHtmlId.value.trim();
    };
};

const showDefinitionsButton = (editorInstances) => {
    const renderButton = document.getElementById("showDefinitionsButtonId");

    renderButton.addEventListener("click", () => {
        const selectedValue = jFLocalmainKeySelect();
        const subKeyValue = jFLocalsubKeySelect();

        jFLocalToInputshowSelectedJsonId(selectedValue, subKeyValue);

        const specJson = JSON.parse(editorInstances?.selectedJson?.getValue());

        const toShowDefinition = specJson[subKeyValue];

        editorInstances.selectedJson.setValue(JSON.stringify(toShowDefinition, null, 2));
        // showSubKeys(mainKeyJson);
    });
};

const copyToClipboard = async (text, targetEl, feedbackText = "Copied!") => {
    if (!text) return;
    await navigator.clipboard.writeText(text);

    if (targetEl) {
        const originalText = targetEl.textContent;
        targetEl.textContent = feedbackText;
        setTimeout(() => {
            targetEl.textContent = originalText;
        }, 1200);
    }
};

const copyHeadingLabelButton = () => {
    const containerEl = document.getElementById("showSelectedJsonId");
    if (!containerEl) return;

    containerEl.addEventListener("click", (event) => {
        const labelEl = event.target.closest(".copy-key-label");
        if (!labelEl) return;

        copyToClipboard(labelEl.textContent.trim(), labelEl);
    });
};

const copySelectedJsonButton = (editorInstances) => {
    const copyButton = document.getElementById("copySelectedJsonButtonId");
    if (!copyButton) return;

    copyButton.addEventListener("click", () => {
        const value = editorInstances?.selectedJson?.getValue();
        copyToClipboard(value, copyButton);
    });
};

const openSpecBaseButton = (editorInstances) => {
    const openButton = document.getElementById("openSpecBaseButtonId");
    if (!openButton) return;

    openButton.addEventListener("click", () => {
        try {
            const selectedJson = JSON.parse(editorInstances?.selectedJson?.getValue() || "{}");
            const baseFromSpec = selectedJson?.baseFromSpec?.trim();
            if (!baseFromSpec) return;

            const url = `https://keshavsoft.github.io/declarative-spec-base/monaco/v6/raka/?mainKey=${encodeURIComponent(baseFromSpec)}`;
            window.open(url, "_blank", "noopener");
        } catch (error) {
            console.error(error);
        }
    });
};

const startFunc = (editorInstances, definitions) => {

    showSubKeysButton(editorInstances, definitions);
    showDefinitionsButton(editorInstances);
    copyHeadingLabelButton();
    copySelectedJsonButton(editorInstances);
    openSpecBaseButton(editorInstances);
    instructionTypeButtons(editorInstances);
};

export default startFunc;