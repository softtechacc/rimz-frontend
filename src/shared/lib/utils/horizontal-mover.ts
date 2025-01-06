interface Props {
    mobile?: boolean;
    scroll?: boolean;
}

export const horizontalMover = (element: HTMLElement, props: Props = {}) => {
    const params = Object.assign(
        {
            mobile: false,
            scroll: false,
        },
        props
    );

    const pos = { x: 0, sx: 0, cx: 0 };

    let enabled = false;

    const getMaxTransform = () => element.scrollWidth - element.offsetWidth;

    const scrollTo = (px: number) => {
        pos.x = px;
        draw();
    };

    const onWheel = (ev: WheelEvent) => {
        const max = getMaxTransform();

        if ((pos.x < max && ev.deltaY > 0) || (pos.x !== 0 && ev.deltaY < 0)) {
            ev.preventDefault();

            const sign = ev.deltaY / Math.abs(ev.deltaY);
            pos.x = pos.cx = pos.cx + Math.min(50, Math.abs(ev.deltaY)) * sign;

            draw();
        }
    };

    const onTouchStart = (ev: TouchEvent) => {
        enabled = true;
        pos.sx = ev.touches[0].clientX;
    };

    const onTouchMove = (ev: TouchEvent) => {
        if (!enabled) return;

        pos.x = pos.cx + (pos.sx - ev.touches[0].clientX);

        draw();
    };

    const onTouchEnd = (ev: TouchEvent) => {
        enabled = false;

        pos.cx = pos.x;

        draw();
    };

    const onMouseDown = (ev: MouseEvent) => {
        enabled = true;
        pos.sx = ev.clientX;
    };

    const onMouseUp = () => {
        enabled = false;

        pos.cx = pos.x;

        draw();
    };

    const onMouseMove = (ev: MouseEvent) => {
        if (!enabled) return;

        pos.x = pos.cx + (pos.sx - ev.clientX);

        draw();
    };

    const draw = () => {
        const maxTransform = element.scrollWidth - element.offsetWidth;
        pos.x = Math.max(0, Math.min(maxTransform, pos.x));
        pos.cx = Math.max(0, Math.min(maxTransform, pos.cx));
        element.scrollLeft = pos.x;
    };

    const init = () => {
        if (params.scroll) {
            element.addEventListener('wheel', onWheel, { passive: false });
        }
        element.addEventListener('touchstart', onTouchStart);
        element.addEventListener('mousedown', onMouseDown);
        document.addEventListener('touchmove', onTouchMove);
        document.addEventListener('touchend', onTouchEnd);
        document.addEventListener('mousemove', onMouseMove);
        document.addEventListener('mouseup', onMouseUp);
    };

    init();

    return {
        destroy() {
            const opts: AddEventListenerOptions & EventListenerOptions = { passive: true };
            if (params.scroll) {
                element.removeEventListener('wheel', onWheel, opts);
            }
            element.removeEventListener('touchstart', onTouchStart);
            element.removeEventListener('mousedown', onMouseDown);
            document.removeEventListener('touchmove', onTouchMove);
            document.removeEventListener('touchend', onTouchEnd);
            document.removeEventListener('mousemove', onMouseMove);
            document.removeEventListener('mouseup', onMouseUp);
        },
        scrollTo,
    };
};
