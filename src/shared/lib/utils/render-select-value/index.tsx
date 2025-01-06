import { IFileObject } from '../../types';
import { getServerPath } from '../file-server-path';
import css from './index.module.scss';

interface Data {
    icon?: IFileObject;
    name: string;
}

const getSelectRenderCar = () => ({
    option(data: Data) {
        return (
            <p className={css.select_opt} data-select="option">
                <img src={getServerPath(data.icon?.url || '')} alt="" />
                {data?.name}
            </p>
        );
    },
    value(data?: Data | null) {
        return (
            <span className={css.select_val} data-select="value">
                {data?.icon && (
                    <img src={getServerPath(data.icon.url || '')} alt="" />
                )}
                {data?.name}
            </span>
        );
    },
});

export { getSelectRenderCar };
