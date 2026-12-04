import React, { useRef } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight, Brain, Sparkles } from 'lucide-react';
import Button from '../ui/Button';
import SplitText from '../ui/SplitText';
import Counter from '../ui/Counter';
import { Blob, BlobImage } from '../ui/Blob';
import mark from '../../assets/logo-mark.png';
import { ease } from '../../lib/motion';

const TEAM = 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1400&auto=format&fit=crop';

const Circled = ({ children, delay = 1.2 }) => (
    <span className="relative inline-block">
        <span className="relative z-10 italic text-azure">{children}</span>
        <svg viewBox="0 0 300 110" className="pointer-events-none absolute -left-[8%] -top-[18%] h-[136%] w-[116%]" fill="none" aria-hidden>
            <motion.path
                d="M150 8C70 6 8 30 10 58c2 30 80 46 160 44 70-2 122-22 120-48C288 26 222 6 140 12 100 15 70 22 52 30"
                stroke="#2F6FED" strokeWidth="3" strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 0.55 }}
                transition={{ delay, duration: 1.4, ease: [0.65, 0, 0.35, 1] }}
            />
        </svg>
    </span>
);

const Underlined = ({ children, delay = 1.8 }) => (
    <span className="relative inline-block">
        <span className="relative z-10 italic text-coral">{children}</span>
        <svg viewBox="0 0 300 30" preserveAspectRatio="none" className="pointer-events-none absolute -bottom-1 left-0 h-[0.3em] w-full" fill="none" aria-hidden>
            <motion.path d="M4 20C60 8 120 6 170 12s90 10 126 2" stroke="#E07A5F" strokeWidth="6" strokeLinecap="round"
                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay, duration: 1, ease: [0.65, 0, 0.35, 1] }} />
        </svg>
    </span>
);

