import React, { useEffect, useRef } from 'react';
import { CheckoutInformation } from '../03.01-checkout-information';
import { CheckoutShipping } from '../03.02-checkout-shipping';
import { CheckoutPayment } from '../03.03-checkout-payment';
import { CheckoutSidebar } from '../03.04-checkout-sidebar';
import { useDefTranslation } from 'shared/lib/utils/translations';
import css from './checkout.module.scss';
import { CheckoutModel } from '../03.05-checkout-model';
import { useModal } from 'shared/ui/modal';
import { ModalEnum } from 'shared/lib/enums';

export const Checkout: React.FC = () => {
    const [t] = useDefTranslation();
    const paragraphRef = useRef<HTMLParagraphElement>(null);
    const { openModal } = useModal();

    const handleOpenForm = (ev: MouseEvent) => {
        ev.preventDefault();
        openModal(ModalEnum.CONTACT_US_FORM)
    };

    useEffect(() => {
        if(paragraphRef.current) {
            const anchor = paragraphRef.current.querySelector('a') as HTMLAnchorElement;
            if(anchor) {
                anchor.addEventListener("click", handleOpenForm);
                return () => anchor.removeEventListener("click", handleOpenForm);
            }
        }
    }, [])

    return (
        <div className={css.root}>
            <div className="container">
                <div className={css.wrapper}>
                    <div className={css.wrapper_left}>
                        <CheckoutInformation />
                        <CheckoutModel />
                        <CheckoutShipping />
                        <CheckoutPayment />
                        <p
                            className={css.help}
                            ref={paragraphRef}
                            dangerouslySetInnerHTML={{
                                __html: t('cartPage.needHelp'),
                            }}
                        />
                    </div>
                    <div className={css.wrapper_right}>
                        <CheckoutSidebar />
                    </div>
                </div>
            </div>
        </div>
    );
};
