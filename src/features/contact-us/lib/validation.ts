import * as yup from 'yup';

const REQUIRED_FIELD = "Required field";

export const contactUsValidation = yup.object({
    name: yup.string().required(REQUIRED_FIELD),

    email: yup.string().required(REQUIRED_FIELD).email('Email is incorrect'),

    message: yup.string().required(REQUIRED_FIELD),

    number: yup.object().shape({
        number: yup.number().typeError('Incorrect phone number').required(REQUIRED_FIELD)
    })
})