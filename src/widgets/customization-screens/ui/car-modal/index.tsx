import React, { useEffect, useState } from 'react';
import { CarSelector } from '../car-selector';
import clsx from 'clsx';
import {
    ICarBrand,
    ICarGeneration,
    ICarModel,
} from 'shared/lib/types/car.types';
import { getServerPath } from 'shared/lib/utils/file-server-path';
import { useDefTranslation } from 'shared/lib/utils/translations';
import { useThemeState } from 'shared/providers/theme';
import { carService } from 'shared/services/car.service';
import { MediaQuery } from 'shared/ui/media-query';
import Sprite from 'shared/ui/sprite';
import {
    useCustomizeActions,
    useCustomizeState,
} from 'widgets/customization-screens/lib/context';
import css from './car-modal.module.scss';

const isNull = (data: unknown) => data === null;

const years = Array.from({ length: 42 })
    .map((_, id) => 1983 + id)
    .reverse();

const getDefaultState = (): ICarState => ({
    car_brand: null,
    car_generation: null,
    car_model: null,
    year: null,
});

interface ICarState {
    car_brand: ICarBrand | null;
    car_model: ICarModel | null;
    car_generation: ICarGeneration | null;
    year: number | null;
}

interface IBtnProps {
    title: string;
    value: string | number;
    onClick: () => void;
    active?: boolean;
    disabled?: boolean;
}

const HeadBtn: React.FC<IBtnProps> = ({
    disabled,
    active,
    onClick,
    title,
    value,
}) => (
    <button
        className={clsx(css.head_btn, active && css.active)}
        onClick={onClick}
        disabled={disabled}
    >
        <span className={css.head_btn_left}>
            <span className={css.head_btn_title}>{title}</span>
            <span className={css.head_btn_value}>{value}</span>
        </span>
        <Sprite.Default className={css.head_btn_mark} icon="mark" />
    </button>
);

export const CarModal: React.FC = () => {
    const custState = useCustomizeState();
    const custActions = useCustomizeActions();
    const [t] = useDefTranslation();

    const [brands, setBrands] = useState<ICarBrand[]>([]);
    const [models, setModels] = useState<ICarModel[]>([]);
    const [state, setState] = useState<ICarState>(getDefaultState());

    const [isLoading, setIsLoading] = useState(false);

    const theme = useThemeState();

    const handleBrand = (car_brand: ICarBrand) => {
        setState({
            ...state,
            car_brand,
            car_model: null,
            car_generation: null,
        });
    };

    const handleModel = (car_model: ICarModel) => {
        custActions.setFieldsState({
            car: {
                car_brand: state.car_brand!,
                car_model: car_model,
            },
            isSelectModal: false,
        });
    };

    // Fetch cars

    useEffect(() => {
        carService
            .getBrands('_limit=1000&type=customization')
            .then((data) => setBrands(data.results));
    }, []);

    useEffect(() => {
        if (state.car_brand) {
            setIsLoading(true);
            carService
                .getModels(
                    `carBrandSlug=${state.car_brand.slug}&_limit=1000&type=customization`
                )
                .then((data) => setModels(data.results))
                .finally(() => setIsLoading(false));
        }
    }, [state.car_brand]);

    return (
        <div className={css.root}>
            {/* Heading */}
            <MediaQuery size="max.lg" children={<CarSelector />} />

            {/* Buttons */}
            <div className={css.head}>
                <div className={css.head_buttons}>
                    <HeadBtn
                        title={t('filters.mark')}
                        value={state.car_brand?.name || t('all')}
                        onClick={() =>
                            setState({ ...getDefaultState(), year: state.year })
                        }
                        // disabled={state.year === null}
                        active={state.car_brand !== null}
                    />
                    <HeadBtn
                        title={t('filters.model')}
                        value={state.car_model?.name || t('all')}
                        onClick={() =>
                            setState({
                                ...getDefaultState(),
                                year: state.year,
                                car_brand: state.car_brand,
                            })
                        }
                        disabled={state.car_brand === null}
                        active={state.car_model !== null}
                    />
                </div>
                <MediaQuery
                    size="min.lg"
                    children={
                        <button
                            className={css.closeBtn}
                            onClick={() =>
                                custActions.setFieldState(
                                    'isSelectModal',
                                    false
                                )
                            }
                        >
                            {t('buttons.close')}
                            <Sprite.Default icon="close-mini" />
                        </button>
                    }
                />
            </div>

            {/* Body */}
            <div className={css.content}>
                {/* {isNull(state.year) && (
                    <div className={css.years}>
                        {years.map((year) => (
                            <button
                                className={css.years_item}
                                onClick={() => handleYear(year)}
                                key={year}
                            >
                                {year}
                            </button>
                        ))}
                    </div>
                )} */}

                {/* {!isNull(state.year) && isNull(state.car_brand) && ( */}
                {isNull(state.car_brand) && (
                    <div className={css.brands}>
                        {brands.map((brand) => (
                            <button
                                className={css.brands_item}
                                onClick={() => handleBrand(brand)}
                                key={brand.id}
                            >
                                <img
                                    src={getServerPath(brand.icon?.url)}
                                    alt=""
                                />
                                {brand.name}
                            </button>
                        ))}
                    </div>
                )}

                {!isNull(state.car_brand) && isNull(state.car_model) && (
                    <div className={css.models}>
                        {models.map((model) => (
                            <button
                                className={css.models_item}
                                onClick={() => handleModel(model)}
                                key={model.id}
                            >
                                <img
                                    src={getServerPath(model.preview?.url)}
                                    alt=""
                                />
                                {model.name}
                            </button>
                        ))}
                    </div>
                )}

                {/* {!isNull(state.car_model) && isNull(state.car_generation) && (
                    <div className={css.models}>
                        {generations.map((generation) => (
                            <button
                                className={css.models_item}
                                onClick={() => handleGeneration(generation)}
                                key={generation.id}
                            >
                                <img
                                    src={getServerPath(
                                        generation.preview?.url || ''
                                    )}
                                    alt=""
                                />
                                {generation.name}
                            </button>
                        ))}
                    </div>
                )} */}

                {isLoading && (
                    <div className={css.wheel}>
                        <img src={`/img/icons/wheel-${theme}.png`} alt="" />
                    </div>
                )}
            </div>
        </div>
    );
};
