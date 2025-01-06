import React from 'react';
import clsx from 'clsx';
import { PhoneInput } from 'shared/components/phone-input';
import { Theme } from 'shared/lib/enums';
import { useDefTranslation } from 'shared/lib/utils/translations';
import { Input } from 'shared/ui/input';
import { useOrderActions, useOrderState } from 'widgets/cart-screens/context';
import css from './checkout-information.module.scss';

export const CheckoutInformation: React.FC = () => {
    const formState = useOrderState();
    const { setFieldValue, validate } = useOrderActions();
    const [t] = useDefTranslation();

    return (
        <div className={css.root}>
            <p className={css.suptitle}>{t('cartPage.completeFields')}</p>
            <h2 className={clsx(css.title, Theme.TEXT)}>
                {t('cartPage.contactInformation')}
            </h2>
            <div className={css.fields}>
                <Input
                    className={{
                        field: css.input_field,
                        legend: css.input_legend,
                    }}
                    value={formState.contact_firstname}
                    onChange={(ev) =>
                        setFieldValue('contact_firstname', ev.target.value)
                    }
                    error={formState.errors.contact_firstname}
                    onBlur={() => validate('contact_firstname')}
                    holdPlaceholder
                    placeholder={t('cartPage.firstname')}
                />
                <Input
                    className={{
                        field: css.input_field,
                        legend: css.input_legend,
                    }}
                    value={formState.contact_email}
                    onChange={(ev) =>
                        setFieldValue('contact_email', ev.target.value)
                    }
                    error={formState.errors.contact_email}
                    onBlur={() => validate('contact_email')}
                    holdPlaceholder
                    placeholder={t('cartPage.email')}
                />
                <div>
                    <PhoneInput
                        className={clsx(
                            css.phoneNumber,
                            formState.errors.phoneNumber && css._error
                        )}
                        value={formState.contact_phoneNumber}
                        onBlur={() => validate('phoneNumber')}
                        onChange={(value) =>
                            setFieldValue('contact_phoneNumber', value)
                        }
                    />
                    {formState.errors.phoneNumber && (
                        <p className={css.error} data-class="errors">
                            {formState.errors.phoneNumber}
                        </p>
                    )}
                </div>
            </div>
            <Input
                className={{
                    root: `${css.input} ${css.textarea}`,
                    field: css.input_field,
                    input: css.input_input,
                    legend: css.input_legend,
                }}
                value={formState.comment}
                onChange={(ev) => setFieldValue('comment', ev.target.value)}
                placeholder={t('cartPage.comment')}
                component="textarea"
                name="message"
            />
        </div>
    );
};
