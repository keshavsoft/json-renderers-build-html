const loadMonaco = () =>
    new Promise((resolve, reject) => {
        if (!window.require) {
            reject(new Error("Monaco AMD loader is missing."));
            return;
        }
        window.require(["vs/editor/editor.main"], () => resolve(window.monaco), reject);
    });

const startFunc = async (elementId = "htmlEditorId") => {
    const monaco = await loadMonaco();
    const container = document.getElementById(elementId);
    if (!container) {
        throw new Error(`Editor container not found: ${elementId}`);
    }

    const htmlEditor = monaco.editor.create(container, {
        value: "<!-- Select a definition in Raka and click 'Build HTML ↗' -->\n",
        language: "html",
        automaticLayout: true,
        minimap: { enabled: false },
        readOnly: true
    });

    return { htmlEditor };
};

export default startFunc;
