import { createContext, useContext, useState } from 'react';
import { ICarBrand, ICarModel } from 'shared/lib/types/car.types';
import { IStore } from 'shared/lib/types/general.type';
import { Optionally } from 'shared/ui/marquee/types';

export enum OrderMethodEnum {
    PICKUP_STORE,
    TRANSPORTATION_COMPANY,
    COURIER_DELIVERY,
}

export enum PaymentMethodEnum {
    CREDIT_CARD,
    PAY_BY_BANK,
    BY_CARD_OR_CASH,
    LEGAL_ENTITY
}

interface IOrderForm {
    contact_firstname: string;
    contact_email: string;
    contact_phoneNumber: {
        code: string;
        number: string;
    };

    orderMethod: OrderMethodEnum;
    paymentMethod: PaymentMethodEnum;
    physicalPerson: boolean;

    order_store: IStore | null;

    card_holder_name: string;
    card_number: string;
    card_date: string;
    card_cvc: string;

    bank_tin: string;
    bank_psrn: string;
    bank_bic: string;
    bank_account: string;
    bank_invoice: string;
    bank_email: string;
    
    comment: string;

    mark: ICarBrand | null;
    model: ICarModel | null;
    year: number | null;

    companyName: string;
    companyNumber: string;
    companyAddress: string;
    companyEmail: string;
    companyPhone: {
        code: string;
        number: string;
    }

    errors: Record<string, string | undefined>;
}

type IOrderFormContext = [IOrderForm, (value: IOrderForm) => void];

export const createOrderForm = (): IOrderForm => ({
    contact_firstname: '',
    contact_email: '',
    contact_phoneNumber: {
        code: '+371',
        number: '',
    },
    orderMethod: OrderMethodEnum.PICKUP_STORE,
    paymentMethod: PaymentMethodEnum.PAY_BY_BANK,

    order_store: null,

    card_number: '',
    card_cvc: '',
    card_date: '',
    card_holder_name: '',

    physicalPerson: false,

    bank_tin: '',
    bank_psrn: '',
    bank_bic: '',
    bank_account: '',
    bank_invoice: '',
    bank_email: '',

    comment: '',

    mark: null,
    model: null,
    year: null,

    companyAddress: '',
    companyEmail: '',
    companyName: '',
    companyNumber: '',
    companyPhone: {
        code: "+371",
        number: '',
    },

    errors: {}
});

const OrderContext = createContext<IOrderFormContext>([
    createOrderForm(),
    () => {},
]);

export const useOrderState = () => useContext(OrderContext)[0];

const isEmpty = (value: string) => value.trim() === "";

export const useOrderActions = () => {
    const [state, setState] = useContext(OrderContext);

    const setFieldValue = <T extends keyof IOrderForm>(
        key: T,
        value: IOrderForm[T]
    ) => {
        setState({ ...state, [key]: value });
    };

    const setFieldValues = (values: Optionally<IOrderForm>) => {
        setState({ ...state, ...values });
    }

    const validate = (key?: string) => {
        const REQUIRED = "Required field";

        if(key) {
            const errors = { ...state.errors };
            if(key in state || key === "phoneNumber" || key === "companyPhone") {
                let value = key === "phoneNumber" 
                    ? state.contact_phoneNumber.number 
                    : key === "companyPhone"
                        ? state.companyPhone.number
                        : state[key as keyof typeof state];
                errors[key] = value?.toString().trim() === ""
                    ? REQUIRED
                    : undefined
            }
            setFieldValue('errors', errors);
            return errors;
        } else {
            const errors = {} as IOrderForm['errors'];
            if(state.contact_phoneNumber.number === "") {
                errors.phoneNumber = REQUIRED;
            }
            if(state.contact_email.trim() === "") {
                errors.contact_email = REQUIRED;
            }
            if(state.contact_firstname.trim() === "") {
                errors.contact_firstname = REQUIRED;
            }
            if(state.paymentMethod === PaymentMethodEnum.LEGAL_ENTITY) {
                if(isEmpty(state.companyName)) {
                    errors.companyName = REQUIRED;
                }
                if(isEmpty(state.companyEmail)) {
                    errors.companyEmail = REQUIRED;
                }
                if(isEmpty(state.companyAddress)) {
                    errors.companyAddress = REQUIRED;
                }
                if(isEmpty(state.companyNumber)) {
                    errors.companyNumber = REQUIRED;
                }
                if(isEmpty(state.companyPhone.number)) {
                    errors.companyPhone = REQUIRED;
                }
            }
            setFieldValue('errors', errors);
            return errors;
        }
    }

    const reset = () => setState(createOrderForm());

    return { setFieldValue, setFieldValues, reset, validate };
};

export const WithOrderForm = ({ children }: { children: React.ReactNode }) => {
    const value = useState(createOrderForm());

    return (
        <OrderContext.Provider value={value}>{children}</OrderContext.Provider>
    );
};
