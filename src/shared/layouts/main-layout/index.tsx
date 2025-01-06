import React from 'react';
import Head from 'next/head';
import clsx from 'clsx';
import { ContactUsModal } from 'features/contact-us';
import { getCoreConfig } from 'shared/lib/config';
import { GoogleAnalytics } from '@next/third-parties/google'
// import { CardModal } from 'widgets/cart';
// import { Menu } from 'widgets/menu';
import css from './main-layout.module.scss';
import dynamic from 'next/dynamic';
import { useDefTranslation } from 'shared/lib/utils/translations';

const Menu = dynamic(() => import('widgets/menu').then((mod) => mod.Menu), {
    loading: () => <></>
})

const CartModal = dynamic(() => import('widgets/cart').then((mod) => mod.CardModal), {
    loading: () => <></>
})

interface MainLayoutProps {
    className?: string;
    children: React.ReactNode;
    title?: string;
    fulltitle?: string;
    disabledModals?: boolean;
    id?: string;

    url?: string;
    keywords?: string;
    image?: string;
    description?: string;
    ogTitle?: string;
}

const MainLayout: React.FC<MainLayoutProps> = ({
    title,
    className,
    children,
    id,
    disabledModals,
    
    description,
    image,
    ogTitle,
    url,
    keywords,
    fulltitle
}) => {
    const [t] = useDefTranslation();

    return (
        <div className={css.box}>
            <div className={clsx(css.main, className)} id={id}>
                <Head>
                    {/* Primary Meta Tags */}
                    <title>{title}</title>
                    <meta name="title" content={title} />
                    <meta name="description" content={title} />
                    
                    {/* Open Graph / Facebook */}
                    <meta property="og:type" content="website" />
                    <meta property="og:url" content={url || "https://rimz.me/"} />
                    <meta property="og:title" content={ogTitle || title} />
                    <meta property="og:description" content={description} />
                    
                    {/* Twitter */}
                    <meta property="twitter:card" content="summary_large_image" />
                    <meta property="twitter:url" content={url || "https://rimz.me/"} />
                    <meta property="twitter:title" content={title} />
                    <meta property="twitter:description" content={description} />

                    {image && (
                        <>
                            <meta property="og:image" content={image} />
                            <meta property="twitter:image" content={image} />
                        </>
                    )}
                    
                    {keywords && (
                        <meta name="keywords" content={keywords} />
                    )}

                    {/* <title>
                        {fulltitle || (
                            title
                            ? `${title} – Rimz | rimz.me`
                            : "Rimz | rimz.me"
                        )}
                    </title>
                    <meta name="description" content={(description || t('meta.description'))} />
                    <meta property="og:title" content={(ogTitle || t('meta.ogTitle'))} />
                    <meta property="og:description" content={(description ||  t('meta.description'))} />
                    <meta property="og:url" content={"https://rimz.me" + (url || "")} />

                    <meta property="twitter:card" content="summary_large_image" />
                    <meta property="twitter:url" content={"https://rimz.me" + (url || "")} />
                    <meta property="twitter:title" content="Rimz.me - Custom Forged Wheel Design for Your Unique Style" />
                    <meta property="twitter:description" content={(description ||  t('meta.description'))} />
                    

                    {image && (
                        <>
                            <meta property="og:image" content={image} />
                            <meta property="twitter:image" content={image} />
                        </>
                    )}

                    {keywords && (
                        <meta name="keywords" content={keywords} />
                    )} */}


                    <meta name="robots" content="index, follow" />
                    <meta http-equiv="Content-Language" content="ru, en, lv" />
                    <meta name="google-site-verification" content="iTIf1yMdXsEtxI_8wWug-X7TTRPdYe4CxpaRc4DhwUY" /> 
                    {/* <meta name="google-site-verification" content="iTIf1yMdXsEtxI_8wWug-X7TTRPdYe4CxpaRc4DhwUY" /> */}
                    <link rel="canonical" href={"https://rimz.me" + (url || "")} />

                    <link rel="shortcut icon"  type="image/svg+xml" href="/favicon.svg" />
                    <link rel="icon" type="image/png" href="/img/favicon.png" />
                    <meta name="viewport" content="width=device-width, initial-scale=1" />
                    <link rel="preload" href="/fonts/SF-Pro-Display-Medium.woff2" as="font" type="font/woff2" crossOrigin=""/>
                    <link rel="preload" href="/fonts/TTHoves-DemiBold.woff2" as="font" type="font/woff2" crossOrigin=""/>
                    <link rel="preload" href="/fonts/TTHoves-Medium.woff2" as="font" type="font/woff2" crossOrigin=""/>
                    <link rel="preload" href="/fonts/TTHoves-Regular.woff2" as="font" type="font/woff2" crossOrigin=""/>
                </Head>
                <GoogleAnalytics gaId='G-EMNEN9BN8X' />
                {children}
                {!disabledModals && (
                    <>
                        <ContactUsModal />
                        <Menu />
                        <CartModal />
                    </>
                )}
            </div>
        </div>
    );
};

export default MainLayout;
