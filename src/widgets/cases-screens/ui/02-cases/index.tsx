import React from 'react';
import { CaseItem } from 'entities/case';
import { getServerPath } from 'shared/lib/utils/file-server-path';
import { useCases } from 'widgets/cases-screens/lib';
import css from './cases.module.scss';

export const Cases: React.FC = () => {
    const cases = useCases();

    return (
        <div className={css.root}>
            <div className="container">
                <div className={css.content}>
                    {cases.data.map((item) => (
                        <CaseItem
                            img={getServerPath(item.image_main.url)}
                            url={`/cases/${item.slug}`}
                            tags={item.tags.map((item) => item.name)}
                            name={item.car_brand?.name + " " + item.car_model?.name}
                            key={item.id}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};
