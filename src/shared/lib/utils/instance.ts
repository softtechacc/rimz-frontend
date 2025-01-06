import axios from 'axios';
import Cookies from 'js-cookie';

export const instance = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL + '/api/v2',
    withCredentials: true,
});

instance.interceptors.request.use((config) => {
    const token = Cookies.get('cart-token');
    config.headers.set('cart-token', token);
    return config;
})