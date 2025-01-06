import React, { useEffect, useRef } from 'react';
import clsx from 'clsx';
import Sprite from 'shared/ui/sprite';
import { arrowFollower } from './lib';
import css from './arrow-follower.module.scss';

interface Props {
    className?: string;
    classNameButton?: string;
    onPrev?: () => void;
    onNext?: () => void;
}

export const ArrowFollower: React.FC<Props> = ({
    className,
    classNameButton,
    onNext,
    onPrev,
}) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const buttonRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        if (containerRef.current && buttonRef.current) {
            const follower = arrowFollower(
                containerRef.current,
                buttonRef.current
            );
            return () => follower.destroy();
        }
    }, []);

    return (
        <div className={clsx(css.root, className)} ref={containerRef}>
            <button
                className={clsx(css.button, classNameButton)}
                onClick={onPrev || onNext}
                ref={buttonRef}
            >
                <Sprite.Default icon="arrow-right" style={{ transform: onPrev ? 'scaleX(-1)' : '' }} />
            </button>
        </div>
    );
};
