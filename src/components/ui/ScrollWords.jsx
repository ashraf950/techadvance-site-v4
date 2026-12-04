import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const W = ({ children, p, r, accent }) => {
    const o = useTransform(p, r, [0.15, 1]);
    const b = useTransform(p, r, [4, 0]);
    const filter = useTransform(b, (v) => `blur(${v}px)`);
    return <motion.span style={{ opacity: o, filter }} className={`mr-[0.25em] inline-block ${accent ? 'italic text-coral' : ''}`}>{children}</motion.span>;
};

/** Words fade + un-blur as the paragraph scrolls through. Words wrapped in *asterisks* are accented. */
const ScrollWords = ({ text, className = '' }) => {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] });
    const words = text.split(' ');
    return (
        <p ref={ref} className={className}>
            {words.map((w, i) => {
                const accent = /^\*.*\*[.,—]?$/.test(w);
                const clean = accent ? w.replace(/\*/g, '') : w;
                return <W key={i} p={scrollYProgress} r={[i / words.length, (i + 1) / words.length]} accent={accent}>{clean}</W>;
            })}
        </p>
    );
};

export default ScrollWords;
