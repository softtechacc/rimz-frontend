export const createGrid = <T>(initialData: T[], count: number = 3) => {
    const data: T[][] = [];

    let item: T[] = [];

    for(let i = 0; i < initialData.length; i++) {
        if(item.length === count) {
            data.push(item);
            item = [];
        }
        item.push(initialData[i]);
    }
    
    data.push(item);

    return data;
}