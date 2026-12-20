import MonacoEditor from '../../../monaco/MonacoEditor.js';

const startFunc = async (definitions) => {
    const definitionsEditor = new MonacoEditor({
        elementId: 'definitionsEditor',
        language: 'json',
        value: JSON.stringify(definitions, null, 4)
    });

    return definitionsEditor.initialize();
};

export default startFunc;