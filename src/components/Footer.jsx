import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Linkedin, Mail } from 'lucide-react';
import Logo from './Logo';
import { Blob } from './ui/Blob';
import SplitText from './ui/SplitText';
import { nav, services, offices, EMAIL, LINKEDIN, TAGLINE } from '../data/content';

const Footer = () => {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] });
    const y = useTransform(scrollYProgress, [0, 1], ['-30%', '0%']);
    const letters = 'Tech Advance'.split('');

    return (
        <footer ref={ref} className="relative overflow-hidden bg-ink text-ivory">
            <motion.div style={{ y }} className="relative">
                <Blob className="absolute -right-40 -top-40 h-[620px] w-[620px]" color="#2F6FED" color2="#12233D" opacity={0.6} seed={5} />
                <Blob className="absolute -left-48 bottom-0 h-[520px] w-[520px]" color="#E07A5F" opacity={0.18} seed={8} />

                <div className="wrap relative pt-28 sm:pt-36">
                    <div className="grid items-end gap-12 lg:grid-cols-[1.6fr_1fr]">
                        <div>
                            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-coral-100">Ready when you are</p>
                            <h2 className="mt-6 font-serif text-5xl leading-[1.02] sm:text-7xl lg:text-[104px]">
                                <SplitText inView stagger={0.06}>{["Let's build ", <em key="w" className="text-coral">what's next</em>, ' together.']}</SplitText>
                            </h2>
                        </div>
                        <motion.div initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ type: 'spring', stiffness: 110, damping: 14, delay: 0.3 }} className="lg:justify-self-end">
                            <Link to="/contact" data-cursor-label="Say hello" className="group relative grid h-44 w-44 place-items-center rounded-full bg-coral text-white transition-transform duration-700 hover:scale-110 sm:h-56 sm:w-56">
                                <svg viewBox="0 0 200 200" className="absolute inset-0 animate-spin-slow">
                                    <defs><path id="fc" d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0" /></defs>
                                    <text className="fill-white text-[12.5px] font-semibold uppercase tracking-[0.32em]"><textPath href="#fc">Start a conversation · Start a conversation ·</textPath></text>
                                </svg>
                                <ArrowUpRight className="h-12 w-12 transition-transform duration-500 group-hover:rotate-45" strokeWidth={1.5} />
                            </Link>
                        </motion.div>
                    </div>

                    <div className="mt-24 grid gap-12 border-t border-ivory/15 pt-14 md:grid-cols-2 lg:grid-cols-12">
                        <div className="lg:col-span-4">
                            <Logo light />
                            <p className="mt-6 max-w-xs font-serif text-xl italic text-ivory/80">{TAGLINE}</p>
                            <div className="mt-6 flex gap-2">
                                <a href={`mailto:${EMAIL}`} aria-label="Email" className="grid h-11 w-11 place-items-center rounded-full border border-ivory/20 transition-colors hover:bg-ivory hover:text-ink"><Mail className="h-4 w-4" /></a>
                                <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="grid h-11 w-11 place-items-center rounded-full border border-ivory/20 transition-colors hover:bg-ivory hover:text-ink"><Linkedin className="h-4 w-4" /></a>
                            </div>
                        </div>
                        <div className="lg:col-span-2">
                            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ivory/45">Explore</p>
                            <ul className="mt-5 space-y-3">
                                {[{ name: 'Home', path: '/' }, ...nav].map((n) => (
                                    <li key={n.path}><Link to={n.path} className="text-ivory/80 transition-colors hover:text-coral">{n.name}</Link></li>
                                ))}
                            </ul>
                        </div>
                        <div className="lg:col-span-3">
                            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ivory/45">Services</p>
                            <ul className="mt-5 space-y-3">
                                {services.map((s) => (
                                    <li key={s.slug}><Link to={`/services#${s.slug}`} className="text-ivory/80 transition-colors hover:text-coral">{s.title}</Link></li>
                                ))}
                            </ul>
                        </div>
                        <div className="space-y-6 lg:col-span-3">
                            {offices.map((o) => (
                                <div key={o.code}>
                                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ivory/45">{o.label}</p>
                                    <p className="mt-2 font-serif text-xl">{o.city}, {o.country}</p>
                                    <p className="mt-1 text-sm leading-relaxed text-ivory/60">{o.company}<br />{o.address}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="mt-16 flex flex-col items-center justify-between gap-3 border-t border-ivory/15 py-6 text-xs text-ivory/50 sm:flex-row">
                        <p>© {new Date().getFullYear()} Tech Advance Global Solutions. All rights reserved.</p>
                        <a href="#top" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="uppercase tracking-[0.2em] hover:text-ivory">Back to top ↑</a>
                    </div>
                </div>

                <p aria-hidden className="relative select-none overflow-hidden whitespace-nowrap text-center font-serif text-[17vw] leading-[0.85] tracking-tight text-ivory/[0.07]">
                    {letters.map((l, i) => (
                        <motion.span key={i} initial={{ y: '100%' }} whileInView={{ y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.04, duration: 0.9, ease: [0.22, 1, 0.36, 1] }} className="inline-block whitespace-pre">
                            {l}
                        </motion.span>
                    ))}
                </p>
            </motion.div>
        </footer>
    );
};

export default Footer;
