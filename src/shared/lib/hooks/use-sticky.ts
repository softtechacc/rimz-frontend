import { useMemo, useRef, useEffect } from 'react';

interface Props {
    offset?: string | number;
    onScroll?: (progress: number) => void;
}

export const useSticky = (props: Props = {}) => {
    const stickyRef = useRef<any>(null);
    const iw = useRef(0);

    const options = useMemo(() => {
        return Object.assign({
            offset: 0,
            onScroll: () => {}
        }, props);
    }, [props]);

    const getOffset = (offset?: number | string) => {
        if(typeof offset === 'number') {
            return offset;
        }

        else if(typeof offset === 'string') {
            if(offset.includes('%')) {
                return (parseFloat(offset) / 100) * window.innerHeight;
            }
        }
        
        return 0;
    }

    const scroll = () => {
        if(!stickyRef.current) return;

        const stickyEl = stickyRef.current as HTMLElement;
        const boxEl = stickyEl.parentElement;

        if(!boxEl) return;

        const scrollHeight = boxEl.scrollHeight;

        const boxStartPx = boxEl.getBoundingClientRect().top + window.pageYOffset;
        const contentPx = stickyEl.getBoundingClientRect().top + window.pageYOffset;

        const offset = getOffset(options.offset);

        const scrollHeightWithoutContentPx = scrollHeight - (stickyEl.offsetHeight + offset);

        let progress = 1 - (Math.floor((boxStartPx + scrollHeight) - contentPx) / scrollHeightWithoutContentPx);

        if(progress < 0) progress = 0;

        if(progress > 1) progress = 1;

        options.onScroll(progress);
    }

    const resize = () => {
        if(iw.current !== window.innerWidth) {
            iw.current = window.innerWidth;
            scroll();
        }
    }

    useEffect(() => {
        window.addEventListener('resize', resize);
        window.addEventListener('scroll', resize);
        
        return () => {
            window.removeEventListener('resize', resize);
            window.removeEventListener('scroll', resize);
        }
    })

    useEffect(() => {
        resize();
    }, []);

    return stickyRef;
}