export const createUUID = (length: number = 0) => {
    const len = length > 4 
        ? length
        : Math.round(4 + (Math.random() * 28));

    const CHARS = "ABC0DE1FG2HI3JKL4MNO5PQR6STV7UWX8YZa9bcdefghijklmnopqrstvuwxyz";    

    let uuid = "";

    for(let i = 0; i < len; i++) {
        const id = Math.floor(Math.random() * CHARS.length);
        uuid += CHARS[id];
    }

    return uuid;
}