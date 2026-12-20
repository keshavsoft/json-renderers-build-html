import definitions from 'https://keshavsoft.github.io/declarative-definitions/json/v11/definitions.json' with {type: 'json'};

import editors from './editors/index.js';
import addListeners from './addListeners/index.js';

const showMainKeys = () => {
    const keys = Object.keys(definitions);

    window.ks.jsonRenderers.build.simple.render({
        type: "selectOptionsOnly", raka: keys,
        targetHtmlId: "mainKeySelect"
    });
};

const start = async () => {
    try {
        const editorInstances = await editors(definitions);

        showMainKeys();

        addListeners(editorInstances, definitions);
    } catch (error) {
        console.error(error);
    };
};

start().then();