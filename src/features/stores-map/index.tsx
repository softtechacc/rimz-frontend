import React, { useState } from 'react';
import clsx from 'clsx';
import { Button } from 'shared/components/button';
import { Map } from 'shared/components/map';
import { ModalEnum, Theme } from 'shared/lib/enums';
import { IStore } from 'shared/lib/types/general.type';
import { useDefTranslation } from 'shared/lib/utils/translations';
import { MediaQuery } from 'shared/ui/media-query';
import { Modal, useModal } from 'shared/ui/modal';
import Sprite from 'shared/ui/sprite';
import css from './stores-map.module.scss';

interface Props {
    value: IStore | null;
    stores: IStore[];
    onChange: (value: IStore | null) => void;
}

export const StoresMap: React.FC<Props> = ({ onChange, value, stores }) => {
    const [t] = useDefTranslation();
    const { closeModal } = useModal();
    const [activeMap, setActiveMap] = useState(false);

    return (
        <div className={css.root}>
            <header className={css.header}>
                <p className={css.header_title}>
                    Lorem ipsum dolor sit amet, consectetur
                </p>
                <button
                    className={css.header_btn}
                    onClick={() => closeModal(ModalEnum.MAP)}
                >
                    <Sprite.Default icon="close-mini" />
                </button>
            </header>

            <div className={css.wrapper}>
                <div className={css.wrapper_left}>
                    <ul className={css.stores}>
                        {stores.map((store) => (
                            <li
                                className={clsx(
                                    css.stores_item,
                                    value?.id === store.id &&
                                        css.active
                                )}
                                onClick={() =>
                                    window.innerWidth > 991 && onChange(store)
                                }
                                key={store.id}
                            >
                                <p className={css.stores_office}>
                                    {t('map.ourOffice')}
                                </p>
                                <p
                                    className={clsx(
                                        css.stores_address,
                                        Theme.TEXT
                                    )}
                                >
                                    <span>{store.name}</span>
                                    <span>{store.phoneNumber}</span>
                                </p>
                                <p className={css.stores_date}>
                                    <strong>May 10</strong> from 09:00 to 20:00
                                </p>
                                <MediaQuery
                                    size="max.lg"
                                    children={
                                        <>
                                            <Button
                                                className={css.stores_selectBtn}
                                                onClick={() => onChange(store)}
                                                text={
                                                    store.id ===
                                                    value?.id
                                                        ? t('map.selected')
                                                        : t('buttons.select')
                                                }
                                            />
                                            <button
                                                className={
                                                    css.stores_locationBtn
                                                }
                                                onClick={() =>
                                                    setActiveMap(true)
                                                }
                                            >
                                                {t('map.viewOnMap')}
                                                <Sprite.Default icon="location" />
                                            </button>
                                        </>
                                    }
                                />
                            </li>
                        ))}
                    </ul>
                </div>
                <MediaQuery
                    size="min.lg"
                    reserve={
                        <div
                            className={clsx(
                                css.office,
                                activeMap && css.active
                            )}
                        >
                            <div className={css.office_modal}>
                                <div className={css.office_header}>
                                    <div className={css.office_left}>
                                        <p className={css.office_status}>
                                            {t('map.openOffice')}
                                        </p>
                                        <p
                                            className={clsx(
                                                css.office_date,
                                                Theme.TEXT
                                            )}
                                        >
                                            From 9:00 am to 8:00 pm
                                        </p>
                                    </div>
                                    <button
                                        className={css.header_btn}
                                        onClick={() => setActiveMap(false)}
                                    >
                                        <Sprite.Default icon="close-mini" />
                                    </button>
                                </div>

                                <div className={css.office_map}>
                                    <Map id="contact-map-office" stores={stores} />
                                    {/* <img src="/img/temp/map@mob.jpg" alt="" /> */}
                                </div>
                            </div>
                        </div>
                    }
                    children={
                        <div className={css.wrapper_right}>
                            <Map id="contact-map" stores={stores} />
                        </div>
                    }
                />
            </div>
        </div>
    );
};

export const StoresMapModal: React.FC<Props> = (props) => {
    return (
        <Modal
            className={css.modal}
            name={ModalEnum.MAP}
            children={<StoresMap {...props} />}
        />
    );
};