const Hero = () => {
    const ref = useRef(null);
    const mx = useSpring(useMotionValue(0), { stiffness: 60, damping: 18 });
    const my = useSpring(useMotionValue(0), { stiffness: 60, damping: 18 });
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
    const imgY = useTransform(scrollYProgress, [0, 1], [0, 120]);
    const textY = useTransform(scrollYProgress, [0, 1], [0, 60]);
    const l1x = useTransform(mx, (v) => v * 24), l1y = useTransform(my, (v) => v * 24);
    const l2x = useTransform(mx, (v) => v * -40), l2y = useTransform(my, (v) => v * -40);
    const l3x = useTransform(mx, (v) => v * 60), l3y = useTransform(my, (v) => v * 50);

    const onMove = (e) => {
        const r = ref.current.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
    };

    return (
        <section ref={ref} onMouseMove={onMove} className="relative overflow-hidden pb-20 pt-32 sm:pt-40 lg:min-h-[100svh]">
            <Blob className="absolute -left-40 top-10 h-[520px] w-[520px]" color="#D4E3FD" opacity={0.55} seed={4} />
            <Blob className="absolute -right-32 bottom-0 h-[460px] w-[460px]" color="#F8DCD3" opacity={0.6} seed={9} />

            <div className="wrap relative grid items-center gap-14 lg:grid-cols-[1.15fr_1fr]">
                <motion.div style={{ y: textY }}>
                    <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }} className="kicker">
                        <span className="h-px w-10 bg-coral" /> IT solutions · Product engineering · Talent
                    </motion.p>
                    <h1 className="mt-7 text-[50px] font-normal leading-[1.02] sm:text-[72px] lg:text-[88px]">
                        <SplitText delay={0.2} stagger={0.08}>Empowering businesses with</SplitText>{' '}
                        <motion.span initial={{ opacity: 0, y: 40, filter: 'blur(8px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ delay: 0.65, duration: 0.9, ease }} className="inline-block">
                            <Circled>innovation</Circled>
                        </motion.span>{' '}
                        <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.85 }}>&amp;</motion.span>{' '}
                        <motion.span initial={{ opacity: 0, y: 40, filter: 'blur(8px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ delay: 0.95, duration: 0.9, ease }} className="inline-block">
                            <Underlined>talent.</Underlined>
                        </motion.span>
                    </h1>
                    <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: 0.9, ease }} className="mt-8 max-w-xl text-lg leading-relaxed text-ink-soft sm:text-xl">
                        A dynamic IT company building scalable, future-ready products, offering expert consulting, and connecting you with the specialised talent you need to grow.
                    </motion.p>
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.15, duration: 0.9, ease }} className="mt-10 flex flex-wrap gap-3">
                        <Button to="/services" size="lg" icon={<ArrowUpRight className="h-5 w-5" />}>Explore services</Button>
                        <Button to="/services#talent" size="lg" variant="ghost">Hire talent</Button>
                    </motion.div>
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5, duration: 1 }} className="mt-14 flex gap-10 border-t border-line pt-8">
                        {[[6, 'Core services'], [3, 'Strategic pillars'], [2, 'Countries']].map(([n, l]) => (
                            <div key={l}>
                                <Counter to={n} className="font-serif text-5xl" />
                                <p className="mt-1 text-sm text-ink-mute">{l}</p>
                            </div>
                        ))}
                    </motion.div>
                </motion.div>

                <motion.div style={{ y: imgY }} className="relative mx-auto w-full max-w-[560px]">
                    <motion.div initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 1.4, delay: 0.3, ease }} className="relative aspect-square">
                        <motion.div style={{ x: l2x, y: l2y }} className="absolute inset-[-6%]">
                            <Blob className="h-full w-full" color="#2F6FED" color2="#7FA89A" opacity={0.9} seed={7} amp={0.07} />
                        </motion.div>
                        <motion.div style={{ x: l1x, y: l1y }} className="absolute inset-0">
                            <BlobImage src={TEAM} alt="The Tech Advance team collaborating" className="h-full w-full" seed={1.5} />
                        </motion.div>
                    </motion.div>

                    {/* rotating badge */}
                    <motion.div style={{ x: l3x, y: l3y }} initial={{ scale: 0, rotate: -120 }} animate={{ scale: 1, rotate: 0 }} transition={{ delay: 1.2, type: 'spring', stiffness: 90, damping: 14 }} className="absolute -left-6 bottom-6 sm:-left-10">
                        <div className="relative grid h-32 w-32 place-items-center rounded-full bg-ivory shadow-lift sm:h-36 sm:w-36">
                            <svg viewBox="0 0 200 200" className="absolute inset-0 animate-spin-slow">
                                <defs><path id="hb" d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0" /></defs>
                                <text className="fill-ink text-[15px] font-semibold uppercase tracking-[0.3em]"><textPath href="#hb">Innovation · Talent · Growth ·</textPath></text>
                            </svg>
                            <img src={mark} alt="" className="h-12 w-12" />
                        </div>
                    </motion.div>

                    {/* floating cards */}
                    <motion.div style={{ x: l3x, y: l1y }} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.5, duration: 0.9, ease }} className="absolute -right-2 top-8 sm:-right-8">
                        <div className="flex animate-float items-center gap-3 rounded-2xl bg-white/90 p-3 pr-5 shadow-lift backdrop-blur">
                            <span className="grid h-11 w-11 place-items-center rounded-xl bg-azure text-white"><Brain className="h-5 w-5" /></span>
                            <div><p className="text-sm font-semibold">AI-driven solutions</p><p className="text-xs text-ink-mute">Intelligent by design</p></div>
                        </div>
                    </motion.div>
                    <motion.div style={{ x: l2x, y: l3y }} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.8, duration: 0.9, ease }} className="absolute -bottom-4 right-4 sm:right-10">
                        <div className="flex animate-float items-center gap-3 rounded-2xl bg-ink p-3 pr-5 text-ivory shadow-lift" style={{ animationDelay: '-3s' }}>
                            <div className="flex -space-x-2">
                                {['bg-coral', 'bg-azure', 'bg-sage'].map((c, i) => <span key={c} className={`grid h-9 w-9 place-items-center rounded-full border-2 border-ink text-[10px] font-bold ${c}`}>{['DEV', 'ARC', 'BA'][i]}</span>)}
                            </div>
                            <div><p className="text-sm font-semibold">Talent on demand</p><p className="flex items-center gap-1 text-xs text-ivory/60"><Sparkles className="h-3 w-3" /> Developers · Architects · Analysts</p></div>
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
