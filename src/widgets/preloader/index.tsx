import React, { useEffect, useRef, useState } from 'react';
import { CSSTransition } from 'react-transition-group';
import { useGSAP } from '@gsap/react';
import clsx from 'clsx';
import gsap from 'gsap';
import { getCoreConfig } from 'shared/lib/config';
import css from './preloader.module.scss';

export const Preloader: React.FC = () => {
    const [hasStarted, setHasStarted] = useState(false);
    const [visible, setVisible] = useState(true);
    const counterRef = useRef<HTMLSpanElement>(null);

    useGSAP(() => {
        const ctx = gsap.context(() => {
            gsap.timeline()
                .from(counterRef.current, {
                    duration: 4,
                    delay: 1,
                    onUpdate: function () {
                        this.targets()[0].innerHTML = Math.ceil(
                            100 * (1 - this.ratio)
                        );
                    },
                    onStart: function () {
                        setHasStarted(true);
                    },
                })
                .to(counterRef.current, {
                    duration: 2,
                    onComplete: function () {
                        setVisible(false);
                    },
                });
        });

        return () => ctx.revert();
    });

    useEffect(() => {
        document.documentElement.style.overflow = visible ? "hidden" : "";
    }, [visible]);

    return (
        <CSSTransition
            classNames={css}
            timeout={1000}
            in={visible}
            mountOnEnter
            unmountOnExit
        >
            <div className={clsx(css.root, hasStarted && css.started)}>
                <div className={css.main}>
                    <div className={css.main_container}>
                        <span className={clsx(css.title, css.percentage)}>
                            <span ref={counterRef}>0</span>%
                        </span>
                        <div className={css.wheel}>
                            <img
                                className={css.wheel_rim}
                                style={{ opacity: 0.15 }}
                                src="/img/preloader/wheel-1.png"
                                alt=""
                            />
                            <div className={css.clipPath}>
                                <img
                                    className={css.wheel_rim}
                                    src="/img/preloader/wheel-1.png"
                                    alt=""
                                />
                            </div>
                            <img
                                className={clsx(css.wheel_rim, css.opacity_1)}
                                src="/img/preloader/wheel-2.png"
                                alt=""
                            />
                            <img
                                className={clsx(css.wheel_rim, css.opacity_2)}
                                src="/img/preloader/wheel-3.png"
                                alt=""
                            />
                        </div>
                        <span className={css.title}>
                            {getCoreConfig().siteName}
                        </span>
                    </div>
                </div>
            </div>
        </CSSTransition>
    );
};
