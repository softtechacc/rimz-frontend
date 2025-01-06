import React from 'react';
import { Sidebar } from '../01-sidebar';
import { CarModal } from '../car-modal';
import { CarSelector } from '../car-selector';
import { ColorPalette } from '../color-palette';
import { SelectedRim } from '../selected-rim';
import clsx from 'clsx';
import { useDefTranslation } from 'shared/lib/utils/translations';
import { MediaQuery } from 'shared/ui/media-query';
import Sprite from 'shared/ui/sprite';
import {
    useCustomizeActions,
    useCustomizeState,
} from 'widgets/customization-screens/lib/context';
import { getPanoramaColors } from 'widgets/customization-screens/lib/get-panorama-colors';
import { useCustomize } from 'widgets/customization-screens/lib/hooks/use-customize';
import { Panorama } from '../panorama';
import css from './layout.module.scss';

export const Layout: React.FC = () => {
    const [isFullScreen, setIsFullScreen] = React.useState(false);
    const state = useCustomizeState();
    const actions = useCustomizeActions();
    const {normalizedData,  isFetching} = useCustomize();
    const [t] = useDefTranslation();

    React.useEffect(() => {
        if (
            normalizedData.findIndex(
                (item) => state.selected?.id === item.id
            ) === -1
        ) {
            actions.setFieldState('selected', normalizedData[0] || null);
        }
    }, [normalizedData]);

    const colors = React.useMemo(() => {
        return getPanoramaColors(
            normalizedData,
            state.selected
        );
    }, [normalizedData, state.selected]);

    return (
        <section className={css.root}>
            <div className="container">
                <div
                    className={clsx(
                        css.wrapper,
                        isFullScreen && css.fullscreen
                    )}
                >
                    <main className={css.main}>
                        <MediaQuery size="max.lg" children={<CarSelector />} />
                        <ColorPalette
                            className={css.bodyPalette}
                            colors={colors.body}
                            icon="car-star"
                            isActive={(color) =>
                                state.selected?.car_color_hex === color.color
                            }
                            onChange={(color) => actions.setFieldState('selected', color.item)}
                            renderColor={(color) => color.color}
                        />
                        <ColorPalette
                            className={css.wheelPalette}
                            colors={colors.rims}
                            icon="wheel"
                            isActive={(color) => 
                                state.selected?.product_rim_color?.color_hex === color.color
                            }
                            onChange={(color) => actions.setFieldState('selected', color.item)}
                            renderColor={(color) => color.color}
                        />
                        
                        <Panorama loading={isFetching} />
                        <MediaQuery
                            size="min.xl"
                            children={
                                <button
                                    className={css.fullscreenBtn}
                                    onClick={() =>
                                        setIsFullScreen(!isFullScreen)
                                    }
                                >
                                    <Sprite.Default icon="viewport" />
                                    {t('fullscreen')}
                                </button>
                            }
                        />
                        <div className={css.selected}>
                            <MediaQuery
                                size="max.lg"
                                children={<SelectedRim />}
                            />
                            <MediaQuery
                                size="min.lg"
                                children={<CarSelector />}
                            />
                        </div>
                        {state.isSelectModal && <CarModal />}
                    </main>
                    <div className={css.sidebar}>
                        <div className={css.sidebar_inner}>
                            <Sidebar />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
