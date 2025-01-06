import React from 'react';
import { useRouter } from 'next/router';
import Cookies from 'js-cookie';
import { Button } from 'shared/components/button';
import { Counter } from 'shared/components/counter';
import { ModalEnum } from 'shared/lib/enums';
import { useLocale } from 'shared/lib/hooks/use-locale';
import { getServerPath } from 'shared/lib/utils/file-server-path';
import { numberWithCommas } from 'shared/lib/utils/format';
import { useDefTranslation } from 'shared/lib/utils/translations';
import { cartService } from 'shared/services';
import { useModal } from 'shared/ui/modal';
import { PaymentMethodEnum, useOrderActions, useOrderState } from 'widgets/cart-screens';
import { useCartState } from 'widgets/cart/lib';
import { Summary } from '../summary';
import { OrderModal } from '../order-modal';
import css from './checkout-sidebar.module.scss';

export const CheckoutSidebar: React.FC = () => {
    const [t] = useDefTranslation();
    const formState = useOrderState();
    const { validate } = useOrderActions();
    const { openModal } = useModal();
    const { orders } = useCartState();
    const { locale } = useLocale();

    const handleSubmit = async () => {
        const data: Record<string, any> = {
            name: formState.contact_firstname,
            email: formState.contact_email,
            comment: formState.comment,
            phoneNumber:
                formState.contact_phoneNumber.code +
                '' +
                formState.contact_phoneNumber.number,
        };

        if(formState.paymentMethod === PaymentMethodEnum.LEGAL_ENTITY) {
            data.companyInfo = {
                companyName: formState.companyName,
                companyEmail: formState.companyEmail,
                companyNumber: formState.companyNumber,
                companyPhone: formState.companyPhone.code + '' + formState.companyPhone.number,
                companyAddress: formState.companyAddress
            }
        }

        // if (formState.order_store) {
        //     data.store = {
        //         connect: [
        //             { id: formState.order_store.id, position: { end: true } },
        //         ],
        //     };
        // }

        // if (
        //     formState.card_number &&
        //     formState.card_date &&
        //     formState.card_holder_name &&
        //     formState.card_cvc
        // ) {
        //     data.pay_card = {
        //         card_number: formState.card_number,
        //         holder_name: formState.card_holder_name,
        //         card_date: formState.card_date,
        //         card_cvc: formState.card_cvc,
        //     };
        // }

        try {
            const errors = validate();
            if(Object.keys(errors).length === 0) {
                await cartService.placeAnOrder(data);
                Cookies.remove('cart-token');
                openModal(ModalEnum.COMPLETE_ORDER);
            } else {
                setTimeout(() => {
                    const error = document.querySelector("[data-class='error']");
                    if(error) error.scrollIntoView({ behavior: 'smooth', block: 'end' });
                }, 300);
            }
        } catch (error) {}
    };

    return (
        <div className={css.root}>
            <ul className={css.cart}>
                {orders.map((order) => (
                    <li className={css.cart_item} key={order.id}>
                        <img
                            className={css.cart_image}
                            src={getServerPath(
                                order.product[0].entity.gallery[0]?.url
                            )}
                            alt=""
                        />
                        <div className={css.cart_content}>
                            <p className={css.cart_price}>
                                €
                                {numberWithCommas(
                                    order.product[0].product_type === 'rim'
                                        ? order.product[0].diameter.price
                                        : order.product[0].entity.basePrice
                                )}
                            </p>
                            <p className={css.cart_name}>
                                {order.product[0].product_type === 'rim'
                                    ? order.product[0].entity.model
                                    : order.product[0].entity.title[locale]}
                            </p>
                            <Counter
                                className={css.cart_counter}
                                value={order.product[0].count}
                                onChange={() => {}}
                                min={order.product[0].count}
                                max={order.product[0].count}
                            />
                        </div>
                    </li>
                ))}
            </ul>

            <div className={css.summary}>
                <Summary />
            </div>

            <Button
                onClick={handleSubmit}
                className={css.placeOrderBtn}
                text={t('cartPage.placeAnOrder')}
                variant="black"
                icon="arrow-right"
            />

            <p
                className={css.text}
                dangerouslySetInnerHTML={{
                    __html: t('cartPage.terms'),
                }}
            />

            <OrderModal />
        </div>
    );
};
