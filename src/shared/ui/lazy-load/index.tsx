import React, { useEffect, useRef, useState } from 'react';
import { lazyLoad } from './lazy-load';
import css from './lazy-load.module.scss';

interface Props {
    src: string;
    thumbSrc?: string;
    loading?: React.ReactNode;
    offset?: string;
    className?: string;
    alt?: string;
    width?: number;
    height?: number;
}

export const LazyLoad = React.forwardRef<HTMLImageElement, Props>(({
    src,
    className,
    offset,
    thumbSrc,
    alt,
    height,
    width,
    loading,
}, ref) => {
    const [loaded, setLoaded] = useState(false);
    const imageRef = useRef<HTMLImageElement>();

    useEffect(() => {
        if (imageRef.current && !loaded) {
            setLoaded(false);

            const lazy = lazyLoad(imageRef.current, {
                offset,
                callback({ loaded }) {
                    setLoaded(loaded)
                },
            });

            return () => lazy.destroy();
        }
    }, [src, offset]);

    if(!loaded && loading) {
        return loading;
    }

    return (
        <img
            ref={(node) => {
                if(node) {
                    if(typeof ref === 'function') {
                        ref(node)
                    }
                    if(ref && typeof ref === 'object') {
                        ref.current = node;
                    }
                    imageRef.current = node;
                }
            }}
            src={loaded ? src : thumbSrc}
            style={{ visibility: (!loaded && !thumbSrc) ? "hidden" : "visible" }}
            className={className}
            alt={alt}
            width={width}
            height={height}
            data-src={loaded ? undefined : src}
            data-loaded={loaded}
        />
    );
});
