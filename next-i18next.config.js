/** @type {import('next-i18next').UserConfig} */
// eslint-disable-next-line @typescript-eslint/no-var-requires
const path = require('path');

const i18n = {
    defaultLocale: "en",
    locales: ["en", "lv", "ru"],
    localeDetection: false
};

if(process.env.NODE_ENV === "development") {
    i18n.localePath = path.resolve('./public/locales');
    i18n.reloadOnPrerender = true;
}

module.exports = { i18n };