import React from 'react';
import Link from 'next/link';
import clsx from 'clsx';
import { Theme } from 'shared/lib/enums';
import { useDefTranslation } from 'shared/lib/utils/translations';
import css from './product-popular.module.scss';
import { numberWithCommas } from 'shared/lib/utils/format';
import { getCoreConfig } from 'shared/lib/config';

interface Props {
    classNames?: {
        root?: string;
        block?: string;
    };
    url: string;
    model: string;
    img: string;
    minPrice: number;
    // colors: {
    //     basic: number;
    //     custom: number;
    // };
}

export const ProductPopular: React.FC<Props> = ({
    classNames,
    // colors,
    img,
    model,
    minPrice,
    url,
}) => {
    const [t] = useDefTranslation();
    return (
        <Link
            prefetch={false}
            className={clsx(css.root, classNames?.root)}
            href={url}
        >
            <span className={clsx(css.block, classNames?.block)}>
                <img className={css.image} src={img} alt="" />
                <span className={css.box}>
                    <span className={css.list}>
                        <span className={css.list_item}>
                            {getCoreConfig().currency}{numberWithCommas(minPrice.toFixed(2))} {t('set')}
                        </span>
                        {/* <span className={css.list_item}>Mansory</span> */}
                    </span>
                </span>
            </span>

            <span className={css.content}>
                <span className={clsx(css.content_title, Theme.TEXT)}>
                    {model}
                </span>
                {/* <span className={css.content_text}>
                    {t('colors')} */}
                    {/* {colors?.basic} Basic + {colors?.custom} Custom colors */}
                {/* </span> */}
            </span>
        </Link>
    );
};
