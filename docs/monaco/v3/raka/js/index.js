import definitions from "https://keshavsoft.github.io/declarative-definitions/json/v12/definitions.json" with { type: "json" };
import specsOfBase from "https://keshavsoft.github.io/declarative-spec-base/json/v5/spec.json" with { type: "json" };
import sampleRaka from "../data/sampleRaka.json" with { type: "json" };

import createEditors from "./editors/index.js";
import addListeners from "./addListeners/index.js";
import actions from "./addListeners/actions.js";

const DEFINITIONS_URL = "https://keshavsoft.github.io/declarative-definitions/json/v12/definitions.json";

const start = async () => {
    try {
        const channel = new BroadcastChannel("json-renderers-build-html-v3");
        const { dataEditor, defEditor } = await createEditors(sampleRaka);

        addListeners({ definitions, specsOfBase, dataEditor, defEditor, channel });

        const mainKeys = Object.keys(definitions);
        const defaultMain = mainKeys.includes("table") ? "table" : mainKeys[0];
        actions.populateSelect(document.getElementById("mainKeySelectId"), mainKeys, defaultMain);

        const subKeys = Object.keys(definitions[defaultMain] || {});
        const defaultSub = subKeys.includes("simple") ? "simple" : subKeys[0];
        actions.populateSelect(document.getElementById("subKeySelectId"), subKeys, defaultSub);

        actions.showSelectedDefinition();

        document.getElementById("formFooterUrlId").textContent = DEFINITIONS_URL;
        document.getElementById("statusId").textContent = "Ready — click Base (0) or any Step button to build HTML progressively";
    } catch (error) {
        console.error(error);
        const statusEl = document.getElementById("statusId");
        if (statusEl) statusEl.textContent = error.message;
    }
};

start();
