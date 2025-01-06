export const formatNumberWithZero = (n: string | number, length = 2) => {
    return n.toString().padStart(length, '0');
};

export const numberWithCommas = (n: number | string) => {
    return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
};

export const inputCreditCard = (value: string) => {
    return value
        .replace(/(\d{4})(?!\s)/g, '$1 ')
        .replace(/([^0-9\s])/gi, '')
        .slice(0, 19)
        .trim();
};

export const inputCreditDate = (value: string) => {
    return value
        .replace(
            /[^0-9]/g,
            '' // To allow only numbers
        )
        .replace(
            /^([2-9])$/g,
            '0$1' // To handle 3 > 03
        )
        .replace(
            /^(1{1})([3-9]{1})$/g,
            '0$1/$2' // 13 > 01/3
        )
        .replace(
            /^0{1,}/g,
            '0' // To handle 00 > 0
        )
        .replace(
            /^([0-1]{1}[0-9]{1})([0-9]{1,2}).*/g,
            '$1/$2' // To handle 113 > 11/3
        );
};

export const inputCreditCVC = (value: string) => {
    return value.replace(/[^0-9]/gi, '').slice(0,3);
};
