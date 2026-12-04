import React, { useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import Kicker from '../ui/Kicker';
import { Blob } from '../ui/Blob';
import { vision, tones } from '../../data/content';
import { ease } from '../../lib/motion';

/** Pinned scrollytelling: the three vision pillars change as you scroll. */
const VisionStory = () => {
    const ref = useRef(null);
    const [active, setActive] = useState(0);
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
    useMotionValueEvent(scrollYProgress, 'change', (v) => {
        const i = Math.min(vision.pillars.length - 1, Math.max(0, Math.floor(v * vision.pillars.length)));
        setActive((a) => (a === i ? a : i));
    });
    const p = vision.pillars[active];
    const t = tones[p.color];

    return (
        <section ref={ref} className="relative bg-sand" style={{ height: `${vision.pillars.length * 100 + 40}vh` }}>
            <div className="sticky top-0 flex h-screen items-center overflow-hidden">
                <div className="wrap grid w-full items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
                    <div>
                        <Kicker>Our vision</Kicker>
                        <p className="mt-5 max-w-xl font-serif text-xl italic leading-snug text-ink-soft sm:text-2xl">{vision.lead}</p>

                        <div className="mt-10 min-h-[320px]">
                            <AnimatePresence mode="wait">
                                <motion.div key={active} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -40 }} transition={{ duration: 0.6, ease }}>
                                    <p className={`font-serif text-7xl ${t.text}`}>0{active + 1}</p>
                                    <h3 className="mt-3 text-4xl leading-tight sm:text-5xl">{p.title}</h3>
                                    <p className="mt-5 max-w-xl leading-relaxed text-ink-soft">{p.body}</p>
                                    <div className="mt-6 flex flex-wrap gap-2">
                                        {p.tags.map((tag, i) => (
                                            <motion.span key={tag} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.25 + i * 0.07 }} className={`rounded-full px-4 py-1.5 text-sm font-medium ${t.soft} ${t.text}`}>{tag}</motion.span>
                                        ))}
                                    </div>
                                </motion.div>
                            </AnimatePresence>
                        </div>

                        <div className="mt-8 flex gap-3">
                            {vision.pillars.map((pl, i) => (
                                <div key={pl.title} className="h-1 w-16 overflow-hidden rounded-full bg-ink/10">
                                    <motion.div animate={{ width: i <= active ? '100%' : '0%' }} transition={{ duration: 0.6, ease }} className={`h-full ${tones[pl.color].bg}`} />
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="relative mx-auto hidden aspect-square w-full max-w-[520px] lg:block">
                        <AnimatePresence>
                            <motion.div key={active} initial={{ opacity: 0, scale: 0.7, rotate: -30 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} exit={{ opacity: 0, scale: 1.15, rotate: 30 }} transition={{ duration: 0.9, ease }} className="absolute inset-0">
                                <Blob className="h-full w-full" color={t.hex} color2="#12233D" seed={active * 3} amp={0.09} opacity={0.9} />
                            </motion.div>
                        </AnimatePresence>
                        <div className="absolute inset-[14%] rounded-full border border-dashed border-ivory/50 animate-spin-slow" />
                        <div className="absolute inset-0 grid place-items-center">
                            <AnimatePresence mode="wait">
                                <motion.div key={active} initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} exit={{ scale: 0, rotate: 90 }} transition={{ type: 'spring', stiffness: 140, damping: 14 }} className="grid h-36 w-36 place-items-center rounded-full bg-ivory shadow-lift">
                                    <p.icon className={`h-16 w-16 ${t.text}`} strokeWidth={1.3} />
                                </motion.div>
                            </AnimatePresence>
                        </div>
                        <p className="absolute -bottom-12 left-0 right-0 text-center font-serif text-lg italic text-ink-soft">{p.short}</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default VisionStory;
