import { ContactUsInputs } from "..";

export const transformContactUsFormToText = (data: ContactUsInputs) => {
    let message = `Contact form\n\n`
        + `Name: ${data.name}\n`
        + `Email: ${data.email}\n`
        + `Phone: ${data.number}\n`
        + `Message: ${data.message}`;

    return message;
}