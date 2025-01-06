import React from 'react';
import clsx from 'clsx';
import { useDefTranslation } from 'shared/lib/utils/translations';
import Sprite from 'shared/ui/sprite';
import css from './product-item.module.scss';

interface RimProps {
    img: string;
    name: string;
    selected: boolean;
    tags?: string[];
    onSelect?: () => void;
}

export const Rim: React.FC<RimProps> = ({
    img,
    selected,
    onSelect,
    tags = [],
}) => {
    const [t] = useDefTranslation();

    return (
        <div
            className={clsx(css.root, selected && css.rootSelected)}
            onClick={onSelect}
        >
            <div className={css.image}>
                <div className={css.image_container}>
                    <img className="img-fill" src={img} alt="" />
                    {selected && (
                        <p className={css.selected}>
                            {t('selected')}
                            <Sprite.Default icon="mark" />
                        </p>
                    )}
                    {tags.length > 0 && (
                        <ul className={css.tags}>
                            {tags.map((item) => (
                                <li className={css.tags_item} key={item}>
                                    {item}
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Rim;
