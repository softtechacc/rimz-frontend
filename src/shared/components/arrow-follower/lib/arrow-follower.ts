import { lerp } from 'shared/lib/utils/lerp';

export const arrowFollower = (container: HTMLElement, element: HTMLElement) => {
    const position = { 
        x: 0, 
        y: 0, 
        cX: 0, 
        cY: 0, 
        opacity: 0, 
        cOpacity: 0,
        scale: 0,
        cScale: 0 
    };
    const elCoords = { width: 0, height: 0, centerX: 0, centerY: 0 };
    let raf = -1;

    const getPosition = (clientX: number, clientY: number) => {
        const coords = container.getBoundingClientRect();

        return {
            x: Math.max(0, Math.min(clientX - coords.left, container.offsetWidth)),
            y: Math.max(0, Math.min(clientY - coords.top, container.offsetHeight))
        }
    }

    const draw = () => {
        element.style.transform = `translate3d(
            ${position.cX - elCoords.centerX}px, 
            ${position.cY - elCoords.centerY}px, 
        0) scale(${position.cScale})`;

        element.style.opacity = position.cOpacity.toString();
    };

    const update = () => {
        position.cX = lerp(position.cX, position.x, 0.05);
        position.cY = lerp(position.cY, position.y, 0.05);
        position.cOpacity = lerp(position.cOpacity, position.opacity, 0.1)
        position.cScale = lerp(position.cScale, position.scale, 0.1);
    }

    const tick = () => {
        update();
        draw();
        
        raf = requestAnimationFrame(tick);
    };

    const onResize = () => {
        elCoords.width = element.offsetWidth;
        elCoords.height = element.offsetHeight;
        elCoords.centerX = element.offsetWidth / 2;
        elCoords.centerY = element.offsetHeight / 2;
    };

    const onMouseEnter = (ev: MouseEvent) => {
        const pos = getPosition(ev.clientX, ev.clientY);
        position.x = pos.x;
        position.y = pos.y;
        position.opacity = 1;
        position.scale = 1;
    };

    const onMouseMove = (ev: MouseEvent) => {
        const pos = getPosition(ev.clientX, ev.clientY);
        position.x = pos.x;
        position.y = pos.y;
    };

    const onMouseLeave = (ev: MouseEvent) => {
        const pos = getPosition(ev.clientX, ev.clientY);
        position.x = pos.x;
        position.y = pos.y;
        position.opacity = 0;
        position.scale = 0;
    };

    const onScroll = () => {
        update();
        draw();
    }

    const init = () => {
        onResize();
        requestAnimationFrame(tick);

        window.addEventListener("resize", onResize);
        window.addEventListener("scroll", onScroll);
        container.addEventListener("mouseenter", onMouseEnter);
        container.addEventListener("mousemove", onMouseMove);
        container.addEventListener("mouseleave", onMouseLeave);
    }

    const destroy = () => {
        cancelAnimationFrame(raf);

        window.removeEventListener("resize", onResize);
        window.removeEventListener("scroll", onScroll);
        container.removeEventListener("mouseenter", onMouseEnter);
        container.removeEventListener("mousemove", onMouseMove);
        container.removeEventListener("mouseleave", onMouseLeave);
    }

    init();

    return { destroy };
};
