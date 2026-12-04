import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Palette, Cpu, HeartHandshake, ArrowUpRight } from 'lucide-react';
import Kicker from '../ui/Kicker';
import ScrollWords from '../ui/ScrollWords';
import Button from '../ui/Button';
import { about } from '../../data/content';

const IMG = 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=1400&auto=format&fit=crop';
const icons = [Palette, Cpu, HeartHandshake];
const tints = ['bg-azure-50 text-azure', 'bg-coral-50 text-coral-600', 'bg-sage-50 text-sage-600'];

const AboutIntro = () => {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
    const clip = useTransform(scrollYProgress, [0.05, 0.4], ['inset(30% 25% 30% 25% round 400px)', 'inset(0% 0% 0% 0% round 36px)']);
    const scale = useTransform(scrollYProgress, [0, 1], [1.25, 1]);

    return (
        <section className="relative py-24 sm:py-36">
            <div className="wrap">
                <Kicker>About us</Kicker>
                <ScrollWords
                    className="mt-8 max-w-5xl font-serif text-[32px] leading-[1.2] sm:text-5xl lg:text-[58px]"
                    text="A dynamic IT startup driven by *innovation* and *passion* — building scalable, future-ready products and offering expert consulting tailored to every client."
                />
                <div ref={ref} className="mt-20 grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:items-center">
                    <motion.div style={{ clipPath: clip }} className="h-[420px] overflow-hidden sm:h-[560px]">
                        <motion.img style={{ scale }} src={IMG} alt="Tech Advance team working with a client" className="h-full w-full object-cover" loading="lazy" />
                    </motion.div>
                    <div>
                        <p className="text-lg leading-relaxed text-ink-soft">{about.body}</p>
                        <div className="mt-10 space-y-3">
                            {about.values.map((v, i) => {
                                const Icon = icons[i];
                                return (
                                    <motion.div
                                        key={v}
                                        initial={{ opacity: 0, x: 40 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: i * 0.12, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                                        className="group flex items-center gap-4 rounded-2xl border border-line bg-white/70 p-4 transition-all duration-500 hover:translate-x-2 hover:bg-white hover:shadow-soft"
                                    >
                                        <span className={`grid h-12 w-12 place-items-center rounded-full transition-transform duration-500 group-hover:rotate-12 ${tints[i]}`}><Icon className="h-5 w-5" /></span>
                                        <span className="font-serif text-2xl">{v}</span>
                                    </motion.div>
                                );
                            })}
                        </div>
                        <div className="mt-10"><Button to="/about" variant="ghost" icon={<ArrowUpRight className="h-4 w-4" />}>More about us</Button></div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutIntro;
