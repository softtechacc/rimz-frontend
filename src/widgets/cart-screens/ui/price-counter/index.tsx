import React from 'react';
import clsx from 'clsx';
import { Counter } from 'shared/components/counter';
import { useDefTranslation } from 'shared/lib/utils/translations';
import { numberWithCommas } from 'shared/lib/utils/format';
import css from './price-counter.module.scss';

interface Props {
    value: number;
    price: number;
    min?: number;
    max?: number;
    className?: string;
    onChange?: (value: number) => void;
}

export const PriceCounter: React.FC<Props> = ({
    price,
    onChange,
    value,
    min, 
    max,
    className,
}) => {
    const [t] = useDefTranslation();

    return (
        <div className={clsx(css.root, className)}>
            <div className={css.left}>
                <p className={css.price}>€{numberWithCommas(price.toFixed(2))}</p>
                <p className={css.text}>
                    {t<Record<string, string>>('priceNumbers', true)[value]}
                </p>
            </div>
            <div className={css.right}>
                <Counter
                    className={css.counter}
                    value={value}
                    min={min}
                    max={max}
                    onChange={(value) => onChange?.(value)}
                    variant="gray"
                />
            </div>
        </div>
    );
};
