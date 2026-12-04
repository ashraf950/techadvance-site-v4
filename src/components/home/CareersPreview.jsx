import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import Kicker from '../ui/Kicker';
import SplitText from '../ui/SplitText';
import Button from '../ui/Button';
import { jobs, careersIntro } from '../../data/content';

const colors = ['#2F6FED', '#E07A5F', '#7FA89A', '#12233D', '#2F6FED'];

const CareersPreview = () => {
    const ref = useRef(null);
    const [hover, setHover] = useState(null);
    const x = useSpring(useMotionValue(0), { stiffness: 180, damping: 20 });
    const y = useSpring(useMotionValue(0), { stiffness: 180, damping: 20 });
    const move = (e) => {
        const r = ref.current.getBoundingClientRect();
        x.set(e.clientX - r.left);
        y.set(e.clientY - r.top);
    };
    return (
        <section className="relative py-24 sm:py-36">
            <div className="wrap">
                <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-end">
                    <div>
                        <Kicker>Careers</Kicker>
                        <h2 className="mt-6 text-5xl leading-[1.05] sm:text-6xl"><SplitText inView>{['Thinkers, doers ', <em key="i" className="text-azure">&amp; innovators</em>, ' wanted.']}</SplitText></h2>
                    </div>
                    <p className="text-lg leading-relaxed text-ink-soft">{careersIntro}</p>
                </div>
                <div ref={ref} onMouseMove={move} onMouseLeave={() => setHover(null)} className="relative mt-14 border-t border-ink/15">
                    {jobs.map((j, i) => (
                        <Link
                            key={j.title}
                            to="/careers"
                            onMouseEnter={() => setHover(i)}
                            data-cursor-label="View"
                            className="group relative flex flex-col gap-2 border-b border-ink/15 py-7 sm:flex-row sm:items-center sm:justify-between"
                        >
                            <span className="absolute inset-x-0 bottom-0 h-0 bg-sand transition-all duration-500 group-hover:h-full" />
                            <span className="relative flex items-baseline gap-5">
                                <span className="text-sm text-ink-mute">0{i + 1}</span>
                                <span className="font-serif text-3xl transition-all duration-500 group-hover:translate-x-3 group-hover:italic sm:text-4xl">{j.title}</span>
                            </span>
                            <span className="relative flex items-center gap-6 pl-9 text-sm text-ink-mute sm:pl-0">
                                <span>{j.exp}</span><span>{j.location}</span>
                                <ArrowUpRight className="h-6 w-6 text-ink transition-transform duration-500 group-hover:rotate-45" />
                            </span>
                        </Link>
                    ))}
                    <motion.div style={{ x, y }} className="pointer-events-none absolute left-0 top-0 z-10 hidden lg:block">
                        <AnimatePresence>
                            {hover !== null && (
                                <motion.div
                                    key="card"
                                    initial={{ scale: 0, opacity: 0, rotate: -8 }}
                                    animate={{ scale: 1, opacity: 1, rotate: 4, backgroundColor: colors[hover] }}
                                    exit={{ scale: 0, opacity: 0 }}
                                    transition={{ type: 'spring', stiffness: 220, damping: 20 }}
                                    style={{ translateX: '-50%', translateY: '-115%' }}
                                    className="w-60 rounded-3xl p-5 text-white shadow-lift"
                                >
                                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">{jobs[hover].type} · {jobs[hover].location}</p>
                                    <p className="mt-3 font-serif text-2xl leading-tight">{jobs[hover].title}</p>
                                    <p className="mt-3 text-sm text-white/80">{jobs[hover].exp}</p>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>
                </div>
                <div className="mt-12 flex justify-center"><Button to="/careers" icon={<ArrowUpRight className="h-4 w-4" />}>All open roles</Button></div>
            </div>
        </section>
    );
};

export default CareersPreview;
