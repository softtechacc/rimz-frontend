import React, { useState } from 'react';
import clsx from 'clsx';
import { Button } from 'shared/components/button';
import { Theme } from 'shared/lib/enums';
import {
    inputCreditCVC,
    inputCreditCard,
    inputCreditDate,
} from 'shared/lib/utils/format';
import { useDefTranslation } from 'shared/lib/utils/translations';
import { Input } from 'shared/ui/input';
import {
    PaymentMethodEnum,
    useOrderActions,
    useOrderState,
} from 'widgets/cart-screens/context';
import { Radio } from '../radio';
import { PhoneInput } from 'shared/components/phone-input';
import infoCss from '../03.01-checkout-information/checkout-information.module.scss';
import css from './checkout-payment.module.scss';

const classNames = {
    field: css.input_field,
    legend: css.input_legend,
};

export const CheckoutPayment: React.FC = () => {
    const formState = useOrderState();
    const { setFieldValues, setFieldValue, validate } = useOrderActions();
    const [t] = useDefTranslation();
    const [isInvoice, setIsInvoice] = useState(false);

    const handleInvoice = async () => {
        if (formState.bank_email.includes('@')) {
            await new Promise((res) => setTimeout(res, 1500));
            setIsInvoice(true);
            setFieldValue('bank_email', '');
        }
    };

    const handleSelectMethod = (method: PaymentMethodEnum) => {
        const errors: Record<string, any> = {};
        for(let error of Object.entries(formState.errors)) {
            if(error[0].startsWith('company')) {
                continue;
            }
            errors[error[0]] = error[1];
        }
        setFieldValues({
            companyAddress: '',
            companyEmail: '',
            companyName: '',
            companyNumber: '',
            companyPhone: { code: "+371", number: "" },
            paymentMethod: method,
            errors
        });
    }

    const isLegalEntity = formState.paymentMethod === PaymentMethodEnum.LEGAL_ENTITY;

    return (
        <div className={css.root}>
            <p className={clsx(css.suptitle, Theme.TEXT)}>{t('cartPage.payMethod')}</p>

            {/* <h2 className={clsx(css.title, Theme.TEXT)}>
                {t('cartPage.cardDetails')}
            </h2> */}

            <div className={css.fields}>
                {/* <Radio
                    selected={
                        formState.paymentMethod ===
                        PaymentMethodEnum.CREDIT_CARD
                    }
                    onChange={() =>
                        setFieldValue(
                            'paymentMethod',
                            PaymentMethodEnum.CREDIT_CARD
                        )
                    }
                    classNameActive={css.radioActive}
                >
                    <div className={css.radio_row}>
                        <p className={css.radio_text}>
                            {t('cartPage.creditCard')}
                        </p>
                        <img width={32} src="/img/icons/visa.svg" alt="" />
                        <img
                            width={19}
                            src="/img/icons/mastercard.svg"
                            alt=""
                        />
                    </div>
                </Radio> */}
                <Radio
                    selected={
                        formState.paymentMethod ===
                        PaymentMethodEnum.PAY_BY_BANK
                    }
                    onChange={() =>
                        handleSelectMethod(
                            PaymentMethodEnum.PAY_BY_BANK
                        )
                    }
                    classNameActive={css.radioActive}
                >
                    <p className={css.radio_text}>{t('cartPage.payByBank')}</p>
                </Radio>
                <Radio
                    selected={
                        formState.paymentMethod ===
                        PaymentMethodEnum.LEGAL_ENTITY
                    }
                    onChange={() =>
                        handleSelectMethod(
                            PaymentMethodEnum.LEGAL_ENTITY
                        )
                    }
                    classNameActive={css.radioActive}
                >
                    <p className={css.radio_text}>{t('cartPage.legalEntity')}</p>
                </Radio>
                {/* <Radio
                    selected={
                        formState.paymentMethod ===
                        PaymentMethodEnum.BY_CARD_OR_CASH
                    }
                    onChange={() =>
                        setFieldValue(
                            'paymentMethod',
                            PaymentMethodEnum.BY_CARD_OR_CASH
                        )
                    }
                    classNameActive={css.radioActive}
                >
                    <div className={css.radio_col}>
                        <p className={css.radio_subtext}>
                            {t('cartPage.byCardOrCash')}
                        </p>
                        <p className={css.radio_text}>
                            {t('cartPage.inStorePayment')}
                        </p>
                    </div>
                </Radio> */}
            </div>

            <div className={css.data}>
                {formState.paymentMethod === PaymentMethodEnum.CREDIT_CARD && (
                    <>
                        <div className={css.creditCard}>
                            <Input
                                className={classNames}
                                value={formState.card_number}
                                onChange={(ev) =>
                                    setFieldValue(
                                        'card_number',
                                        inputCreditCard(ev.target.value)
                                    )
                                }
                                placeholder={t('cartPage.cardNumber')}
                                holdPlaceholder
                            />
                            <Input
                                className={classNames}
                                value={formState.card_holder_name}
                                onChange={(ev) =>
                                    setFieldValue(
                                        'card_holder_name',
                                        ev.target.value
                                    )
                                }
                                placeholder={t('cartPage.cardholderName')}
                                holdPlaceholder
                            />
                            <Input
                                className={classNames}
                                value={formState.card_date}
                                onChange={(ev) =>
                                    setFieldValue(
                                        'card_date',
                                        inputCreditDate(ev.target.value)
                                    )
                                }
                                maxLength={5}
                                placeholder={t('cartPage.date')}
                                holdPlaceholder
                            />
                            <Input
                                className={classNames}
                                value={formState.card_cvc}
                                onChange={(ev) =>
                                    setFieldValue(
                                        'card_cvc',
                                        inputCreditCVC(ev.target.value)
                                    )
                                }
                                maxLength={3}
                                placeholder={t('cartPage.cvv')}
                                holdPlaceholder
                            />
                        </div>
                        <p className={css.redirect}>{t('cartPage.redirect')}</p>
                    </>
                )}

                {isLegalEntity && (
                    <div className={clsx(css.fields, css.fields_small)}>
                        <Input
                            className={{
                                field: css.input_field,
                                legend: css.input_legend,
                            }}
                            value={formState.companyName}
                            onChange={(ev) =>
                                setFieldValue('companyName', ev.target.value)
                            }
                            error={formState.errors.companyName}
                            onBlur={() => isLegalEntity && validate('companyName')}
                            holdPlaceholder
                            placeholder={t('cartPage.companyName')}
                        />
                        <Input
                            className={{
                                field: css.input_field,
                                legend: css.input_legend,
                            }}
                            value={formState.companyNumber}
                            onChange={(ev) =>
                                setFieldValue('companyNumber', ev.target.value)
                            }
                            error={formState.errors.companyNumber}
                            onBlur={() => isLegalEntity && validate('companyNumber')}
                            holdPlaceholder
                            placeholder={t('cartPage.companyNumber')}
                        />
                        <Input
                            className={{
                                field: css.input_field,
                                legend: css.input_legend,
                            }}
                            value={formState.companyAddress}
                            onChange={(ev) =>
                                setFieldValue('companyAddress', ev.target.value)
                            }
                            error={formState.errors.companyAddress}
                            onBlur={() => isLegalEntity && validate('companyAddress')}
                            holdPlaceholder
                            placeholder={t('cartPage.companyAddress')}
                        />
                        <Input
                            className={{
                                field: css.input_field,
                                legend: css.input_legend,
                            }}
                            value={formState.companyEmail}
                            onChange={(ev) =>
                                setFieldValue('companyEmail', ev.target.value)
                            }
                            error={formState.errors.companyEmail}
                            onBlur={() => isLegalEntity && validate('companyEmail')}
                            holdPlaceholder
                            placeholder={t('cartPage.companyEmail')}
                        />
                        <div>
                            <PhoneInput
                                className={clsx(
                                    infoCss.phoneNumber,
                                    formState.errors.phoneNumber && infoCss._error
                                )}
                                value={formState.companyPhone}
                                onBlur={() => isLegalEntity && validate('companyPhone')}
                                onChange={(value) =>
                                    setFieldValue('companyPhone', value)
                                }
                            />
                            {formState.errors.companyPhone && (
                                <p className={infoCss.error} data-class="errors">
                                    {formState.errors.companyPhone}
                                </p>
                            )}
                        </div>
                    
                    </div>
                )}

                {/* {formState.paymentMethod === PaymentMethodEnum.PAY_BY_BANK && (
                    <div className={css.pay}>
                        <div className={css.pay_list}>
                            {!isInvoice ? (
                                <>
                                    <Input
                                        className={classNames}
                                        value={formState.bank_email}
                                        onChange={(ev) =>
                                            setFieldValue(
                                                'bank_email',
                                                ev.target.value
                                            )
                                        }
                                        placeholder={t('cartPage.email')}
                                        onBlur={handleInvoice}
                                        holdPlaceholder
                                    />
                                    <p className={css.invoice_text}>
                                        {t('cartPage.provideEmail')}
                                    </p>
                                </>
                            ) : (
                                <>
                                    <Input
                                        className={classNames}
                                        value={formState.bank_tin}
                                        onChange={(ev) =>
                                            setFieldValue(
                                                'bank_tin',
                                                ev.target.value
                                            )
                                        }
                                        placeholder={t('cartPage.tin')}
                                        holdPlaceholder
                                    />
                                    <Input
                                        className={classNames}
                                        value={formState.bank_psrn}
                                        onChange={(ev) =>
                                            setFieldValue(
                                                'bank_psrn',
                                                ev.target.value
                                            )
                                        }
                                        placeholder={t('cartPage.psrn')}
                                        holdPlaceholder
                                    />
                                    <Input
                                        className={classNames}
                                        value={formState.bank_bic}
                                        onChange={(ev) =>
                                            setFieldValue(
                                                'bank_bic',
                                                ev.target.value
                                            )
                                        }
                                        placeholder={t('cartPage.bic')}
                                        holdPlaceholder
                                    />
                                    <Input
                                        className={classNames}
                                        value={formState.bank_account}
                                        onChange={(ev) =>
                                            setFieldValue(
                                                'bank_account',
                                                ev.target.value
                                            )
                                        }
                                        placeholder={t(
                                            'cartPage.accountNumber'
                                        )}
                                        holdPlaceholder
                                    />
                                    <Input
                                        className={classNames}
                                        value={formState.bank_invoice}
                                        onChange={(ev) =>
                                            setFieldValue(
                                                'bank_invoice',
                                                ev.target.value
                                            )
                                        }
                                        placeholder={t(
                                            'cartPage.reverseInvoice'
                                        )}
                                        holdPlaceholder
                                    />
                                    <Input
                                        className={classNames}
                                        value={formState.bank_email}
                                        onChange={(ev) =>
                                            setFieldValue(
                                                'bank_email',
                                                ev.target.value
                                            )
                                        }
                                        placeholder={t('cartPage.email')}
                                        holdPlaceholder
                                    />
                                </>
                            )}
                        </div>
                        <Button
                            disabled={!isInvoice}
                            className={css.invoiceBtn}
                            text={t('cartPage.getAnInvoice')}
                            variant="black"
                            icon="arrow-right"
                        />
                    </div>
                )} */}
            </div>
        </div>
    );
};
