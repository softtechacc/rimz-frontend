import React, { useState } from 'react';
import clsx from 'clsx';
import { RimzSelect } from 'shared/components/rimz-select';
import { useClickOutside } from 'shared/lib/hooks/use-click-outside';
import { useDefTranslation } from 'shared/lib/utils/translations';
import css from './filter-diameter.module.scss';
import arrowSvg from 'shared/ui/select/assets/arrow-down.svg';

interface Props {
    value: number | null;
    onChange: (value: number | null) => void;
    diameters?: number[];
    absoluteDropdown?: boolean;
    isStatic?: boolean;
    classNames?: {
        container?: string;
        dropdown?: string;
    };
}

export const FilterDiameter: React.FC<Props> = ({
    classNames,
    onChange,
    value,
    absoluteDropdown,
    isStatic,
    diameters = [16, 17, 18, 19, 20],
}) => {
    const [active, setActive] = useState(false);
    const ref = useClickOutside(() => setActive(false));
    const [t] = useDefTranslation();

    const toggleActive = (ev: React.MouseEvent<HTMLDivElement>) => {
        const target = ev.target as HTMLElement;
        if (!target.closest('[data-pr-active]')) {
            setActive(!active);
        }
    };

    const List = ({
        numbers,
        canRemove,
    }: {
        numbers: number[];
        canRemove?: boolean;
    }) => (
        <ul
            className={clsx(
                css.list,
                canRemove && css.removing,
            )}
        >
            {numbers.map((item) => (
                    <li
                        className={clsx(css.list_item, item === value && css.active)}
                        onClick={() =>
                            onChange(item === value ? null : item)
                        }
                        key={item}
                        data-pr-active
                    >
                        <span>R{item}</span>
                        {item === value && (
                            <strong>
                                <img
                                    src="/img/icons/mark-circle-wb.svg"
                                    alt=""
                                />
                                <img
                                    src="/img/icons/tick-circle-wb.svg"
                                    alt=""
                                />
                            </strong>
                        )}
                    </li>
                ))}
        </ul>
    );

    return (
        <div
            className={clsx(
                css.ms,
                active && css.active,
                value !== null && css.filled,
                isStatic && css.static
            )}
            ref={ref}
        >
            <div
                className={clsx(css.ms_button, classNames?.container)}
                onClick={toggleActive}
            >
                <div className={css.ms_left}>
                    <p className={css.ms_placeholder}>
                        {t('filters.diameter')}
                    </p>
                    {value !== null && <List numbers={[value]} canRemove />}
                </div>
                <div className={css.ms_icon}>
                    <img src={arrowSvg.src} alt="" />
                </div>
            </div>
            {active && (
                <div
                    className={clsx(
                        css.ms_dropdown,
                        absoluteDropdown && css.absolute,
                        classNames?.dropdown
                    )}
                >
                    <div className={css.ms_dropdown_item}>
                        <p className={css.dropdown_title}>{t('optional')}</p>
                        <List numbers={diameters} />
                    </div>
                </div>
            )}
        </div>
    );
};
