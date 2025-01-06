import React, { useEffect, useState } from 'react';
import clsx from 'clsx';
import { Map } from 'shared/components/map';
import { Socials } from 'shared/components/socials';
import { Theme } from 'shared/lib/enums';
import { useStores } from 'shared/lib/hooks/general';
import { useDefTranslation } from 'shared/lib/utils/translations';
import css from './contact.module.scss';

export const Contact: React.FC = () => {
    const [t] = useDefTranslation();
    const stores = useStores();

    return (
        <section className={css.root} id="contacts">
            <div className="container">
                <div className={css.wrapper}>
                    <div className={css.contact}>
                        {/* <p className={clsx(css.text, Theme.TEXT)}>
                            {t('aboutPage.contact.title')}
                        </p> */}

                        <ul className={css.info}>
                            {stores.map((store) => (
                                <li className={css.info_item} key={store.id}>
                                    <p className={css.info_title}>
                                        {t('aboutPage.contact.ourOffice')}
                                    </p>
                                    <p
                                        className={clsx(
                                            css.info_place,
                                            Theme.TEXT
                                        )}
                                    >
                                        {store.name}
                                        <br />
                                        {store.phoneNumber}
                                    </p>
                                </li>
                            ))}
                        </ul>

                        <Socials className={css.socials} />
                    </div>

                    <div className={css.map}>
                        <Map stores={stores} />
                    </div>
                </div>
            </div>
        </section>
    );
};
