import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check } from 'lucide-react';
import Kicker from '../ui/Kicker';
import SplitText from '../ui/SplitText';
import { Blob } from '../ui/Blob';
import { services, servicesIntro, tones } from '../../data/content';
import { ease } from '../../lib/motion';

const panelBg = { azure: 'bg-azure', coral: 'bg-coral', sage: 'bg-sage-600' };

/** Horizontal accordion on desktop: hovering a panel expands it. Stacked cards on mobile. */
const ServicePanels = () => {
    const [active, setActive] = useState(0);
    return (
        <section className="relative py-24 sm:py-36">
            <div className="wrap">
                <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-end">
                    <div>
                        <Kicker>Our services</Kicker>
                        <h2 className="mt-6 text-5xl leading-[1.05] sm:text-6xl lg:text-7xl"><SplitText inView>{['Product thinking, ', <em key="e" className="text-azure">service</em>, ' excellence.']}</SplitText></h2>
                    </div>
                    <p className="text-lg leading-relaxed text-ink-soft">{servicesIntro}</p>
                </div>

                {/* desktop accordion */}
                <div className="mt-16 hidden h-[560px] gap-3 lg:flex">
                    {services.map((s, i) => {
                        const on = active === i;
                        return (
                            <motion.div
                                key={s.slug}
                                onMouseEnter={() => setActive(i)}
                                animate={{ flexGrow: on ? 5 : 1 }}
                                transition={{ duration: 0.8, ease }}
                                className={`relative min-w-0 basis-0 overflow-hidden rounded-[32px] ${on ? `${panelBg[s.tone]} text-white` : 'bg-white text-ink'} transition-colors duration-700`}
                                style={{ flexGrow: 1 }}
                            >
                                {on && <Blob className="absolute -right-24 -top-24 h-80 w-80" color="#ffffff" opacity={0.12} seed={i * 2} />}
                                <div className="absolute left-6 top-6 font-serif text-xl opacity-70">0{i + 1}</div>
                                <AnimatePresence mode="wait">
                                    {on ? (
                                        <motion.div key="open" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.25, duration: 0.6, ease } }} exit={{ opacity: 0, transition: { duration: 0.15 } }} className="absolute inset-0 flex flex-col justify-end p-10">
                                            <s.icon className="h-12 w-12" strokeWidth={1.4} />
                                            <h3 className="mt-6 text-4xl leading-tight">{s.title}</h3>
                                            <p className="mt-4 max-w-md text-white/85">{s.body}</p>
                                            <ul className="mt-6 space-y-2">
                                                {s.points.map((p) => <li key={p} className="flex items-center gap-2 text-sm font-medium"><Check className="h-4 w-4" />{p}</li>)}
                                            </ul>
                                            <Link to={`/services#${s.slug}`} className="mt-8 inline-flex items-center gap-2 self-start rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-ink transition-transform hover:scale-105">
                                                Learn more <ArrowUpRight className="h-4 w-4" />
                                            </Link>
                                        </motion.div>
                                    ) : (
                                        <motion.div key="closed" initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { delay: 0.3 } }} exit={{ opacity: 0, transition: { duration: 0.1 } }} className="absolute inset-0 flex flex-col items-center justify-end gap-6 pb-8">
                                            <span className="whitespace-nowrap font-serif text-2xl [writing-mode:vertical-rl] rotate-180">{s.title}</span>
                                            <span className={`grid h-12 w-12 place-items-center rounded-full ${tones[s.tone].soft}`}><s.icon className={`h-5 w-5 ${tones[s.tone].text}`} /></span>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        );
                    })}
                </div>

                {/* mobile cards */}
                <div className="mt-12 space-y-4 lg:hidden">
                    {services.map((s, i) => (
                        <motion.div key={s.slug} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className={`relative overflow-hidden rounded-[28px] p-7 text-white ${panelBg[s.tone]}`}>
                            <div className="flex items-center justify-between"><s.icon className="h-9 w-9" strokeWidth={1.5} /><span className="font-serif text-lg opacity-70">0{i + 1}</span></div>
                            <h3 className="mt-6 text-3xl">{s.title}</h3>
                            <p className="mt-3 text-white/85">{s.body}</p>
                            <Link to={`/services#${s.slug}`} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold underline underline-offset-4">Learn more <ArrowUpRight className="h-4 w-4" /></Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ServicePanels;
