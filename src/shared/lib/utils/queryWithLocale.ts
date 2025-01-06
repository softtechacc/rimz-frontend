export const queryWithLocale = (
    endpoint: string,
    query?: string,
    locale?: string | false
) => {
    let qs = query ? `${query}&locale=${locale || 'en'}` : `locale=${locale || 'en'}`
    
    if(locale === false) {
        return endpoint + (query ? `?${query}` : "");
    }
    
    return endpoint + "?" + qs;
}