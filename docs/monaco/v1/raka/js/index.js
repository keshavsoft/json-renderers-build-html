const DEFINITIONS_URL = 'https://keshavsoft.github.io/declarative-definitions/json/v12/definitions.json';

import definitions from 'https://keshavsoft.github.io/declarative-definitions/json/v12/definitions.json' with {type: 'json'};

import editors from './editors/index.js';
import addListeners from './addListeners/index.js';

const showMainKeys = () => {
    const keys = Object.keys(definitions);

    window.ks.jsonRenderers.build.simple.render({
        type: "selectOptionsOnly", raka: keys,
        targetHtmlId: "mainKeySelect"
    });
    const leftUrl = document.getElementById("leftFooterUrlId");
    if (leftUrl) leftUrl.textContent = DEFINITIONS_URL;
    const formFooterUrl = document.getElementById("formFooterUrlId");
    if (formFooterUrl) formFooterUrl.textContent = DEFINITIONS_URL;
    const leftMeta = document.getElementById("leftFooterMetaId");
    if (leftMeta) leftMeta.textContent = `${keys.length} main keys`;
};

const bindBuildHtmlButton = () => {
    const btn = document.getElementById("buildHtmlBtnId");
    if (!btn) return;
    const channel = new BroadcastChannel("json-renderers-build-html");

    btn.addEventListener("click", () => {
        const mainKey = document.getElementById("mainKeySelect")?.value || "";
        const subKey = document.getElementById("subKeySelect")?.value || "";
        const definition = mainKey && subKey ? definitions[mainKey]?.[subKey] : null;
        const rightTitle = document.getElementById("rightFooterTitleId");
        const rightMeta = document.getElementById("rightFooterMetaId");
        const statusEl = document.getElementById("status");

        if (rightTitle && mainKey && subKey) rightTitle.textContent = `${mainKey} - ${subKey}`;
        if (rightMeta) rightMeta.textContent = definition ? `${(definition["instructions-type"] || []).length} instruction(s)` : "No definition";

        window.open("../poka/", "jab-build-html-poka");
        const payload = { type: "BUILD_HTML", mainKey, subKey, definition, time: new Date().toLocaleTimeString() };
        channel.postMessage(payload);
        setTimeout(() => channel.postMessage(payload), 400);

        if (statusEl) statusEl.textContent = mainKey && subKey ? `Sent ${mainKey}.${subKey} to Poka` : "Opened Poka";
    });
};

const start = async () => {
    try {
        const editorInstances = await editors(definitions);

        showMainKeys();

        addListeners(editorInstances, definitions);
        bindBuildHtmlButton();
    } catch (error) {
        console.error(error);
    };
};

start().then();