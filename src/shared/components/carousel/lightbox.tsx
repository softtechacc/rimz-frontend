import { useRef } from "react";
import Lightbox from "yet-another-react-lightbox";
import Fullscreen from "yet-another-react-lightbox/plugins/fullscreen";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import Counter from "yet-another-react-lightbox/plugins/counter";
import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/counter.css";
import "yet-another-react-lightbox/plugins/counter.css";

interface Props {
    images: string[];
    open: boolean;
    onClose: () => void;
}

export const SliderLightBox: React.FC<Props> = ({
    images,
    onClose,
    open
}) => {
    const fullscreenRef = useRef(null);
    const zoomRef = useRef(null);

    return (
        <Lightbox 
            plugins={[Fullscreen, Zoom, Counter]}
            fullscreen={{ ref: fullscreenRef }}
            zoom={{ ref: zoomRef }}
            open={open}
            close={onClose}
            slides={images.map((src) => ({ src }))}
        />
    );
};