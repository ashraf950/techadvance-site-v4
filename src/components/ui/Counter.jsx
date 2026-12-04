import React, { useEffect, useRef } from 'react';
import { animate, useInView } from 'framer-motion';

const Counter = ({ to, suffix = '', duration = 1.8, className = '' }) => {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: '-40px' });
    useEffect(() => {
        if (!inView || !ref.current) return;
        const c = animate(0, to, {
            duration,
            ease: [0.22, 1, 0.36, 1],
            onUpdate: (v) => { if (ref.current) ref.current.textContent = `${Math.round(v)}${suffix}`; },
        });
        return () => c.stop();
    }, [inView, to, suffix, duration]);
    return <span ref={ref} className={className}>0{suffix}</span>;
};

export default Counter;
