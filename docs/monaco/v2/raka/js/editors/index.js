import leftEditor from './left/index.js';
import columnsEditor from './columns/index.js';

const startFunc = async (definitions) => {
    const [definitionsEditor, selectedJson] = await Promise.all([
        leftEditor(definitions),
        columnsEditor()
    ]);

    return { definitionsEditor, selectedJson };
};

export default startFunc;
