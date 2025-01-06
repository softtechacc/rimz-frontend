import React, { useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { Socials } from 'shared/components/socials';
import { ModalEnum } from 'shared/lib/enums';
import { INavComp } from 'shared/lib/types/components';
import { useDefTranslation } from 'shared/lib/utils/translations';
import { Theme } from 'shared/providers/theme';
import { MediaQuery } from 'shared/ui/media-query';
import { Modal, useModal } from 'shared/ui/modal';
import Sprite from 'shared/ui/sprite';
import { useAppearAnimation } from './lib';
import { MenuDiscover, MenuLocale } from './ui';
import css from './menu.module.scss';

export const Menu: React.FC = () => {
    const [t] = useDefTranslation();
    const { circleRef, contentRef, onEnter, onExit } = useAppearAnimation();
    const { closeModal } = useModal();

    return (
        <Modal
            name={ModalEnum.MENU}
            animation={css as any}
            timeout={1050}
            className={css.root}
            onEnter={onEnter}
            onExit={onExit}
        >
            <div className={css.circle}>
                <span className={css.circle_container} ref={circleRef} />
            </div>

            <div className={css.modal} ref={contentRef}>
                <div className={css.modal_inner}>
                    <div className="container">
                        {/* Header */}
                        <header className={css.header}>
                            <header className={css.header_logo}>
                                <img
                                    className={css.header_logo_dark}
                                    src="/img/icons/logo-black-gradient.svg"
                                    alt=""
                                />
                                <img
                                    className={css.header_logo_light}
                                    src="/img/icons/logo.svg"
                                    alt=""
                                />
                            </header>
                            <div className={css.header_locales}>
                                <MenuLocale />
                            </div>
                            <button
                                onClick={() => closeModal(ModalEnum.MENU)}
                                className={css.header_closeBtn}
                            >
                                <Sprite.Default icon="close-md" />
                            </button>
                        </header>
                        <div className={css.column}>
                            {/* Discover */}
                            <div className={css.discover}>
                                <MenuDiscover />
                            </div>
                            {/* Theme */}
                            <Theme className={css.theme} />
                        </div>
                        {/* Row */}
                        <div className={css.row}>
                            {/* Nav */}
                            <nav className={css.subnav}>
                                {t<INavComp[]>('menu.subnav', true).map(
                                    (item) => (
                                        <Link
                                            className={css.subnav_item}
                                            href={item.href}
                                            key={item.name + item.text}
                                            onClick={() => closeModal(ModalEnum.MENU)}
                                            prefetch={false}
                                        >
                                            <span
                                                className={
                                                    css.subnav_item_title
                                                }
                                            >
                                                {item.name}
                                                <Sprite.Default icon="arrow-right" />
                                            </span>
                                            <span
                                                className={css.subnav_item_text}
                                            >
                                                {item.text}
                                            </span>
                                        </Link>
                                    )
                                )}
                            </nav>
                            {/* Socials */}
                            <Socials className={css.socials} />
                        </div>
                        {/* Products */}
                        <MediaQuery
                            size="min.xl"
                            children={
                                <div className={css.products}>
                                    {Array.from({ length: 13 }).map((_, id) => (
                                        <div
                                            className={css.products_item}
                                            key={id}
                                        >
                                            <img
                                                src={`/img/temp/menu/v2/${id + 1}.jpg`}
                                                alt=""
                                            />
                                        </div>
                                    ))}
                                </div>
                            }
                        />
                    </div>
                </div>
            </div>
        </Modal>
    );
};
