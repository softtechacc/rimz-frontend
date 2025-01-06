import { useTranslation } from "next-i18next";

export const createTranslation = (name: string) => {
    const { t } = useTranslation(name);
    const { t: common } = useTranslation();

    const translation = <T = string>(uid: string, isObject: boolean = false) =>
        t(uid, { returnObjects: isObject }) as T;

    return [translation, common] as [typeof translation, typeof common];
}