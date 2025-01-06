export const createCasesGrid = function<T>(data: T[]) {
    const fillData: T[] = [];
    const offset = 2;

    for(let i = 0; i < 24; i++) {
        let indexOffset = i >= data.length ? offset : 0;
        let index = (i + indexOffset) % (data.length);
        fillData.push(data[index]);
    }

    return fillData
}