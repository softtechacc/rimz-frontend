interface Coords {
    x: number;
    y: number;
}

interface Params {
    onMouseEnter?: (coords: Coords, event: MouseEvent) => void; 
    onMouseLeave?: (coords: Coords, event: MouseEvent) => void; 
    onMouseMove?: (coords: Coords, event: MouseEvent) => void; 
}

export const mouseMover = (container: HTMLElement, params: Params = {}) => {
    let coords = { x: 0, y: 0 };

    const getPosition = (clientX: number, clientY: number) => {
        const coords = container.getBoundingClientRect();

        return {
            x: Math.max(0, Math.min(clientX - coords.left, container.offsetWidth)),
            y: Math.max(0, Math.min(clientY - coords.top, container.offsetHeight))
        }
    }

    const onMouseEnter = (ev: MouseEvent) => {
        const pos = getPosition(ev.clientX, ev.clientY);
        coords.x = pos.x;
        coords.y = pos.y;
        
        params.onMouseEnter?.(coords, ev);
    };

    const onMouseMove = (ev: MouseEvent) => {
        const pos = getPosition(ev.clientX, ev.clientY);
        coords.x = pos.x;
        coords.y = pos.y;
        
        params.onMouseMove?.(coords, ev);
    };

    const onMouseLeave = (ev: MouseEvent) => {
        const pos = getPosition(ev.clientX, ev.clientY);
        coords.x = pos.x;
        coords.y = pos.y;
        
        params.onMouseLeave?.(coords, ev);
    };

    const init = () => {
        container.addEventListener("mouseenter", onMouseEnter);
        container.addEventListener("mousemove", onMouseMove);
        container.addEventListener("mouseleave", onMouseLeave);
    }

    const destroy = () => {
        container.removeEventListener("mouseenter", onMouseEnter);
        container.removeEventListener("mousemove", onMouseMove);
        container.removeEventListener("mouseleave", onMouseLeave);
    }

    init();

    return { destroy };
}