interface ICoreConfig {
    apiURL: string;
    isDev: boolean;
    siteName: string;
    productLimit: number;
    currency: string;
}

let _config: ICoreConfig;

export const getCoreConfig = () => {
    _config = {
        apiURL: process.env.NEXT_PUBLIC_API_URL || '',
        isDev: process.env.NODE_ENV === 'development',
        siteName: process.env.NEXT_PUBLIC_SITENAME || '',
        productLimit: +(process.env.NEXT_PUBLIC_PRODUCT_LIMIT || 12),
        currency: process.env.NEXT_PUBLIC_CURRENCY || "$"
    }

    if(!_config.apiURL || !_config.siteName) {
        throw Error("Config has errors");
    }

    return _config
}
