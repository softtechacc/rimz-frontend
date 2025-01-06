import { instance } from "shared/lib/utils/instance"

export const serviceService = {
    async sendContactUs(data: any) {
        const response = await instance.post<boolean | string>('/service/contact-us', data);
        return response.data;
    }
}