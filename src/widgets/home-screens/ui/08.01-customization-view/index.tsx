import React from 'react';
import { View360 } from 'shared/ui/view-360';
import { ColorPalette } from 'widgets/customization-screens';
import css from './customization-view.module.scss';

const images = [
    '/img/360v2/gold_1.png',
    '/img/360v2/gold_2.png',
    '/img/360v2/gold_3.png',
    '/img/360v2/gold_4.png',
    '/img/360v2/gold_5.png',
    '/img/360v2/gold_6.png',
    '/img/360v2/gold_7.png',
    '/img/360v2/gold_8.png',
    '/img/360v2/gold_9.png',
    '/img/360v2/gold_10.png',
    '/img/360v2/gold_11.png',
    '/img/360v2/gold_12.png',
    '/img/360v2/gold_13.png',
    '/img/360v2/gold_14.png',
    '/img/360v2/gold_15.png',
    '/img/360v2/gold_16.png',
    '/img/360v2/gold_17.png',
    '/img/360v2/gold_18.png',
    '/img/360v2/gold_19.png',
    '/img/360v2/gold_20.png',
    '/img/360v2/gold_21.png',
    '/img/360v2/gold_22.png',
    '/img/360v2/gold_23.png',
    '/img/360v2/gold_24.png',
    '/img/360v2/gold_25.png',
    '/img/360v2/gold_26.png',
    '/img/360v2/gold_27.png',
    '/img/360v2/gold_28.png',
    '/img/360v2/gold_29.png',
    '/img/360v2/gold_30.png',
    '/img/360v2/gold_31.png',
    '/img/360v2/gold_32.png',
    '/img/360v2/gold_33.png',
    '/img/360v2/gold_34.png',
    '/img/360v2/gold_35.png',
    '/img/360v2/gold_36.png',
];

export const CustomizationView: React.FC = () => {
    return (
        <div className={css.view360}>
            <View360 
                className={css.viewEngine} 
                images={images} 
                label 
            />
            <ColorPalette
                className={css.bodyPalette}
                colors={['#FF8828']}
                icon="car-star"
                isActive={() => true}
                onChange={() => {}}
                renderColor={(color) => color}
            />
            <ColorPalette
                className={css.wheelPalette}
                colors={['#FF8828']}
                icon="wheel"
                isActive={() => true}
                onChange={() => {}}
                renderColor={(color) => color}
            />
        </div>
    );
};
