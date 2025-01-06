import React from 'react';
import { BrandsMarquee } from 'shared/components/@parts/brands-marquee';
import { useDefTranslation } from 'shared/lib/utils/translations';
import css from './trusted-light.module.scss';

export const TrustedLight: React.FC = () => {
    const [t] = useDefTranslation();

    return (
        <section className={css.root} id="trusted">
            {/* <h3 className={css.title}>{t('homePage.trusted.title')}</h3> */}
            <BrandsMarquee className={css.marquee} />
        </section>
    );
};
