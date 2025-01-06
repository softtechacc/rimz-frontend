import React from 'react';
import { useRouter } from 'next/router';
import { useInput } from 'shared/lib/hooks/use-input';
import { useDefTranslation } from 'shared/lib/utils/translations';
import Sprite from 'shared/ui/sprite';
import { inputToSearch, searchToInput } from 'widgets/search-screens';
import css from './header-search.module.scss';
import { useLocale } from 'shared/lib/hooks/use-locale';

interface Props {
    onCancel?: () => void;
}

export const HeaderSearch: React.FC<Props> = ({ onCancel }) => {
    const [t] = useDefTranslation();
    const router = useRouter();
    const { value, handleValue } = useInput({
        defaultValue: searchToInput(router.query.search?.toString() || ''),
    });
    const { getLocaleLink } = useLocale();

    const handleSubmit = (ev: React.FormEvent<HTMLFormElement>) => {
        ev.preventDefault();
        if (value.trim().length > 1) {
            window.location.href =
                getLocaleLink('/search/' + inputToSearch(value) + window.location.search);
        }
    };

    return (
        <form className={css.form} onSubmit={handleSubmit}>
            <Sprite.Default className={css.form_search} icon="search" />
            <input
                className={css.form_input}
                value={value}
                onChange={(ev) => handleValue(ev.target.value)}
                placeholder={t('header.searchRims')}
                type="text"
            />
            <div className={css.form_clear}>
                <button 
                    className={css.searchBtn}
                    disabled={value.trim().length < 2}
                    type="submit"
                >
                    {t('search')}
                </button>
                
                {/* {onCancel && (
                    <button
                        className={css.form_btn}
                        onClick={onCancel}
                        type="button"
                    >
                        <Sprite.Default icon="close-mini" />
                    </button>
                )} */}
            </div>
        </form>
    );
};
