import React from 'react';
import clsx from 'clsx';
import { CircleDiameter } from 'shared/components/circle-diameter';
import { Theme } from 'shared/lib/enums';
import { useDefTranslation } from 'shared/lib/utils/translations';
import Sprite from 'shared/ui/sprite';
import css from './product.module.scss';
import { numberWithCommas } from 'shared/lib/utils/format';
import Link from 'next/link';
import { getCoreConfig } from 'shared/lib/config';

interface Props {
    url: string;
    img: string;
    model: string;
    diameters: number[];
    basePrice: number;
}

export const Product: React.FC<Props> = ({
    diameters,
    img,
    model,
    url,
    basePrice
}) => {
    const [t] = useDefTranslation();

    return (
        <Link prefetch={false} className={css.root} href={url}>
            <span className={css.image}>
                <img
                    className="relative z-1 img-fill"
                    src={img}
                    alt=""
                />
                <span className={css.new}>
                    <span>{t('new')}</span>
                    <Sprite.Default icon="lightning" />
                </span>
            </span>

            <span className={css.content}>
                <span className={clsx(css.name, Theme.TEXT)}>
                    {model}
                </span>
                {/* <span className={css.characteristics}>5х114,3 / 9.5 / 50 </span> */}
                <span className={css.diametres}>
                    {diameters.map((r) => (
                        <CircleDiameter value={r} key={r} />
                    ))}
                </span>
                <span className={css.bottom}>
                    <span className={clsx(css.color, Theme.TEXT)}>
                        {t('catalogPage.tenColors')}
                    </span>
                    <span className={clsx(css.price, Theme.TEXT)}>
                        {t('moreInformation')}
                        {/* {getCoreConfig().currency} {numberWithCommas(basePrice.toFixed(2))} {t('set')} */}
                    </span>
                </span>
            </span>
        </Link>
    );
};
