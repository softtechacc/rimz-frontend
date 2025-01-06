interface Data {
    title_lv: string;
    title_en: string;
    title_ru: string;
}

export const getLocaleTitle = <T extends Data>(data: T, locale: string) =>
    (data as any)['title_' + locale] as string;
