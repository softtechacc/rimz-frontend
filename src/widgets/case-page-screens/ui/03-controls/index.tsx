import React from 'react';
import { useQuery } from '@tanstack/react-query';
import clsx from 'clsx';
import { Theme } from 'shared/lib/enums';
import { ApiEnum } from 'shared/lib/enums/api.enum';
import { ICaseNear } from 'shared/lib/types';
import { getServerPath } from 'shared/lib/utils/file-server-path';
import { useDefTranslation } from 'shared/lib/utils/translations';
import Sprite from 'shared/ui/sprite';
import css from './controls.module.scss';
import Link from 'next/link';

export const Controls: React.FC = () => {
    const { data } = useQuery<ICaseNear>({ queryKey: [ApiEnum.CASE_NEAR] });
    const [t] = useDefTranslation();

    return (
        <div className={css.root}>
            <div className="container">
                <div className={css.row}>
                    {data?.prev && (
                        <Link
                            className={css.button}
                            href={`/cases/` + data.prev.slug}
                            prefetch={false}
                        >
                            <span className={css.button_image}>
                                <img
                                    src={getServerPath(
                                        data.prev.image_main.url
                                    )}
                                    alt=""
                                />
                            </span>
                            <span
                                className={css.button_content}
                                style={{ textAlign: 'left' }}
                            >
                                <span
                                    className={clsx(
                                        css.button_text,
                                        Theme.TEXT
                                    )}
                                >
                                    {t('casesPage.previousProject')}
                                    <Sprite.Default icon="arrow-left-long" />
                                </span>
                                <span className={css.button_project}>
                                    {data.prev.title}
                                </span>
                            </span>
                        </Link>
                    )}
                    {data?.next && (
                        <Link
                            className={css.button}
                            style={{ marginLeft: 'auto' }}
                            href={`/cases/` + data.next.slug}
                            prefetch={false}
                        >
                            <span
                                className={css.button_content}
                                style={{
                                    textAlign: 'right',
                                    alignItems: 'flex-end',
                                }}
                            >
                                <span
                                    className={clsx(
                                        css.button_text,
                                        Theme.TEXT
                                    )}
                                    style={{ justifyContent: 'flex-end' }}
                                >
                                    <Sprite.Default
                                        icon="arrow-left-long"
                                        style={{ transform: 'scaleX(-1)' }}
                                    />
                                    {t('casesPage.nextProject')}
                                </span>
                                <span className={css.button_project}>
                                    {data.next.title}
                                </span>
                            </span>
                            <span className={css.button_image}>
                                <img
                                    src={getServerPath(
                                        data.next.image_main.url
                                    )}
                                    alt=""
                                />
                            </span>
                        </Link>
                    )}
                </div>
            </div>
        </div>
    );
};
