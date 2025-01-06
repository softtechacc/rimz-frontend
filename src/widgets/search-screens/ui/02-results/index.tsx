import React from 'react';
import { useRouter } from 'next/router';
import clsx from 'clsx';
import { getProductURL, useAvailableOptions } from 'entities/product';
import { Button } from 'shared/components/button';
import { Theme } from 'shared/lib/enums';
import { useLocale } from 'shared/lib/hooks/use-locale';
import { getServerPath } from 'shared/lib/utils/file-server-path';
import { numberWithCommas } from 'shared/lib/utils/format';
import { useDefTranslation } from 'shared/lib/utils/translations';
import { MediaQuery } from 'shared/ui/media-query';
import { searchToInput, useSearchProducts } from 'widgets/search-screens/lib';
import css from './results.module.scss';

export const Results: React.FC = () => {
    const [c] = useDefTranslation();
    const router = useRouter();
    const data = useSearchProducts();
    const { diameters } = useAvailableOptions();
    const { locale, getLocaleLink } = useLocale();

    return (
        <section className={css.root} id="results">
            <div className="container">
                <h1 className={clsx(css.title, Theme.TEXT)}>
                    {data.length} {c('searchPage.resultsFor')}{' '}
                    <u>
                        {searchToInput(router.query.search?.toString() || '')}
                    </u>
                </h1>

                <ul className={css.list}>
                    {data.map((item) => (
                        <li 
                            className={css.list_item} 
                            onClick={() => window.innerWidth > 769 && router.push(getProductURL(item))}
                            key={item.id}
                        >

                            <div className={css.list_head}>
                                <h3 className={clsx(css.list_title, Theme.TEXT)}>
                                    {item.model}
                                </h3>
                                {/* <ul className={css.list_params}> */}
                                    {/* <li className={css.list_params_item}>
                                        {item.model}
                                    </li> */}
                                    {/* <li className={css.list_params_item}>{item.type}</li> */}
                                {/* </ul> */}

                                <MediaQuery
                                    size="min.md"
                                    children={
                                        <div className={css.list_price}>
                                            <p className={css.list_price_text}>
                                                {c('from')}
                                            </p>
                                            <p
                                                className={clsx(
                                                    css.list_price_value,
                                                    Theme.TEXT
                                                )}
                                            >
                                                $
                                                {numberWithCommas(
                                                    (
                                                        (diameters[0].price ||
                                                            0) + item.basePrice
                                                    ).toFixed(2)
                                                )}
                                            </p>
                                        </div>
                                    }
                                />
                            </div>

                            <ul className={css.list_images}>
                                {item.gallery.map((image) => (
                                    <li
                                        className={css.list_images_item}
                                        key={image.url}
                                    >
                                        <img
                                            src={getServerPath(image.url)}
                                            className="img-fill"
                                            alt=""
                                        />
                                    </li>
                                ))}
                            </ul>

                            <MediaQuery
                                size="max.md"
                                children={
                                    <div className={css.list_footer}>
                                        <div className={css.list_price}>
                                            <p className={css.list_price_text}>
                                                {c('from')}
                                            </p>
                                            <p
                                                className={clsx(
                                                    css.list_price_value,
                                                    Theme.TEXT
                                                )}
                                            >
                                                $
                                                {numberWithCommas(
                                                    (
                                                        (diameters[0].price ||
                                                            0) + item.basePrice
                                                    ).toFixed(2)
                                                )}
                                            </p>
                                        </div>
                                        <Button
                                            className={css.list_learnBtn}
                                            text={c('buttons.learnMore')}
                                            href={getLocaleLink(
                                                getProductURL(item)
                                            )}
                                            component="a"
                                            icon="arrow-right"
                                            variant="black-outlined"
                                        />
                                    </div>
                                }
                            />
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
};
