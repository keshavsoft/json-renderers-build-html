const loadMonaco = () =>
    new Promise((resolve, reject) => {
        if (!window.require) {
            reject(new Error("Monaco AMD loader is missing."));
            return;
        }
        window.require(["vs/editor/editor.main"], () => resolve(window.monaco), reject);
    });

const createEditors = async (elementId = "htmlEditorId") => {
    const monaco = await loadMonaco();
    const htmlEditor = monaco.editor.create(document.getElementById(elementId), {
        value: "<!-- Click Base (0) or any Step button in Raka to see progressive HTML output -->\n",
        language: "html",
        automaticLayout: true,
        minimap: { enabled: false },
        readOnly: true
    });
    return { htmlEditor };
};

export default createEditors;
