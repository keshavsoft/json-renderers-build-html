import createEditors from "./editors/index.js";
import addListeners from "./addListeners/index.js";
import actions from "./addListeners/actions.js";
import listenRaka from "./broadcast/listenRaka.js";

const start = async () => {
    try {
        const { htmlEditor } = await createEditors("htmlEditorId");
        addListeners({ htmlEditor });
        listenRaka(actions.showStepHtmlAction);
    } catch (error) {
        console.error(error);
    }
};

start();
