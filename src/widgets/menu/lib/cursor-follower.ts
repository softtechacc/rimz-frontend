import { lerp } from 'shared/lib/utils/lerp';
import { mouseMover } from 'shared/lib/utils/mouse-mover';

export const cursorFollower = (
    container: HTMLElement,
    trigger: HTMLElement
) => {
    const current = { x: 0, y: 0, opacity: 0 };
    const coords = { x: 0, y: 0, opacity: 0 };
    const triggerCoords = { centerX: 0, centerY: 0 };
    let raf = -1;
    let inContainer = false;

    const getTriggerCoords = () => {
        const coords = trigger.getBoundingClientRect();
        triggerCoords.centerX = coords.width / 2;
        triggerCoords.centerY = coords.height / 2;
    };

    const draw = () => {
        trigger.style.transform = `translate(${current.x - triggerCoords.centerX}px, ${current.y - triggerCoords.centerY}px)`;
        trigger.style.opacity = current.opacity.toString();
    };

    const update = () => {
        current.x = lerp(current.x, coords.x, 0.15);
        current.y = lerp(current.y, coords.y, 0.15);
        current.opacity = lerp(
            +current.opacity.toFixed(4),
            +coords.opacity.toFixed(4),
            0.1
        );
    };

    const tick = () => {
        update();
        draw();

        if(!inContainer && current.opacity < 0.01) {
            current.opacity = 0;
            draw();
        } else {
            raf = requestAnimationFrame(tick);
        }
    };

    const mm = mouseMover(container, {
        onMouseEnter(evCoords) {
            raf = requestAnimationFrame(tick);
            coords.x = current.x = evCoords.x;
            coords.y = current.y = evCoords.y;
            coords.opacity = 1;
            inContainer = true;
        },
        onMouseLeave(evCoords) {
            coords.x = evCoords.x;
            coords.y = evCoords.y;
            coords.opacity = 0;
            inContainer = false;
        },
        onMouseMove(evCoords, event) {
            coords.x = evCoords.x;
            coords.y = evCoords.y;

            if((event.target as HTMLElement).tagName === "SPAN") {
                coords.opacity = 0
            } else {
                coords.opacity = 1;
            }
        },
    });

    const init = () => {
        getTriggerCoords();
        update();
        raf = requestAnimationFrame(tick);
    };

    init();

    const destroy = () => {
        cancelAnimationFrame(raf);
        mm.destroy();
    };

    return { destroy };
};
