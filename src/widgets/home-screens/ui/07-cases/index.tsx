import React, { useMemo, useRef } from 'react';
import { useGSAP } from '@gsap/react';
import clsx from 'clsx';
import { CaseCard } from 'entities/case';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import { Button } from 'shared/components/button';
import { getServerPath } from 'shared/lib/utils/file-server-path';
import { createGrid } from 'shared/lib/utils/grid';
import { useDefTranslation } from 'shared/lib/utils/translations';
import { MediaQuery } from 'shared/ui/media-query';
import { createCasesGrid, useHomeCases, useHomeCasesLength } from 'widgets/home-screens/lib';
import css from './cases.module.scss';
import { useLocale } from 'shared/lib/hooks/use-locale';

const columns = [
    [
        '/img/temp/case-4.jpg',
        '/img/temp/case-5.jpg',
        '/img/temp/case-6.jpg',
        '/img/temp/case-1.jpg',
        '/img/temp/case-2.jpg',
        '/img/temp/case-3.jpg',
    ],
    [
        '/img/temp/case-4.jpg',
        '/img/temp/case-5.jpg',
        '/img/temp/case-6.jpg',
        '/img/temp/case-1.jpg',
        '/img/temp/case-2.jpg',
        '/img/temp/case-3.jpg',
    ],
    [
        '/img/temp/case-10.jpg',
        '/img/temp/case-11.jpg',
        '/img/temp/case-12.jpg',
        '/img/temp/case-7.jpg',
        '/img/temp/case-8.jpg',
        '/img/temp/case-9.jpg',
    ],
    [
        '/img/temp/case-10.jpg',
        '/img/temp/case-11.jpg',
        '/img/temp/case-12.jpg',
        '/img/temp/case-7.jpg',
        '/img/temp/case-8.jpg',
        '/img/temp/case-9.jpg',
    ],
];

export const Cases: React.FC = () => {
    const listRef = useRef<HTMLUListElement>(null);
    const [t] = useDefTranslation();
    const cases = useHomeCases();
    const casesLength = useHomeCasesLength();
    const { getLocaleLink } = useLocale();

    const gridCases = useMemo(
        () => createGrid(createCasesGrid(cases), 6),
        [cases]
    );

    useGSAP(() => {
        const ctx = gsap.context(() => {
            let end = '';

            ScrollTrigger.matchMedia({
                '(min-width:768px)': function () {
                    end = 'top+=420% bottom';
                },
                '(max-width: 767px)': function () {
                    end = 'top+=260% bottom';
                },
            });

            gsap.timeline({
                scrollTrigger: {
                    trigger: listRef.current,
                    pin: true,
                    start: 'top top',
                    end,
                    pinSpacing: true,
                    markers: false,
                },
            });

            gsap.timeline({
                scrollTrigger: {
                    trigger: '.case-list-wrapper',
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: true,
                    markers: false,
                },
            }).to('.case-list-item', {
                ease: 'linear',
                y: 0,
            });
        });

        return () => ctx.revert();
    });

    return (
        <section className={css.root} id="cases">
            <div className="container">
                <p className={css.projects}>
                    {casesLength} {t('homePage.case.projects')}
                </p>
                <div className={css.head}>
                    <h3 className={css.title}>{t('homePage.case.title')}</h3>

                    <MediaQuery
                        size="min.md"
                        children={
                            <Button
                                className={css.viewAllCases}
                                text={t('homePage.case.viewAllCases')}
                                component="a"
                                href={getLocaleLink("/cases")}
                                icon="arrow-right"
                                variant="white-outlined"
                            />
                        }
                    />
                </div>
            </div>

            <div className={clsx('case-list-wrapper', css.list_wrapper)}>
                <ul className={css.list} ref={listRef}>
                    {gridCases.map((column, id) => (
                        <li
                            className={clsx('case-list-item', css.list_item)}
                            key={id}
                        >
                            {column.map((item) => (
                                <CaseCard
                                    className={css.list_card}
                                    image={getServerPath(item.preview?.url)}
                                    key={item.id}
                                    name={item.title}
                                    url={`/cases/${item.slug}`}
                                />
                            ))}
                        </li>
                    ))}
                </ul>
            </div>

            <MediaQuery
                size="max.md"
                children={
                    <Button
                        className={css.viewAllCases}
                        text={t('homePage.case.viewAllCases')}
                        icon="arrow-right"
                        variant="white-outlined"
                    />
                }
            />
        </section>
    );
};
