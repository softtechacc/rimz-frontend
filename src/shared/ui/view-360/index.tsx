import React, { useEffect, useRef } from 'react';
import clsx from 'clsx';
import { create360View } from './lib';
import css from './view-360.module.scss';

interface Props {
    images: string[];
    className?: string;
    transformStep?: number;
    label?: boolean;
    loadFallback?: React.ReactNode;
}

export const View360: React.FC<Props> = ({
    images,
    className,
    transformStep,
    label,
}) => {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (ref.current) {
            const v360 = create360View(ref.current, { transformStep });
            return () => v360.destroy();
        }
    }, [images]);

    return (
        <div className={clsx(css.root, className)}>
            <div className={css.images} ref={ref}>
                {images.map((item) => (
                    <img
                        data-image-view
                        onDragStart={(ev) => ev.preventDefault()}
                        className={css.image}
                        src={item}
                        key={item}
                        loading="lazy"
                        alt=""
                    />
                ))}
            </div>
            {label && (
                <div className={css.label}>
                    <img 
                        className={css.label_circle} 
                        loading="lazy"
                        src="/img/360-circle.svg" 
                        alt="" 
                    />
                    <img 
                        className={css.label_label}
                        loading="lazy"
                        src="/img/360-label.png" 
                        alt="" 
                    />
                </div>
            )}
        </div>
    );
};
