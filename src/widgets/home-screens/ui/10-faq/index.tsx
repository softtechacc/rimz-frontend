import React from 'react';
import { BlocksRenderer } from '@strapi/blocks-react-renderer';
import { useQuery } from '@tanstack/react-query';
import clsx from 'clsx';
import { Button } from 'shared/components/button';
import { ModalEnum } from 'shared/lib/enums';
import { ApiEnum } from 'shared/lib/enums/api.enum';
import { IGeneral } from 'shared/lib/types/general.type';
import { formatNumberWithZero } from 'shared/lib/utils/format';
import { useDefTranslation } from 'shared/lib/utils/translations';
import Accordeon from 'shared/ui/accordeon';
import { useModal } from 'shared/ui/modal';
import css from './faq.module.scss';

export const Faq: React.FC = () => {
    const { openModal } = useModal();
    const [c] = useDefTranslation();
    const { data } = useQuery<IGeneral>({ queryKey: [ApiEnum.HOME_GENERAL] });

    return (
        <section className={css.root} id="faq">
            <div className="container">
                <div className={css.head}>
                    <h3 className={css.head_title}>
                        {c('homePage.faq.title')}
                    </h3>
                    <Button
                        className={css.head_btn}
                        onClick={() => openModal(ModalEnum.CONTACT_US_FORM)}
                        text={c('buttons.contactUs')}
                        variant="black"
                        icon="arrow-right"
                    />
                </div>

                <ul className={css.faq_list}>
                    {(data?.faq || []).map((item, id) => (
                        <Accordeon
                            id={item.anchor}
                            className={css.faq}
                            key={item.question + id}
                            closeOnClickOut
                            smooth
                        >
                            {({ active }) => (
                                <>
                                    <Accordeon.Button>
                                        <button
                                            className={clsx(
                                                css.faq_button,
                                                active && css.faq_buttonActive
                                            )}
                                        >
                                            <span className={css.faq_button_id}>
                                                {formatNumberWithZero(id + 1)}
                                            </span>

                                            {item.question}
                                        </button>
                                    </Accordeon.Button>
                                    <Accordeon.Content>
                                        <div className={css.faq_content}>
                                            <BlocksRenderer
                                                content={item.answer}
                                            />
                                        </div>
                                    </Accordeon.Content>
                                </>
                            )}
                        </Accordeon>
                    ))}
                </ul>
            </div>
        </section>
    );
};
