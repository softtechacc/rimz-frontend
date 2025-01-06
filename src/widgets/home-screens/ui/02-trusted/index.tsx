import React from 'react';
import { BrandsMarquee } from 'shared/components/@parts/brands-marquee';
import { useDefTranslation } from 'shared/lib/utils/translations';
import css from './trusted.module.scss';

export const Trusted: React.FC = () => {
    const [t] = useDefTranslation();

    return (
        <section className={css.root} id="trusted">
            {/* <h3 className={css.title}>{t('homePage.trusted.title')}</h3> */}
            <BrandsMarquee className={css.marquee} theme="light" />
        </section>
    );
};
