let context = {
    definitions: {},
    specsOfBase: {},
    dataEditor: null,
    defEditor: null,
    channel: null
};

const setContext = (nextContext) => {
    context = nextContext;
};

const populateSelect = (selectEl, keys, selectedValue = "") => {
    if (!selectEl) return;
    selectEl.replaceChildren(
        ...keys.map((key) => {
            const opt = document.createElement("option");
            opt.value = key;
            opt.textContent = key;
            if (key === selectedValue) opt.selected = true;
            return opt;
        })
    );
};

const renderStepButtons = (definition) => {
    const bar = document.getElementById("stepButtonsBarId");
    if (!bar) return;
    const steps = definition?.["instructions-type"] || [];

    const makeBtn = (stepCount, label, isBase = false) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = isBase ? "btn btn-outline-secondary btn-sm step-run-btn" : "btn btn-success btn-sm step-run-btn";
        btn.dataset.stepCount = String(stepCount);
        btn.dataset.stepLabel = label;
        btn.textContent = label;
        return btn;
    };

    const buttons = [
        makeBtn(0, "Base (0)", true),
        ...steps.map((step, idx) => makeBtn(idx + 1, `Step ${idx + 1}: ${step.key}`))
    ];
    bar.replaceChildren(...buttons);
};

const showSelectedDefinition = () => {
    const mainKey = document.getElementById("mainKeySelectId")?.value || "";
    const subKey = document.getElementById("subKeySelectId")?.value || "";
    const definition = context.definitions[mainKey]?.[subKey];
    if (!definition) return;

    context.defEditor.setValue(JSON.stringify(definition, null, 2));
    document.getElementById("selectedDefTitleId").textContent = `${mainKey} - ${subKey}`;
    document.getElementById("selectedDefMetaId").textContent = `${(definition["instructions-type"] || []).length} instruction(s)`;
    document.getElementById("rightFooterBaseId").textContent = `baseFromSpec: ${definition.baseFromSpec || "-"}`;
    renderStepButtons(definition);
};

const selectMainKeyAction = () => {
    const mainKey = document.getElementById("mainKeySelectId")?.value || "";
    const subKeys = Object.keys(context.definitions[mainKey] || {});
    populateSelect(document.getElementById("subKeySelectId"), subKeys, subKeys[0] || "");
    showSelectedDefinition();
};

const selectSubKeyAction = () => {
    showSelectedDefinition();
};

const runStepAction = (_event, buttonEl) => {
    const statusEl = document.getElementById("statusId");
    const rightStatusEl = document.getElementById("rightFooterStatusId");
    const mainKey = document.getElementById("mainKeySelectId")?.value || "";
    const subKey = document.getElementById("subKeySelectId")?.value || "";
    const definition = context.definitions[mainKey]?.[subKey];
    if (!definition) return;

    const stepCount = Number(buttonEl.dataset.stepCount || 0);
    const stepLabel = buttonEl.dataset.stepLabel || `Step ${stepCount}`;
    const allSteps = definition["instructions-type"] || [];
    const baseTemplate = context.specsOfBase[definition.baseFromSpec];

    if (baseTemplate === undefined) {
        if (statusEl) statusEl.textContent = `Base spec not found: ${definition.baseFromSpec}`;
        return;
    }

    let raka;
    try {
        raka = JSON.parse(context.dataEditor.getValue());
    } catch (err) {
        if (statusEl) statusEl.textContent = `Invalid data JSON: ${err.message}`;
        return;
    }

    try {
        const sliced = allSteps.slice(0, stepCount);
        const spec = window.ks.jsonRenderers.runInstructions.steps.runInstructions({
            instructions: sliced,
            base: structuredClone(baseTemplate),
            data: raka,
            showLog: false
        });
        const html = window.ks.jsonToHtml.returnString(spec);
        const time = new Date().toLocaleTimeString();

        window.open("../poka/", "jab-build-html-poka-v3");
        const payload = {
            type: "STEP_HTML",
            mainKey,
            subKey,
            stepCount,
            totalSteps: allSteps.length,
            stepLabel,
            html,
            time
        };
        context.channel.postMessage(payload);
        setTimeout(() => context.channel.postMessage(payload), 400);

        if (rightStatusEl) rightStatusEl.textContent = `Ran ${stepLabel}`;
        if (statusEl) statusEl.textContent = `Sent ${mainKey}.${subKey} (${stepCount}/${allSteps.length}) to Poka`;
    } catch (err) {
        if (statusEl) statusEl.textContent = `Step error: ${err.message}`;
    }
};

export default {
    setContext,
    populateSelect,
    showSelectedDefinition,
    selectMainKeyAction,
    selectSubKeyAction,
    runStepAction
};
