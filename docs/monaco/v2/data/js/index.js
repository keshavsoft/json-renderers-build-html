import editors from './editors/index.js';
import addListeners from './addListeners/index.js';

const showMainKeys = (inDefinitions) => {
    const definitions = JSON.parse(inDefinitions);

    const keys = Object.keys(definitions);

    window.ks.jsonRenderers.build.simple.render({
        type: "selectOptionsOnly", raka: keys,
        targetHtmlId: "mainKeySelect"
    });
};

const start = async () => {
    try {
        const editorInstances = await editors();

        showMainKeys(editorInstances?.definitions?.value);

        addListeners(editorInstances);
    } catch (error) {
        const statusElement = document.getElementById('status');
        if (statusElement) {
            statusElement.textContent = `Unable to initialize Monaco: ${error.message}`;
        }
        console.error(error);
    };
};

start();