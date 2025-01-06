export const searchToInput = (value: string) => {
    const words = value.split(/[-_]/gi);
    return words.map((item) => (item[0] || "").toUpperCase() + item.slice(1)).join(' ');
}

export const inputToSearch = (value: string) => {
    return value.trim().split(' ').join('-').toLowerCase();
}