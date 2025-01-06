import { useEffect, useMemo, useState } from 'react';
import { ICarBrand, ICarGeneration, ICarModel } from '../types/car.types';
import { carService } from 'shared/services/car.service';
import qs from 'qs';

interface Options {
    brandCountRims?: boolean;
}

export const useCars = (
    brand: ICarBrand | null,
    model: ICarModel | null,
    options: Options = {}
) => {
    const [brands, setBrands] = useState<ICarBrand[]>([]);
    const [models, setModels] = useState<ICarModel[]>([]);
    const [generations, setGenerations] = useState<ICarGeneration[]>([]);

    useEffect(() => {
        const query = qs.stringify({
            _limit: 1000,
            countRims: options.brandCountRims
        });

        carService
            .getBrands(query)
            .then((data) => setBrands(data.results));
    }, []);

    useEffect(() => {
        if (brand) {
            carService
                .getModels(`carBrandSlug=${brand.slug}&_limit=1000`)
                .then((data) => {
                    setModels(data.results);
                    setGenerations([]);
                });
        }
    }, [brand]);

    useEffect(() => {
        if (model) {
            carService
                .getGenerations(`carModelSlug=${model.slug}&_limit=1000`)
                .then((data) => setGenerations(data.results));
        }
    }, [model]);

    const sortedBrands = useMemo(() => {
        return brands
            .slice()
            .sort((a, b) => a.name.localeCompare(b.name))
    }, [brands]);

    const sortedModels = useMemo(() => {
        return models
            .slice()
            .sort((a, b) => a.name.localeCompare(b.name))
    }, [models]);

    return {
        brands,
        models,
        generations,
        sortedBrands,
        sortedModels
    };
};
