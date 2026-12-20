import MonacoEditor from '../../../monaco/MonacoEditor.js';
import definitions from 'https://keshavsoft.github.io/declarative-definitions/json/v11/definitions.json' with {type: 'json'};

const definitionsEditor = new MonacoEditor({
    elementId: 'definitionsEditor',
    language: 'json',
    value: JSON.stringify(definitions, null, 4)
});

const startFunc = async () => {
    return definitionsEditor.initialize();
};

export default startFunc;