import React, { useEffect, useRef, useState } from 'react';
import { INavComp } from 'shared/lib/types/components';
import { useDefTranslation } from 'shared/lib/utils/translations';
import { cursorFollower } from 'widgets/menu/lib/cursor-follower';
import css from './menu-discover.module.scss';
import clsx from 'clsx';
import { Theme } from 'shared/lib/enums';
import Link from 'next/link';

interface INavCompWithImage extends INavComp {
    image: string;
}

export const MenuDiscover: React.FC = () => {
    const imageRef = useRef<HTMLDivElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const [image, setImage] = useState("/img/menu/catalog.jpg")
    const [t] = useDefTranslation();

    useEffect(() => {
        if (containerRef.current && imageRef.current) {
            const cf = cursorFollower(containerRef.current, imageRef.current);
            return () => cf.destroy();
        }
    }, []);

    return (
        <div className={css.discover} ref={containerRef}>
            <div className={css.discover_image} ref={imageRef}>
                <img src={image} alt="" />
            </div>
            <div className={css.discover_inner}>
                <p className={css.discover_title}>{t('menu.discover')}</p>
                <nav className={css.discover_nav}>
                    {t<INavCompWithImage[]>('menu.nav', true).map((item) => (
                        <Link
                            className={clsx(css.discover_link, Theme.TEXT)}
                            href={item.href}
                            onMouseEnter={() => setImage(item.image)}
                            key={item.name + item.href}
                            prefetch={false}
                        >
                            <span className="menu-follower-close">{item.name}</span>
                        </Link>
                    ))}
                </nav>
            </div>
        </div>
    );
};
