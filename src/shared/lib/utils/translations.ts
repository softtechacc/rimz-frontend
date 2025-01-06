import { createTranslation } from './create-translation';

export const useDefTranslation = () => createTranslation('common');
export const useHeaderTranslation = () => createTranslation('header');
export const useFooterTranslation = () => createTranslation('footer');
export const useHomeTranslation = () => createTranslation('home');
export const useAboutTranslation = () => createTranslation('about');
export const useCatalogTranslation = () => createTranslation('catalog');
export const use404Translation = () => createTranslation('404');
export const useCaseTranslation = () => createTranslation('cases');
export const useProductTranslation = () => createTranslation('product');
export const useCartTranslation = () => createTranslation('cart');
export const useSearchTranslation = () => createTranslation('search');
