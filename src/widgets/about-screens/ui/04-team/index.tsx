import React from 'react';
import clsx from 'clsx';
import { getCoreConfig } from 'shared/lib/config';
import { Theme } from 'shared/lib/enums';
import { useDefTranslation } from 'shared/lib/utils/translations';
import css from './team.module.scss';

interface Person {
    name: string;
    position: string;
    img: string;
}

export const Team: React.FC = () => {
    const [t] = useDefTranslation();

    return (
        <section className={css.root} id="team">
            <div className="container">
                <div className={css.wrapper}>
                    <div className={css.wrapper_right}>
                        <p className={css.suptitle}>
                            <span>{getCoreConfig().siteName}</span>
                            <span>{t('aboutPage.team.suptitle')}</span>
                        </p>

                        <h3 className={clsx(css.title, Theme.TEXT_GRADIENT)}>
                            {t('aboutPage.team.title')}
                        </h3>

                        <ul className={css.list}>
                            {t<Person[]>('aboutPage.team.data', true).map(
                                (person) => (
                                    <li
                                        className={css.list_item}
                                        key={person.name}
                                    >
                                        <img
                                            className={css.person_img}
                                            src={person.img}
                                            alt=""
                                        />
                                        <div className={css.person_content}>
                                            <p className={css.person_position}>
                                                {person.position}
                                            </p>
                                            <p
                                                className={clsx(
                                                    css.person_name,
                                                    Theme.TEXT
                                                )}
                                            >
                                                {person.name}
                                            </p>
                                        </div>
                                    </li>
                                )
                            )}
                        </ul>
                    </div>

                    <p className={clsx(css.wrapper_text, Theme.TEXT)}>
                        {t('aboutPage.team.text')}
                    </p>
                </div>

                <p className={clsx(css.text, Theme.TEXT)}>
                    {t('aboutPage.team.bottom_text')}
                </p>
            </div>
        </section>
    );
};
