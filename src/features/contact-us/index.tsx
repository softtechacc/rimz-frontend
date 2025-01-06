import React from 'react';
import clsx from 'clsx';
import { Button } from 'shared/components/button';
import { PhoneInput } from 'shared/components/phone-input';
import { ModalEnum, Theme } from 'shared/lib/enums';
import { useForm } from 'shared/lib/hooks/use-form';
import { useDefTranslation } from 'shared/lib/utils/translations';
import { Input } from 'shared/ui/input';
import { MediaQuery } from 'shared/ui/media-query';
import { Modal, useModal } from 'shared/ui/modal';
import Sprite from 'shared/ui/sprite';
import css from './contact-us.module.scss';
import { serviceService } from 'shared/services/service.service';
import { contactUsValidation } from './lib/validation';

export interface ContactUsInputs {
    name: string;
    email: string;
    message: string;
    number: {
        code: string;
        number: string;
    };
}

export const ContactUs: React.FC = () => {
    const [t] = useDefTranslation();
    const { closeModal } = useModal();

    const { 
        values, 
        errors,
        handleChange, 
        handleSubmit, 
        handleBlur,
        setFieldValue 
    } =
        useForm<ContactUsInputs>({
            initialValues: {
                name: '',
                email: '',
                message: '',
                number: {
                    code: '+371',
                    number: '',
                },
            },
            validationSchema: contactUsValidation,
            validateOnSubmit: true,
            validateOnBlur: true,
            async onSubmit(values, _, ev) {
                ev?.preventDefault();
                const result = await serviceService.sendContactUs(values);
                if(result === 'true' || result === true) {
                    closeModal(ModalEnum.CONTACT_US_FORM);
                }
            },
        });

    console.log(errors)

    return (
        <div className={css.modal}>
            <div className={css.wrapper}>
                <MediaQuery
                    size="min.lg"
                    children={
                        <div className={css.wrapper_left}>
                            <img
                                className={css.wheel}
                                src="/img/contact-us-wheel.v3.jpeg"
                                alt=""
                            />
                            <MediaQuery
                                size="min.lg"
                                children={
                                    <img
                                        className={css.logo}
                                        src="/img/icons/logo.svg"
                                        alt=""
                                    />
                                }
                            />
                        </div>
                    }
                />
                <div className={css.wrapper_right}>
                    <div className={css.header}>
                        <MediaQuery
                            size="max.lg"
                            children={
                                <img
                                    className={css.logo}
                                    src="/img/icons/logo-black-gradient.svg"
                                    alt=""
                                />
                            }
                        />
                        <button
                            className={css.closeBtn}
                            onClick={() =>
                                closeModal(ModalEnum.CONTACT_US_FORM)
                            }
                        >
                            <Sprite.Default icon="close-mini" />
                        </button>
                    </div>

                    <form className={css.form} onSubmit={handleSubmit}>
                        <p className={clsx(css.form_title, Theme.TEXT)}>
                            {t('contactForm.title')}
                        </p>
                        <p className={css.form_text}>{t('contactForm.text')}</p>
                        <div className={css.form_inputs}>
                            <div className={css.form_row}>
                                <Input
                                    className={{
                                        root: css.input,
                                        field: css.input_field,
                                        input: css.input_input,
                                        legend: css.input_legend,
                                    }}
                                    value={values.name}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    placeholder={t('contactForm.name')}
                                    error={errors.name}
                                    name="name"
                                    holdPlaceholder
                                />
                                <Input
                                    className={{
                                        root: css.input,
                                        field: css.input_field,
                                        input: css.input_input,
                                        legend: css.input_legend,
                                    }}
                                    value={values.email}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    placeholder={t('contactForm.email')}
                                    error={errors.email}
                                    name="email"
                                    holdPlaceholder
                                />
                            </div>
                            <div>
                                <PhoneInput
                                    className={clsx(css.phoneNumber, (errors as any)['number.number'] && css.phoneError)}
                                    value={values.number}
                                    onChange={(value) =>
                                        setFieldValue('number', value)
                                    }
                                    onBlur={handleBlur}
                                />
                                {(errors as any)['number.number'] && (
                                    <p className={css.error}>{(errors as any)['number.number']}</p>
                                )}
                            </div>
                            <Input
                                className={{
                                    root: css.input,
                                    field: css.input_field,
                                    input: css.input_input,
                                    legend: css.input_legend,
                                }}
                                value={values.message}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                error={errors.message}
                                placeholder={t('contactForm.message')}
                                component="textarea"
                                name="message"
                            />
                            <Button
                                className={css.sendBtn}
                                text={t('contactForm.sendBtn')}
                                variant="black"
                                type="submit"
                                icon="arrow-right"
                            />
                        </div>
                    </form>

                    <p className={css.privacy}>
                        {t('contactForm.privacyText')}{' '}
                        <a href="/terms">{t('contactForm.privacyPolicy')}</a>
                    </p>
                </div>
            </div>
        </div>
    );
};

export const ContactUsModal: React.FC = () => {
    return (
        <Modal
            className={css.modalRoot}
            animation={css as any}
            timeout={700}
            name={ModalEnum.CONTACT_US_FORM}
            children={<ContactUs />}
        />
    );
};
