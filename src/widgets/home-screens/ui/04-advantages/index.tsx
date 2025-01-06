import React from 'react';
import { Button } from 'shared/components/button';
import { useDefTranslation } from 'shared/lib/utils/translations';
import css from './advantages.module.scss';
import { useLocale } from 'shared/lib/hooks/use-locale';

interface IAdvantage {
    suptitle: string;
    text: string;
    name: string;
}

export const Advantages: React.FC = () => {
    const [c] = useDefTranslation();
    const { getLocaleLink } = useLocale();

    return (
        <section className={css.root} id="advantages">
            <div className="container">
                <div className={css.wrapper}>

                    <div className={css.head}>
                        {/* <h3 className={css.title}>
                            {c('homePage.advantages.title')}
                        </h3> */}
                    <p className={css.suptitle}>
                        {/* <span>002</span> */}
                        <span>{c('homePage.advantages.suptitle')}</span>
                    </p>

                        <Button
                            className={css.catalogBtn}
                            text={c('catalog')}
                            component="a"
                            href={getLocaleLink("/catalog")}
                            icon="arrow-right"
                        />
                    </div>

                    <ul className={css.list}>
                        {c<IAdvantage[]>('homePage.advantages.data', true).map((item) => (
                            <li className={css.list_item} key={item.name}>
                                {/* <p className={css.list_suptitle}>
                                    {item.suptitle}
                                </p> */}

                                <p className={css.list_text}>{item.text}</p>

                                <div className={css.list_bottom}>
                                    <p className={css.list_name}>{item.name}</p>

                                    <div className={css.list_arrow}>
                                        <img
                                            src="/img/icons/arrow-autofit.svg"
                                            loading="lazy"
                                            alt=""
                                        />
                                    </div>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
};
