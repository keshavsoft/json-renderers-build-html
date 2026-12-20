import MonacoEditor from '../../../monaco/MonacoEditor.js';
import columns from '../../../data/columns.json' with {type: 'json'};

const definitionsEditor = new MonacoEditor({
    elementId: 'columnsEditorId',
    language: 'json',
    value: JSON.stringify(columns, null, 4)
});

const startFunc = async () => {
    return definitionsEditor.initialize();
};

export default startFunc;
