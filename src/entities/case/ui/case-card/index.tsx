import React from 'react';
import clsx from 'clsx';
import { useDefTranslation } from 'shared/lib/utils/translations';
import css from './case-card.module.scss';
import Sprite from 'shared/ui/sprite';
import Link from 'next/link';

interface Props {
    image: string;
    className?: string;
    name: string;
    url: string;
}

export const CaseCard: React.FC<Props> = ({ image, className, name, url }) => {
    const [t] = useDefTranslation();

    return (
        <div className={clsx(css.root, className)}>
            <img 
                className={css.image} 
                src={image} 
                loading="lazy"
                alt="" 
            />
            <Link 
                className={css.content}
                href={url}
                prefetch={false}
            >
                <img 
                    className={css.content_image}
                    src="/img/icons/logo.svg" 
                    loading="lazy"
                    alt="" 
                />

                <span className={css.content_info}>
                    <span className={css.content_info_wheels}>
                        WHEELS tunning rimz design
                    </span>
                    <span className={css.content_info_name}>
                        {name}
                    </span>
                </span>
                
                <span className={css.content_viewProject}>
                    {t('case.viewProject')}
                    <Sprite.Default icon="arrow-right" />
                </span>
            </Link>
        </div>
    );
};
