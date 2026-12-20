import bindings from "./bindings.json" with { type: "json" };
import actions from "./actions.js";

const startFunc = (editorInstances) => {
    const boundActions = actions(editorInstances);

    bindings.forEach(({ targetId, event, action }) => {
        window.ks.domPrimitive.bindings.bindEvents(
            targetId,
            [{ event, action }],
            boundActions
        );
    });
};

export default startFunc;
