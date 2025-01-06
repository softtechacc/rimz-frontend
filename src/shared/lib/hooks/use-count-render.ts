import { useRef, useEffect } from 'react';

export const useCountRender = () => {
    const countRenders = useRef(0);

    useEffect(() => {
        countRenders.current++;
    });

    return countRenders;
}