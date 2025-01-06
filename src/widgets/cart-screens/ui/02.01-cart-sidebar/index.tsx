import React from "react";
import { Summary } from "../summary";
import { Button } from "shared/components/button";
import { useDefTranslation } from "shared/lib/utils/translations";
import css from "./cart-sidebar.module.scss";
import { useLocale } from "shared/lib/hooks/use-locale";

export const CartSidebar: React.FC = () => {
    const [t] = useDefTranslation();
    const { getLocaleLink } = useLocale();
    
    return (
        <div className={css.root}>
            <Summary />
            <Button 
                text={t('cartPage.continueOrdering')}
                className={css.continueBtn}
                component="a"
                href={getLocaleLink("/cart/checkout")}
                icon="arrow-right"
                variant="black"
            />
            <p className={css.checkout}>
                {t('cartPage.checkoutPayment')}
            </p>
        </div>
    );
};