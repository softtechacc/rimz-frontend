const sources: Record<string, {
    loaded: boolean;
    error: boolean;
    subscribers: ((loaded: boolean) => void)[];
}> = {};

type CallbackFunctionData = { src: string; loaded: boolean; error?: boolean };

type CallbackFunction = (data: CallbackFunctionData) => void;

type Options = {
    callback?: CallbackFunction;
    offset?: string;
};

export const lazyLoad = (element: HTMLImageElement, options: Options = {}) => {
    (window as any).llsources = sources;
    const callback = options.callback || (() => {});
    const offset = getOffset(options.offset || '20vh');

    let active = document.readyState === "complete";

    const src = element.dataset.src;

    if (src && !checkIfLoaded()) {
        init();
    } else {
        successLoad();
    }

    const loadImage = () => {
        if (src) {
            if(!sources[src]) {
                sources[src] = { 
                    loaded: false, 
                    error: false,
                    subscribers: [] 
                };

                const image = document.createElement('img');
                image.src = src;

                image.onload = function() {
                    sources[src].subscribers.forEach(
                        (fn) => fn(true)
                    )
                };

                image.onerror = function() {
                    sources[src].subscribers.forEach(
                        (fn) => fn(false)
                    )
                };
            }

            sources[src].subscribers.push(
                (loaded) => {
                    if(loaded) {
                        successLoad();
                    } else {
                        failureLoad();
                    }
                }
            )

            destroy();
        }
    };

    function init() {
        // if(src && sources[src] && !sources[src].loaded) {
        //     loadImage();
        // } else {
            setTimeout(resize, 300);
            window.addEventListener('scroll', scroll);
            window.addEventListener('resize', resize);
            document.addEventListener('readystatechange', readyChange);
        // }
    }

    function checkIfLoaded() {
        return src && sources[src] && sources[src].loaded;
    }

    function successLoad() {
        callback({ src: src!, loaded: true, error: false });
        destroy();
    }

    function failureLoad() {
        callback({ src: '', loaded: true, error: true });
        destroy();
    }

    function getOffset(offset: string) {
        if (offset.includes('vh')) {
            return (parseFloat(offset) / 100) * window.innerHeight;
        }

        if (offset.includes('vw')) {
            return (parseFloat(offset) / 100) * window.innerWidth;
        }

        return parseFloat(offset) || 1;
    }

    function scroll() {
        if(!active) return;

        const elRect = element.getBoundingClientRect();
        const elTop = elRect.top + window.pageYOffset;

        if((elTop - offset) <= window.pageYOffset + window.innerHeight) {
            loadImage();
        }
    }

    function resize() {
        scroll();
    }

    function readyChange() {
        if(document.readyState === 'complete') {
            active = true;
        }
    }
    
    function destroy() {
        window.removeEventListener('scroll', scroll);
        window.removeEventListener('resize', resize);
        document.removeEventListener('readystatechange', readyChange);
    }

    return {
        destroy,
    };
};
