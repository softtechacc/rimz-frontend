import React, { useEffect, useMemo, useState } from 'react';
import { CSSTransition, SwitchTransition } from 'react-transition-group';
import { HighTechItem } from '../09-high-tech';
import clsx from 'clsx';
import { useDefTranslation } from 'shared/lib/utils/translations';
import { MediaQuery } from 'shared/ui/media-query';
import rootCss from '../09-high-tech/high-tech.module.scss';
import css from './high-tech-slider.module.scss';

const ANIMATION_DURATION = 4800;

export const HighTechSlider: React.FC = () => {
    const [t] = useDefTranslation();
    const items = useMemo(
        () => t<HighTechItem[]>('homePage.highTech.data', true),
        []
    );
    const [activeItem, setActiveItem] = useState(items[0]);

    const changeItem = () => {
        let index = items.findIndex((item) => item.title === activeItem.title);
        setActiveItem(items[index + 1] || items[0]);
    };

    useEffect(() => {
        const timer = setTimeout(() => changeItem(), activeItem.duration || ANIMATION_DURATION);
        return () => clearTimeout(timer);
    }, [activeItem]);

    return (
        <div className={rootCss.box}>
            <div className={rootCss.box_left}>
                <MediaQuery
                    size="max.lg"
                    children={
                        <p className={rootCss.text}>
                            {t('homePage.highTech.text')}
                        </p>
                    }
                />

                <div className={rootCss.image}>
                <SwitchTransition mode="out-in">
                    <CSSTransition
                        key={activeItem.title}
                        classNames={css}
                        timeout={200}
                        in
                    >
                        {/(mp4|avi|webm)$/.test(activeItem.media) ? (
                            <video src={activeItem.media} playsInline muted autoPlay />
                        ) : (
                            <img src={activeItem.media} loading="lazy" alt="" />
                        )}
                    </CSSTransition>
                </SwitchTransition>
                    {/* <img src="/img/home/high-tech.jpg" loading="lazy" alt="" /> */}
                </div>

                <img
                    className={rootCss.logo}
                    src="/img/icons/logo.svg"
                    loading="lazy"
                    alt=""
                />
            </div>
            <div className={css.root}>
                <p className={css.text}>{t('homePage.highTech.text')}</p>
                <div className={css.content}>
                    <div className={css.titles}>
                        {items.map((item) => (
                            <p
                                className={clsx(
                                    css.titles_item,
                                    activeItem.title === item.title &&
                                        css.titles_itemActive
                                )}
                                onClick={() => setActiveItem(item)}
                                key={item.title}
                            >
                                {item.title}
                                <span>
                                    <strong style={{ animationDuration: (activeItem.duration || ANIMATION_DURATION) + "ms" }} />
                                </span>
                            </p>
                        ))}
                    </div>

                    <SwitchTransition mode="out-in">
                        <CSSTransition
                            key={activeItem.title}
                            classNames={css}
                            timeout={200}
                            in
                        >
                            <div className={css.description}>
                                <p className={css.description_subtitle}>
                                    {activeItem.subtitle}
                                </p>
                                <p className={css.description_text}>
                                    {activeItem.text}
                                </p>
                            </div>
                        </CSSTransition>
                    </SwitchTransition>
                </div>
            </div>
        </div>
    );
};
