import { useState } from 'react';
import { createPortal } from 'react-dom';

interface ZoomableImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
}

export default function ZoomableImage(props: ZoomableImageProps) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <img 
                loading="lazy"
                decoding="async"
                {...props} 
                className={`${props.className || ''} clickable-image`} 
                onClick={(e) => {
                    setIsOpen(true);
                    if (props.onClick) props.onClick(e);
                }} 
            />
            
            {isOpen && createPortal(
                <div className="image-modal-overlay" onClick={() => setIsOpen(false)}>
                    <div className="image-modal-content" onClick={(e) => e.stopPropagation()}>
                        <button className="image-modal-close" onClick={() => setIsOpen(false)}>&times;</button>
                        <img src={props.src} alt={props.alt || "Fullscreen"} />
                    </div>
                </div>,
                document.body
            )}
        </>
    );
}
