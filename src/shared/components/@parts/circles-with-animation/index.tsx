import React, { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import clsx from 'clsx';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import { Button } from 'shared/components/button';
import { CircleContent } from 'shared/components/circle-content';
import { formatNumberWithZero } from 'shared/lib/utils/format';
import { useDefTranslation } from 'shared/lib/utils/translations';
import { MediaQuery } from 'shared/ui/media-query';
import css from './circles-with-animation.module.scss';

interface Props {
    className?: string;
    theme?: "dark" | "light";
}

const data = [
    {
        title: 'Sit amet',
        subtitle: 'More than 300 models',
        text: 'Choose a model of disks from the catalog, or contact us to order a unique design',
    },
    {
        title: 'Sit amet',
        subtitle: 'More than 300 models',
        text: 'Choose a model of disks from the catalog, or contact us to order a unique design',
    },
    {
        title: 'Sit amet',
        subtitle: 'More than 300 models',
        text: 'Choose a model of disks from the catalog, or contact us to order a unique design',
        isCatalogButton: true,
    },
];

export const CirclesWithAnimation: React.FC<Props> = ({ className, theme = "white" }) => {
    const rootRef = useRef<HTMLDivElement>(null);
    const [isVisible, setVisible] = useState(false);
    const [t] = useDefTranslation();

    useGSAP(() => {
        const ctx = gsap.context(() => {
            ScrollTrigger.create({
                trigger: rootRef.current,
                start: 'top center',
                toggleActions: 'restart pause pause pause',
                onToggle: (self) => self.isActive && setVisible(true),
                onLeaveBack: (self) => self.disable() 
            });
        });

        return () => ctx.revert();
    });

    return (
        <div
            className={clsx(css.root, isVisible && css.rootVisible, css[theme], className)}
            ref={rootRef}
        >
            <div className="container">
                <div className={css.wrapper}>
                    {data.map((item, id) => (
                        <CircleContent
                            className={clsx('circle', css.circle)}
                            classNameCircle={css.circleRound}
                            key={id}
                        >
                            <div className={css.circle_content}>
                                <p className={css.circle_index}>
                                    {formatNumberWithZero(id + 1)}
                                </p>

                                <p className={css.circle_title}>{item.title}</p>

                                <p className={css.circle_subtitle}>
                                    {item.subtitle}
                                </p>

                                <p className={css.circle_text}>{item.text}</p>

                                {/* {item.isCatalogButton && (
                                    <MediaQuery
                                        size="min.xs"
                                        children={
                                            <Button
                                                className={css.catalogBtn}
                                                text={t('catalog')}
                                                icon="arrow-right"
                                            />
                                        }
                                    />
                                )} */}
                            </div>
                        </CircleContent>
                    ))}
                </div>
            </div>
        </div>
    );
};
