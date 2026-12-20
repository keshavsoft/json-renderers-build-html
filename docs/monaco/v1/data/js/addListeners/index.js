const showSubKeys = (inDefinition) => {
    const keys = Object.keys(inDefinition);

    window.ks.jsonRenderers.build.simple.render({
        type: "selectOptionsOnly", raka: keys,
        targetHtmlId: "subKeySelect"
    });
};

const showSubKeysButton = (editorInstances) => {
    const renderButton = document.getElementById("showSubKeysButtonId");

    renderButton.addEventListener("click", () => {
        const select = document.getElementById("mainKeySelect");
        const specJson = JSON.parse(editorInstances?.definitions?.getValue());
        const mainKeyJson = specJson[select.value];

        showSubKeys(mainKeyJson);

        editorInstances.definitions.setValue(JSON.stringify(mainKeyJson));
    });
};

const showDefinitionsButton = (editorInstances) => {
    const renderButton = document.getElementById("showDefinitionsButtonId");

    renderButton.addEventListener("click", () => {
        const subKey = document.getElementById("subKeySelect");

        const specJson = JSON.parse(editorInstances?.definitions?.getValue());

        const toShowDefinition = specJson[subKey.value];

        editorInstances.definitions.setValue(JSON.stringify(toShowDefinition, null, 2));
        // showSubKeys(mainKeyJson);
    });
};

const startFunc = (editorInstances) => {

    showSubKeysButton(editorInstances);
    showDefinitionsButton(editorInstances);
};

export default startFunc;