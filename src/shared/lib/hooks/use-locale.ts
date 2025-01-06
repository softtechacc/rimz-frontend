import { useRouter } from "next/router"

export const useLocale = () => {
    const { locales, locale = "en" } = useRouter();

    const getLocaleLink = (link: string) => {
        if(locale === "en") {
            return link;
        }

        return "/" + locale + link;
    }

    return { locales, locale, getLocaleLink }
}