interface Props {
    transformStep?: number;
}

export const create360View = (element: HTMLElement, props: Props = {}) => {
    let images: HTMLImageElement[];
    let transform = 0;
    let active = false;

    let pos = { sX: 0, cX: 0 };

    let options = {
        step: props.transformStep || 10,
    };

    const getCoords = () => {
        const coords = element.getBoundingClientRect();
        return { left: coords.left + window.pageXOffset };
    };

    const onMouseMove = (ev: MouseEvent) => {
        if (active) {
            pos.cX = ev.clientX - getCoords().left;
            update();
        }
    };

    const onMouseDown = (ev: MouseEvent) => {
        let left = ev.clientX - getCoords().left;
        pos.sX = pos.cX = left;

        active = true;

        update();
    };

    const onMouseUp = (ev: MouseEvent) => {
        active = false;

        transform += pos.cX - pos.sX;
        pos.cX = pos.sX = 0;

        update();
    };

    const onTouchStart = (ev: TouchEvent) => {
        let left = ev.touches[0].clientX - getCoords().left;
        pos.sX = pos.cX = left;

        active = true;

        update();
    }

    const onTouchEnd = (ev: TouchEvent) => {
        active = false;

        transform += pos.cX - pos.sX;
        pos.cX = pos.sX = 0;

        update();
    }

    const onTouchMove = (ev: TouchEvent) => {
        if (active) {
            pos.cX = ev.touches[0].clientX - getCoords().left;
            update();
        }
    }

    const update = () => {
        let currentIndex =
            Math.floor((transform + (pos.cX - pos.sX)) / options.step) %
            images.length;

        if (currentIndex < 0) {
            currentIndex = images.length - Math.abs(currentIndex);
        }

        images.forEach(
            (img, id) => (img.style.opacity = `${id === currentIndex ? 1 : 0}`)
        );
    };

    const initHandlers = () => {
        document.addEventListener('mousemove', onMouseMove);
        document.addEventListener('mouseleave', onMouseUp);
        document.addEventListener('mouseup', onMouseUp);
        element.addEventListener('mousedown', onMouseDown);

        element.addEventListener('touchstart', onTouchStart);
        element.addEventListener('touchend', onTouchEnd);
        document.addEventListener('touchmove', onTouchMove);
    };

    const destroyHandlers = () => {
        document.removeEventListener('mousemove', onMouseMove);
        document.removeEventListener('mouseleave', onMouseUp);
        document.removeEventListener('mouseup', onMouseUp);
        element.removeEventListener('mousedown', onMouseDown);

        element.removeEventListener('touchstart', onTouchStart);
        element.removeEventListener('touchend', onTouchEnd);
        document.removeEventListener('touchmove', onTouchMove);
    };

    const init = () => {
        images = Array.from(element.querySelectorAll('img'));
        update();
        initHandlers();
    };

    const destroy = () => {
        destroyHandlers();
    };

    init();

    return {
        init,
        destroy,
    };
};
