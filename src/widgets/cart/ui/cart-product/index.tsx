import React from 'react';
import clsx from 'clsx';
import { Counter } from 'shared/components/counter';
import { Theme } from 'shared/lib/enums';
import { IRimService } from 'shared/lib/types';
import { numberWithCommas } from 'shared/lib/utils/format';
import { useDefTranslation } from 'shared/lib/utils/translations';
import Sprite from 'shared/ui/sprite';
import css from './cart-product.module.scss';
import { useLocale } from 'shared/lib/hooks/use-locale';
import { getCoreConfig } from 'shared/lib/config';

interface Props {
    image: string;
    title: string;
    count: number;
    totalPrice: number;
    services: IRimService[];
    min?: number;
    max?: number;
    onUpdate?: (value: number) => void;
    onDelete?: () => void;
}

export const CartProduct: React.FC<Props> = ({ 
    image,
    title,
    count,
    totalPrice,
    services,
    min, 
    max,
    onUpdate,
    onDelete 
}) => {
    const [t] = useDefTranslation();
    const { locale } = useLocale();

    return (
        <div className={css.root}>
            <div className={css.main}>
                <img
                    className={css.image}
                    src={image}
                    alt=""
                />
                <div className={css.info}>
                    <div className={css.info_col}>
                        {/* <p className={css.delivery}>
                            {t('cartModal.expectDelivery')} May 6
                        </p> */}
                        <p className={clsx(css.name, Theme.TEXT)}>
                            {title}
                        </p>
                        <button className={css.removeBtn} onClick={onDelete}>
                            <Sprite.Default icon="close-md" />
                        </button>
                    </div>

                    <div className={css.info_row}>
                        <Counter
                            className={css.counter}
                            value={count}
                            min={min}
                            max={max}
                            onChange={(value) => onUpdate?.(value)}
                        />
                        <div className={css.price}>
                            <p className={clsx(css.price_value, Theme.TEXT)}>
                                {getCoreConfig().currency}{totalPrice.toFixed(2)}
                            </p>
                            <p className={css.price_text}>
                                {
                                    t<Record<string, string>>(
                                        'priceNumbers',
                                        true
                                    )[count]
                                }
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {services.length > 0 && (
                <div className={css.services}>
                    <p className={clsx(css.services_title, Theme.TEXT)}>
                        {t('cartModal.additionalService')}
                    </p>
                    <ul className={css.services_content}>
                        {services.map((service) => (
                            <li className={css.services_item} key={service.id}>
                                <p className={css.services_name}>
                                    {service.name[locale]}
                                </p>
                                <p
                                    className={clsx(
                                        css.services_price,
                                        Theme.TEXT
                                    )}
                                >
                                    + {getCoreConfig().currency}{' '}
                                    {numberWithCommas(service.price.toFixed(2))}
                                </p>
                                <button
                                    className={css.services_removeBtn}
                                    onClick={onDelete}
                                >
                                    <Sprite.Default icon="close-md" />
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
};
