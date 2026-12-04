import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import Kicker from '../ui/Kicker';
import SplitText from '../ui/SplitText';
import Button from '../ui/Button';
import mark from '../../assets/logo-mark.png';
import { talentRoles, vision } from '../../data/content';

const C = { x: 50, y: 50 };
const nodes = talentRoles.map((r, i) => {
    const a = (i / talentRoles.length) * Math.PI * 2 - Math.PI / 2;
    const rr = i % 2 ? 36 : 43;
    return { r, x: C.x + Math.cos(a) * rr, y: C.y + Math.sin(a) * rr * 0.92 };
});
const chip = ['bg-white text-ink', 'bg-azure text-white', 'bg-white text-ink', 'bg-coral text-white', 'bg-white text-ink', 'bg-sage-600 text-white', 'bg-white text-ink', 'bg-ink text-ivory'];

const Constellation = () => {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: '-80px' });
    return (
        <div ref={ref} className="relative mx-auto aspect-square w-full max-w-[560px]">
            <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden>
                <circle cx="50" cy="50" r="40" fill="none" stroke="#E6DCCB" strokeWidth="0.25" strokeDasharray="1 1.5" />
                <circle cx="50" cy="50" r="24" fill="none" stroke="#E6DCCB" strokeWidth="0.25" />
                {nodes.map((n, i) => (
                    <g key={n.r}>
                        <motion.line x1={C.x} y1={C.y} x2={n.x} y2={n.y} stroke="#12233D" strokeOpacity="0.18" strokeWidth="0.3"
                            initial={{ pathLength: 0 }} animate={inView ? { pathLength: 1 } : {}} transition={{ delay: 0.3 + i * 0.08, duration: 0.8 }} />
                        {nodes[(i + 1) % nodes.length] && (
                            <motion.line x1={n.x} y1={n.y} x2={nodes[(i + 1) % nodes.length].x} y2={nodes[(i + 1) % nodes.length].y} stroke="#E07A5F" strokeOpacity="0.25" strokeWidth="0.25"
                                initial={{ pathLength: 0 }} animate={inView ? { pathLength: 1 } : {}} transition={{ delay: 1 + i * 0.08, duration: 0.8 }} />
                        )}
                        {inView && (
                            <motion.circle r="0.8" fill={i % 2 ? '#E07A5F' : '#2F6FED'}
                                initial={{ cx: C.x, cy: C.y, opacity: 0 }}
                                animate={{ cx: [C.x, n.x], cy: [C.y, n.y], opacity: [0, 1, 0] }}
                                transition={{ duration: 2.2, delay: 1.2 + i * 0.35, repeat: Infinity, repeatDelay: 1.5, ease: 'easeInOut' }} />
                        )}
                    </g>
                ))}
            </svg>

            <motion.div initial={{ scale: 0 }} animate={inView ? { scale: 1 } : {}} transition={{ type: 'spring', stiffness: 120, damping: 12 }} className="absolute left-1/2 top-1/2 grid h-24 w-24 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white shadow-lift">
                <span className="absolute inset-0 animate-ring rounded-full bg-azure/30" />
                <img src={mark} alt="" className="relative h-12 w-12" />
            </motion.div>

            {nodes.map((n, i) => (
                <div key={n.r} className="absolute" style={{ left: `${n.x}%`, top: `${n.y}%`, transform: 'translate(-50%, -50%)' }}>
                    <motion.span
                        initial={{ opacity: 0, scale: 0.4 }}
                        animate={inView ? { opacity: 1, scale: 1, y: [0, i % 2 ? -6 : 6, 0] } : {}}
                        transition={{ opacity: { delay: 0.5 + i * 0.08 }, scale: { delay: 0.5 + i * 0.08, type: 'spring' }, y: { duration: 3 + (i % 3), repeat: Infinity, ease: 'easeInOut' } }}
                        className={`block whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold shadow-soft ${chip[i]}`}
                    >
                        {n.r}
                    </motion.span>
                </div>
            ))}
        </div>
    );
};

const TalentConstellation = () => {
    const pillar = vision.pillars[2];
    return (
        <section id="talent" className="relative overflow-hidden bg-sand py-24 sm:py-36">
            <div className="wrap grid items-center gap-16 lg:grid-cols-[1fr_1.1fr]">
                <div>
                    <Kicker>Talent empowerment</Kicker>
                    <h2 className="mt-6 text-5xl leading-[1.05] sm:text-6xl"><SplitText inView>{['The right ', <em key="t" className="text-coral">talent</em>, ' is the foundation of every transformation.']}</SplitText></h2>
                    <p className="mt-6 text-lg leading-relaxed text-ink-soft">{pillar.body}</p>
                    <div className="mt-8 flex flex-wrap gap-2">
                        {pillar.tags.map((t) => <span key={t} className="rounded-full border border-ink/15 px-4 py-2 text-sm font-medium">{t}</span>)}
                    </div>
                    <div className="mt-10"><Button to="/contact" icon={<ArrowUpRight className="h-4 w-4" />}>Find your experts</Button></div>
                </div>
                <Constellation />
            </div>
        </section>
    );
};

export default TalentConstellation;
