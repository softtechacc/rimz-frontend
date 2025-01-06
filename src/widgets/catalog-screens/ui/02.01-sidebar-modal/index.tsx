import React from 'react';
import { Sidebar } from '../02-sidebar';
import { ModalEnum } from 'shared/lib/enums';
import { useDefTranslation } from 'shared/lib/utils/translations';
import { Modal, useModal } from 'shared/ui/modal';
import Sprite from 'shared/ui/sprite';
import css from './sidebar-modal.module.scss';

export const SidebarModal: React.FC = () => {
    const { closeModal } = useModal();
    const [t] = useDefTranslation();

    return (
        <Modal
            name={ModalEnum.SIDEBAR_FILTER}
            children={
                <div className={css.modal}>
                    <div className={css.header}>
                        <p className={css.header_title}>
                            {t('filters.filter')}
                        </p>
                        <button
                            className={css.header_close}
                            onClick={() => closeModal(ModalEnum.SIDEBAR_FILTER)}
                        >
                            <Sprite.Default icon="close-mini" />
                        </button>
                    </div>

                    <div className={css.content}>
                        <Sidebar />
                    </div>
                </div>
            }
        />
    );
};
