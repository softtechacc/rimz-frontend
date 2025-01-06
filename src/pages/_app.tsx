import 'swiper/css';
import { useEffect, useState } from 'react';
import { Provider } from 'react-redux';
import { appWithTranslation } from 'next-i18next';
import type { AppProps } from 'next/app';
import { useRouter } from 'next/router';
import {
    HydrationBoundary,
    QueryClient,
    QueryClientProvider,
} from '@tanstack/react-query';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import { withThemeProvider } from 'shared/providers/theme/ui/theme-provider';
import { withModal } from 'shared/ui/modal';
import { store } from 'app/store';
import { WithCart } from 'app/store/features/cartSlice/with-cart';
import 'dayjs/locale/ru';
import 'dayjs/locale/lv';
import 'app/scss/index.scss';

gsap.registerPlugin(ScrollTrigger);

function App({ Component, pageProps }: AppProps) {
    const { locale } = useRouter();

    const [queryClient] = useState(
        new QueryClient({
            defaultOptions: {
                queries: {
                    refetchOnWindowFocus: false,
                    placeholderData: (previousData: unknown) => previousData,
                },
            },
        })
    );

    useEffect(() => {
        document.documentElement.lang = locale || "en";
    }, [locale]);

    return (
        <QueryClientProvider client={queryClient}>
            <HydrationBoundary state={pageProps.dehydratedState}>
                <Provider store={store}>
                    <WithCart>
                        <Component {...pageProps} />
                    </WithCart>
                </Provider>
            </HydrationBoundary>
        </QueryClientProvider>
    );
}

export default withThemeProvider(withModal(appWithTranslation(App)));
