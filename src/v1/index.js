import runInstructions from "json-renderers-run-instructions";
import returnString from "json-to-html-zero";
import registerGlobal from "./register/index.js";

/**
 * Compiles a declarative recipe into a static HTML5 string without touching the DOM.
 */
const render = ({
    mainKey,
    subKey,
    raka,
    options,
    indent = 0,
    showLog = false
} = {}) => {
    const spec = runInstructions({
        instructionMainKey: mainKey,
        instructionSubKey: subKey,
        data: raka,
        options,
        showLog
    });

    return returnString(spec, indent);
};

export { render };
export default render;

registerGlobal(render);
