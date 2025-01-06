import React, { useEffect, useRef, useState } from 'react';
import clsx from 'clsx';
import { getCoreConfig } from 'shared/lib/config';
import { Theme } from 'shared/lib/enums';
import { FileHelper } from 'shared/lib/helpers';
import { useLocale } from 'shared/lib/hooks/use-locale';
import { IRimService } from 'shared/lib/types';
import { getServerPath } from 'shared/lib/utils/file-server-path';
import { useDefTranslation } from 'shared/lib/utils/translations';
import Sprite from 'shared/ui/sprite';
import css from './product-services.module.scss';

interface Props {
    classNames?: {
        root?: string;
        fields?: string;
    };
    services?: IRimService[];
    values?: number[];
    onChange?: (values: number[]) => void;
    showLite?: boolean;
}

interface PropsService {
    service: IRimService;
    active: boolean;
    onClick: () => void;
}

const ServiceItem: React.FC<PropsService> = ({ service, active, onClick }) => {
    const rootRef = useRef<HTMLDivElement>(null);
    const [showPreview, setShowPreview] = useState(false);
    const { locale } = useLocale();

    const handleEnter = () => setShowPreview(true);

    const handleLeave = () => setShowPreview(false);

    return (
        <div
            className={clsx(css.service, active && css.active)}
            ref={rootRef}
            key={service.id}
        >
            <button
                className={css.service_btn}
                onMouseEnter={handleEnter}
                onMouseLeave={handleLeave}
                onClick={onClick}
            >
                <span className={css.service_btn_left}>
                    <span className={css.service_btn_title}>
                        {service.name[locale]}
                    </span>
                    {/* <span className={css.service_btn_text}>
                        {service.text[locale]}
                    </span> */}
                </span>
                <span className={clsx(css.service_btn_price, Theme.TEXT)}>
                    +{getCoreConfig().currency}
                    {service.price.toFixed(2)}
                </span>
            </button>
            {service.preview && showPreview && (
                <div className={css.service_preview_container}>
                    <div className={css.service_preview}>
                        {FileHelper.isImage(service.preview.url) ? (
                            <img
                                src={getServerPath(service.preview.url)}
                                alt=""
                            />
                        ) : (
                            <video
                                src={getServerPath(service.preview.url)}
                                loop
                                muted
                                autoPlay
                                playsInline
                            />
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export const ProductServices: React.FC<Props> = ({
    classNames,
    showLite,
    onChange,
    values = [],
    services = [],
}) => {
    const [showAll, setShowAll] = useState(!showLite);
    const [t] = useDefTranslation();

    const toggleShow = () => setShowAll(!showAll);

    return (
        <div
            className={clsx(
                css.root,
                !showAll && css.rootLite,
                classNames?.root
            )}
        >
            <p className={clsx(css.title, Theme.TEXT)}>{t('services.title')}</p>
            <div className={clsx(css.fields, classNames?.fields)}>
                {services.map((service) => (
                    <ServiceItem
                        service={service}
                        active={values.includes(service.id)}
                        onClick={() =>
                            onChange?.(
                                values.includes(service.id)
                                    ? values.filter((id) => id !== service.id)
                                    : [...values, service.id]
                            )
                        }
                        key={service.id}
                    />
                ))}
            </div>
            {showLite && !showAll && (
                <button className={css.showAllServices} onClick={toggleShow}>
                    {t('services.showAllServices')}
                    <Sprite.Default icon="arrow-down-small" />
                </button>
            )}
        </div>
    );
};
