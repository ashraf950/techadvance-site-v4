import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { vision } from '../../data/content';

/** Two giant lines of type sliding in opposite directions with scroll. */
const Manifesto = () => {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
    const x1 = useTransform(scrollYProgress, [0, 1], ['10%', '-45%']);
    const x2 = useTransform(scrollYProgress, [0, 1], ['-50%', '5%']);
    return (
        <section ref={ref} className="relative overflow-hidden py-24 sm:py-32">
            <motion.p style={{ x: x1 }} className="whitespace-nowrap font-serif text-[16vw] leading-[0.95] text-ink lg:text-[12vw]">
                Not just to adapt <span className="italic text-azure">to change</span> —
            </motion.p>
            <motion.p style={{ x: x2 }} className="whitespace-nowrap font-serif text-[16vw] leading-[0.95] lg:text-[12vw]">
                <span className="text-stroke">but to</span> <span className="italic text-coral">lead it.</span> <span className="text-stroke">Lead it.</span>
            </motion.p>
            <div className="wrap mt-16">
                <p className="mx-auto max-w-3xl text-center text-lg leading-relaxed text-ink-soft sm:text-xl">{vision.closing}</p>
            </div>
        </section>
    );
};

export default Manifesto;
