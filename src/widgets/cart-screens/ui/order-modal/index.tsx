import React from 'react';
import { Button } from 'shared/components/button';
import { ModalEnum } from 'shared/lib/enums';
import { useLocale } from 'shared/lib/hooks/use-locale';
import { useDefTranslation } from 'shared/lib/utils/translations';
import { Modal } from 'shared/ui/modal';
import Sprite from 'shared/ui/sprite';
import css from './order-modal.module.scss';
import { useRouter } from 'next/router';

export const OrderModal: React.FC = () => {
    const { getLocaleLink } = useLocale();
    const [t] = useDefTranslation();
    const router = useRouter();
    
    return (
        <Modal 
            name={ModalEnum.COMPLETE_ORDER} 
            className={css.root}
            onClose={() => router.push("/")}
        >
            <div className={css.modal}>
                <div className={css.modal_inner}>
                    <div className={css.modal_tick}>
                        <Sprite.Default icon="tick" />
                    </div>
                    <p className={css.modal_awesome}>Awesome</p>
                    <p className={css.modal_sent}>{t('cartPage.orderSent')}</p>
                    <Button
                        className={css.modal_link}
                        component="a"
                        href={getLocaleLink('/')}
                        text={t('notFoundPage.goToMain')}
                        icon="arrow-right"
                        variant="black"
                    />
                </div>
            </div>
        </Modal>
    );
};
