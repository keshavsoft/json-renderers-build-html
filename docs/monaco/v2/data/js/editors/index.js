import leftEditor from './left/index.js';
import columnsEditor from './columns/index.js';

const startFunc = async () => {
    const [definitions, columns] = await Promise.all([
        leftEditor(),
        columnsEditor()
    ]);

    return { definitions, columns };
};

export default startFunc;
