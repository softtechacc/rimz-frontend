import React from 'react';
import { getServerPath } from 'shared/lib/utils/file-server-path';
import { useDefTranslation } from 'shared/lib/utils/translations';
import { MediaQuery } from 'shared/ui/media-query';
import Sprite from 'shared/ui/sprite';
import {
    useCustomizeActions,
    useCustomizeState,
} from 'widgets/customization-screens/lib/context';
import css from './car-selector.module.scss';

export const CarSelector: React.FC = () => {
    const state = useCustomizeState();
    const actions = useCustomizeActions();
    const [t] = useDefTranslation();

    return (
        <div
            className={css.root}
            onClick={() =>
                window.innerWidth >= 991 &&
                actions.setFieldState('isSelectModal', true)
            }
        >
            {state.car && (
                <div className={css.info}>
                    <div className={css.image}>
                        <img
                            src={getServerPath(
                                state.car.car_model.preview?.url || ''
                            )}
                            alt=""
                        />
                    </div>
                    <div className={css.column}>
                        <p className={css.brand}>{state.car.car_brand.name}</p>
                        <p className={css.text}>
                            {state.car.car_model.name}
                            {/* &bull;{' '} */}
                            {/* {data.car.car_model.year} */}
                        </p>
                    </div>
                </div>
            )}
            <MediaQuery
                size="max.lg"
                children={
                    <>
                        {state.isSelectModal ? (
                            <button
                                className={css.changeButton}
                                onClick={() =>
                                    actions.setFieldState(
                                        'isSelectModal',
                                        false
                                    )
                                }
                            >
                                {t('buttons.close')}
                                <Sprite.Default icon="close-md" />
                            </button>
                        ) : (
                            <button
                                className={css.changeButton}
                                onClick={() =>
                                    actions.setFieldState('isSelectModal', true)
                                }
                            >
                                <Sprite.Default icon="arrange" />
                                {t('buttons.change')}
                            </button>
                        )}
                    </>
                }
            />
        </div>
    );
};
