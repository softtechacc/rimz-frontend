import React from "react";
import { useDefTranslation } from "shared/lib/utils/translations";
import { useAvailableOptions } from "entities/product";
import css from "./diameter.module.scss";

export const Diameter: React.FC= () => {
    const [t] = useDefTranslation();
    const { diameters } = useAvailableOptions();

    return (
        <div className={css.root}>
            {/* <RimzSelect 
                value={data.diameter}
                options={diameters.map((diameter) => diameter.r)}
                onChange={(value) => setDataValue('diameter', value!)}
                placeholder={t('filters.diameter')}
                classNames={{
                    optionActive: css.optionActive,
                    option: css.option,
                    container: css.container,
                    dropdown: css.dropdown,
                    value: css.value
                }}
            /> */}
        </div>
    );
};