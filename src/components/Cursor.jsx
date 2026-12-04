import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

/** Blend-mode cursor: a small dot that inverts what it's over; grows on links and shows labels. */
const Cursor = () => {
    const [enabled] = useState(() => typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches);
    const [mode, setMode] = useState({ grow: false, label: '' });
    const x = useMotionValue(-100);
    const y = useMotionValue(-100);
    const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.4 });
    const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.4 });

    useEffect(() => {
        if (!enabled) return;
        document.documentElement.classList.add('has-cursor');
        const move = (e) => {
            x.set(e.clientX); y.set(e.clientY);
            const t = e.target instanceof Element ? e.target : null;
            const lab = t?.closest('[data-cursor-label]')?.getAttribute('data-cursor-label') || '';
            const grow = !!t?.closest('a, button, [data-cursor="grow"], input, textarea, label');
            setMode((m) => (m.grow === grow && m.label === lab ? m : { grow, label: lab }));
        };
        const leave = () => { x.set(-100); y.set(-100); };
        window.addEventListener('mousemove', move);
        document.addEventListener('mouseleave', leave);
        return () => {
            document.documentElement.classList.remove('has-cursor');
            window.removeEventListener('mousemove', move);
            document.removeEventListener('mouseleave', leave);
        };
    }, [enabled, x, y]);

    if (!enabled) return null;
    const size = mode.label ? 110 : mode.grow ? 64 : 14;
    return (
        <motion.div style={{ x: sx, y: sy }} className="pointer-events-none fixed left-0 top-0 z-[200]" aria-hidden>
            <motion.div
                animate={{ width: size, height: size }}
                transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                style={{ translateX: '-50%', translateY: '-50%' }}
                className={`grid place-items-center rounded-full ${mode.label ? 'bg-coral' : 'bg-white mix-blend-difference'}`}
            >
                {mode.label && <motion.span initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} className="font-serif text-sm italic text-white">{mode.label}</motion.span>}
            </motion.div>
        </motion.div>
    );
};

export default Cursor;
