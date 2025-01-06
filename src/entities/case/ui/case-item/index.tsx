import React from 'react';
import Link from 'next/link';
import clsx from 'clsx';
import css from './case-item.module.scss';

interface Props {
    img: string;
    name: string;
    tags: string[];
    url: string;
}

export const CaseItem: React.FC<Props> = ({ tags, name, img, url }) => {
    return (
        <Link href={url} className={css.root} prefetch={false}>
            <span className={css.image}>
                <img src={img} alt={name} className="img-fill" />
            </span>

            <span className={css.info}>
                {tags.slice(0, 3).map((item) => (
                    <span className={css.info_item} key={item}>
                        {item}
                    </span>
                ))}
                <span className={clsx(css.info_item, css.info_item_name)}>
                    {name}
                </span>
                {tags.slice(3, 4).map((item) => (
                    <span className={css.info_item} key={item}>
                        {item}
                    </span>
                ))}
            </span>
        </Link>
    );
};
