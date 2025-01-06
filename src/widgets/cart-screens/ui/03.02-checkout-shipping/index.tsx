import React from 'react';
import clsx from 'clsx';
import { StoresMapModal } from 'features/stores-map';
import { Button } from 'shared/components/button';
import { ModalEnum, Theme } from 'shared/lib/enums';
import { useStores } from 'shared/lib/hooks/general';
import { useDefTranslation } from 'shared/lib/utils/translations';
import { useThemeState } from 'shared/providers/theme';
import { useModal } from 'shared/ui/modal';
import {
    OrderMethodEnum,
    useOrderActions,
    useOrderState,
} from 'widgets/cart-screens/context';
import { Radio } from '../radio';
import css from './checkout-shipping.module.scss';

export const CheckoutShipping: React.FC = () => {
    const formState = useOrderState();
    const theme = useThemeState();
    const { setFieldValue } = useOrderActions();
    const { openModal } = useModal();
    const [c] = useDefTranslation();
    const stores = useStores();

    return (
        <div className={css.root}>
            <p className={css.suptitle}>{c('cartPage.shippingMethod')}</p>

            <h2 className={clsx(css.title, Theme.TEXT)}>
                {c('cartPage.shippingAddress')}
            </h2>

            <div className={css.fields}>
                <Radio
                    selected={
                        formState.orderMethod === OrderMethodEnum.PICKUP_STORE
                    }
                    onChange={() =>
                        setFieldValue(
                            'orderMethod',
                            OrderMethodEnum.PICKUP_STORE
                        )
                    }
                    classNameActive={css.radioActive}
                >
                    <p className={css.radio_text}>
                        {c('cartPage.pickupInStore')}
                        <span>{c('free')}</span>
                    </p>
                </Radio>
                {/* <Radio
                    selected={
                        formState.orderMethod ===
                        OrderMethodEnum.TRANSPORTATION_COMPANY
                    }
                    onChange={() =>
                        setFieldValue(
                            'orderMethod',
                            OrderMethodEnum.TRANSPORTATION_COMPANY
                        )
                    }
                    classNameActive={css.radioActive}
                >
                    <p className={css.radio_text}>
                        {c('cartPage.transportationCompany')}
                        <span>$150.00</span>
                    </p>
                </Radio> */}
                {/* <Radio
                    selected={
                        formState.orderMethod ===
                        OrderMethodEnum.COURIER_DELIVERY
                    }
                    onChange={() =>
                        setFieldValue(
                            'orderMethod',
                            OrderMethodEnum.COURIER_DELIVERY
                        )
                    }
                    classNameActive={css.radioActive}
                >
                    <p className={css.radio_text}>
                        {c('cartPage.courierDelivery')}
                        <span>$200.00</span>
                    </p>
                </Radio> */}
            </div>

            {OrderMethodEnum.PICKUP_STORE === formState.orderMethod && (
                <>
                    {formState.order_store && (
                        <ul className={css.store}>
                            <li className={clsx(css.store_item, Theme.TEXT)}>
                                <span>
                                    <img
                                        src={
                                            theme === 'light'
                                                ? '/img/icons/logo-black-gradient.svg'
                                                : '/img/icons/logo.svg'
                                        }
                                        alt=""
                                    />
                                </span>
                                {formState.order_store.name}
                            </li>
                            <li className={clsx(css.store_item, Theme.TEXT)}>
                                <span>
                                    <img
                                        src={
                                            theme === 'light'
                                                ? '/img/icons/calendar.svg'
                                                : '/img/icons/calendar-white.svg'
                                        }
                                        alt=""
                                    />
                                </span>
                                May 10 from 09:00 to 20:00
                            </li>
                        </ul>
                    )}
                    {/* <Button
                        className={css.changeStoreBtn}
                        onClick={() => openModal(ModalEnum.MAP)}
                        text={c('cartPage.changeStoreBtn')}
                        variant="black"
                    /> */}
                </>
            )}

            <StoresMapModal
                value={formState.order_store}
                stores={stores}
                onChange={(value) => setFieldValue('order_store', value)}
            />
        </div>
    );
};
