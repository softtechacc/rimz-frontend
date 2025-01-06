import React from 'react';
import { CirclesWithAnimation } from 'shared/components/@parts/circles-with-animation';
import { useDefTranslation } from 'shared/lib/utils/translations';
import { MediaQuery } from 'shared/ui/media-query';
import css from './circles.module.scss';

export const Circles: React.FC = () => {
    const [t] = useDefTranslation();
    return (
        <section className={css.root} id="circles">
            <MediaQuery
                size="max.md"
                children={
                    <div className="container">
                        <div className={css.head}>
                            <img
                                className={css.head_icon}
                                src="/img/icons/ur-1.svg"
                                loading="lazy"
                                alt=""
                            />
                            <h3 className={css.head_title}>
                                {t('homePage.circles.title')}
                            </h3>
                        </div>
                    </div>
                }
            />
            <CirclesWithAnimation />
        </section>
    );
};
