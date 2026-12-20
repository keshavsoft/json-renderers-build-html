const loadMonaco = () =>
    new Promise((resolve, reject) => {
        if (!window.require) {
            reject(new Error("Monaco AMD loader is missing."));
            return;
        }
        window.require(["vs/editor/editor.main"], () => resolve(window.monaco), reject);
    });

const createEditors = async (sampleRaka) => {
    const monaco = await loadMonaco();

    const dataEditor = monaco.editor.create(document.getElementById("dataEditorId"), {
        value: JSON.stringify(sampleRaka, null, 2),
        language: "json",
        automaticLayout: true,
        minimap: { enabled: false },
        tabSize: 2
    });

    const defEditor = monaco.editor.create(document.getElementById("defEditorId"), {
        value: "{}",
        language: "json",
        automaticLayout: true,
        minimap: { enabled: false },
        readOnly: true,
        tabSize: 2
    });

    return { dataEditor, defEditor };
};

export default createEditors;
