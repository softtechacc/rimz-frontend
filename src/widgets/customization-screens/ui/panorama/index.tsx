import React, { useMemo } from 'react';
import { getServerPath } from 'shared/lib/utils/file-server-path';
import { useThemeState } from 'shared/providers/theme';
import { View360 } from 'shared/ui/view-360';
import { useCustomizeState } from 'widgets/customization-screens/lib/context';
import css from './panorama.module.scss';

interface Props {
    loading?: boolean;
}

export const Panorama: React.FC<Props> = ({ loading }) => {
    const state = useCustomizeState();
    const theme = useThemeState();

    const images = useMemo(() => {
        if (!state.selected) return [];
        return (state.selected.images || []).map((image) =>
            getServerPath(image.url)
        );
    }, [state.selected]);

    if (images.length === 0) {
        return (
            <div className={css.root}>
                <div className={css.wheel}>
                    <img src={`/img/icons/wheel-${theme}.png`} alt="" />
                    <p>No images found</p>
                </div>
            </div>
        );
    }

    return (
        <div className={css.root}>
            {state.selected && !loading ? (
                <View360 className={css.view} images={images} label />
            ) : (
                <div className={css.wheel}>
                    <img src={`/img/icons/wheel-${theme}.png`} alt="" />
                    <p>Loading...</p>
                </div>
            )}
        </div>
    );
};
