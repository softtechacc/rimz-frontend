/** @type {import('next').NextConfig} */
const { i18n } = require('./next-i18next.config.js');

const nextConfig = {
    reactStrictMode: false,
    sassOptions: {
        additionalData: `
            @import "app/scss/_vars.scss";
            @import "app/scss/_mixins.scss";
        `,
    },
    experimental: { esmExternals: true },
    images: {
        domains: ['*'],
    },
    i18n,
    outputFileTracing: true,
};

module.exports = nextConfig;
