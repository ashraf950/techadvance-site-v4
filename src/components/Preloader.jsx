import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Blob } from './ui/Blob';
import { easeInOut, ease } from '../lib/motion';

const words = ['Empowering', 'Businesses', 'with', 'Innovation', 'and', 'Talent.'];

/** Once per session: tagline words + morphing blob, then a curved curtain lifts. */
const Preloader = () => {
    const [show, setShow] = useState(() => {
        try { return !sessionStorage.getItem('tags-v4'); } catch { return true; }
    });
    const [pct, setPct] = useState(0);

    useEffect(() => {
        if (!show) return;
        document.body.style.overflow = 'hidden';
        const start = performance.now();
        let raf;
        const tick = (now) => {
            const p = Math.min(1, (now - start) / 2300);
            setPct(Math.round((1 - Math.pow(1 - p, 2)) * 100));
            if (p < 1) raf = requestAnimationFrame(tick);
            else setTimeout(() => {
                setShow(false);
                try { sessionStorage.setItem('tags-v4', '1'); } catch { /* ignore */ }
                document.body.style.overflow = '';
            }, 200);
        };
        raf = requestAnimationFrame(tick);
        return () => { cancelAnimationFrame(raf); document.body.style.overflow = ''; };
    }, [show]);

    return (
        <AnimatePresence>
            {show && (
                <motion.div key="pre" exit={{ y: '-100%' }} transition={{ duration: 1.1, ease: easeInOut }} className="fixed inset-0 z-[150] bg-ink text-ivory">
                    <Blob className="absolute left-1/2 top-1/2 h-[70vmin] w-[70vmin] -translate-x-1/2 -translate-y-1/2" color="#2F6FED" color2="#E07A5F" seed={2} amp={0.1} opacity={0.35} />
                    <div className="relative flex h-full flex-col items-center justify-center px-6 text-center">
                        <p className="max-w-3xl font-serif text-4xl leading-tight sm:text-6xl">
                            {words.map((w, i) => (
                                <span key={w} className="inline-block overflow-hidden pb-1 align-top">
                                    <motion.span initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ delay: 0.2 + i * 0.14, duration: 0.8, ease }} className={`mr-[0.25em] inline-block ${w === 'Innovation' || w === 'Talent.' ? 'italic text-coral' : ''}`}>
                                        {w}
                                    </motion.span>
                                </span>
                            ))}
                        </p>
                    </div>
                    <div className="absolute bottom-8 left-6 right-6 flex items-end justify-between sm:left-10 sm:right-10">
                        <span className="text-xs font-semibold uppercase tracking-[0.3em] text-ivory/50">Tech Advance Global Solutions</span>
                        <span className="font-serif text-6xl tabular-nums sm:text-8xl">{pct}<span className="text-coral">%</span></span>
                    </div>
                    <svg className="absolute left-0 top-full h-[14vh] w-full" viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden>
                        <path d="M0 0 Q50 10 100 0 Z" fill="#12233D" />
                    </svg>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default Preloader;
