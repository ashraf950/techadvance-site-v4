import React, { useId, useRef } from 'react';
import { useBlob } from './blobShape';

/** Decorative morphing blob filled with a colour or gradient. */
export const Blob = ({ className = '', color = '#2F6FED', color2, seed = 0, amp = 0.08, opacity = 1 }) => {
    const ref = useRef(null);
    const gid = useId().replace(/:/g, '');
    useBlob(ref, { seed, amp, scale: 100 });
    return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden style={{ opacity }}>
            {color2 && (
                <defs>
                    <linearGradient id={`g${gid}`} x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0" stopColor={color} />
                        <stop offset="1" stopColor={color2} />
                    </linearGradient>
                </defs>
            )}
            <path ref={ref} fill={color2 ? `url(#g${gid})` : color} />
        </svg>
    );
};

/** Image clipped to a living, morphing blob. */
export const BlobImage = ({ src, alt, className = '', seed = 1, amp = 0.06 }) => {
    const ref = useRef(null);
    const cid = `clip${useId().replace(/:/g, '')}`;
    useBlob(ref, { seed, amp, base: 0.45 });
    return (
        <div className={`relative ${className}`}>
            <svg width="0" height="0" className="absolute" aria-hidden>
                <defs>
                    <clipPath id={cid} clipPathUnits="objectBoundingBox">
                        <path ref={ref} />
                    </clipPath>
                </defs>
            </svg>
            <img src={src} alt={alt} className="h-full w-full object-cover" style={{ clipPath: `url(#${cid})`, WebkitClipPath: `url(#${cid})` }} />
        </div>
    );
};

export default Blob;
