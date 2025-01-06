import React from 'react';
import ProductItem from '../product-item';
import { useAvailableOptions } from 'entities/product';
import { RimzSelect } from 'shared/components/rimz-select';
import { getCoreConfig } from 'shared/lib/config';
import { useLocale } from 'shared/lib/hooks/use-locale';
import { ICustomization } from 'shared/lib/types/customization.types';
import { getServerPath } from 'shared/lib/utils/file-server-path';
import { numberWithCommas } from 'shared/lib/utils/format';
import { useDefTranslation } from 'shared/lib/utils/translations';
import {
    useCustomizeActions,
    useCustomizeState,
} from 'widgets/customization-screens/lib/context';
import { useCustomize } from 'widgets/customization-screens/lib/hooks/use-customize';
import { Purchase } from '../purchase';
import css from './sidebar.module.scss';

export const Sidebar: React.FC = () => {
    const state = useCustomizeState();
    const actions = useCustomizeActions();
    const { normalizedData, fetchNextPage, hasNextPage, isFetching } = useCustomize();
    const { type, diameters } = useAvailableOptions();
    const [t] = useDefTranslation();
    const { locale } = useLocale();

    const customization = React.useMemo(() => {
        const customization: ICustomization[] = [];

        for (const item of normalizedData) {
            if (
                customization.findIndex(
                    (c) => c.product_rim?.id === item.product_rim?.id
                ) === -1
            ) {
                customization.push(item);
            }
        }

        return customization;
    }, [normalizedData]);

    const handleScroll = (ev: React.UIEvent<HTMLDivElement, UIEvent>) => {
        if(hasNextPage && !isFetching) {
            const target = ev.target as HTMLDivElement;
            const progress =
                (target.offsetHeight + target.scrollTop) / target.scrollHeight;

            console.log(progress)
            
            if(progress > 0.95) {
                fetchNextPage();
            }
        }
    }

    return (
        <div className={css.root}>
            <div className={css.tabs}>
                <button className={css.tabs_item} disabled>
                    {t('rims')}
                </button>
            </div>

            <div className={css.select_root}>
                <RimzSelect
                    value={state.type}
                    onChange={(type) => actions.setFieldState('type', type)}
                    options={type}
                    placeholder={t('customization.selectType')}
                    classNames={{
                        value: css.select_value,
                        option: css.select_option,
                        optionActive: css.select_optionActive,
                        container: css.select_container,
                        dropdown: css.select_dropdown,
                    }}
                    renderKey="id"
                    renderName={('title_' + locale) as any}
                />
            </div>

            <div 
                className={css.list}
                onScroll={handleScroll}
            >
                {customization.map((item) => (
                    <ProductItem
                        name={item.product_rim?.model || ''}
                        img={getServerPath(
                            item.product_rim?.gallery[0]?.url || ''
                        )}
                        selected={
                            item.product_rim?.id ===
                            state.selected?.product_rim?.id
                        }
                        onSelect={() => actions.setFieldState('selected', item)}
                        tags={[
                            `${getCoreConfig().currency}${numberWithCommas(((diameters[0]?.price || 0) + (item.product_rim?.basePrice || 0) * 4).toFixed(2))} ${t('set')}`,
                        ]}
                        key={item.id}
                    />
                ))}
            </div>

            <Purchase />
        </div>
    );
};
