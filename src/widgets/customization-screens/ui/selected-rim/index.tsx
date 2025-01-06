import React from 'react';
import { getServerPath } from 'shared/lib/utils/file-server-path';
import { useDefTranslation } from 'shared/lib/utils/translations';
import { useCustomizeState } from 'widgets/customization-screens/lib/context';
import css from './selected-rim.module.scss';

const NotSelected: React.FC<{ text: string }> = ({ text }) => {
    const [t] = useDefTranslation();

    return (
        <div className={css.root}>
            <div className={css.icon}>
                <img src="/img/icons/wheel-cap.svg" alt="" />
            </div>
            <div className={css.content}>
                <p className={css.nothing}>{t('customization.nothing')}</p>
                <p className={css.text}>{text}</p>
            </div>
        </div>
    );
};

interface SelectedProps {
    img: string;
    name: string;
    text: string;
}

const Selected: React.FC<SelectedProps> = ({ img, name, text }) => {
    return (
        <div className={css.rim}>
            <div className={css.rim_image}>
                <img className="img-fill" src={img} alt="" />
            </div>

            <div className={css.rim_column}>
                <p className={css.rim_name}>{name}</p>
                <p className={css.rim_text}>{text}</p>
            </div>
        </div>
    );
};

export const SelectedRim: React.FC = () => {
    const [t] = useDefTranslation();
    const state = useCustomizeState();

    if (!state.selected?.product_rim) {
        return null;
    }
    
    return (
        <Selected
            img={getServerPath(state.selected.product_rim?.gallery[0]?.url)}
            name={state.selected.product_rim.model || ""}
            text={t('customization.selectedRims')}
        />
    );
};
