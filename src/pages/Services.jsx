import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Check } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import Kicker from '../components/ui/Kicker';
import Button from '../components/ui/Button';
import { Blob } from '../components/ui/Blob';
import Audiences from '../components/home/Audiences';
import { services, servicesIntro, tones } from '../data/content';

const ServiceRow = ({ s, i }) => {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
    const y = useTransform(scrollYProgress, [0, 1], [60, -60]);
    const rot = useTransform(scrollYProgress, [0, 1], [-12, 12]);
    const t = tones[s.tone];
    const flip = i % 2 === 1;
    return (
        <section ref={ref} id={s.slug} className="scroll-mt-24 border-t border-line py-20 sm:py-28">
            <div className={`wrap grid items-center gap-12 lg:grid-cols-2 ${flip ? 'lg:[&>*:first-child]:order-2' : ''}`}>
                <div className="relative mx-auto aspect-square w-full max-w-[460px]">
                    <motion.div style={{ y }} className="absolute inset-0">
                        <Blob className="h-full w-full" color={t.hex} color2={i % 3 === 2 ? '#12233D' : undefined} seed={i * 2.3} amp={0.09} opacity={0.9} />
                    </motion.div>
                    <motion.div style={{ rotate: rot }} className="absolute inset-0 grid place-items-center">
                        <span className="grid h-40 w-40 place-items-center rounded-full bg-ivory shadow-lift">
                            <s.icon className={`h-16 w-16 ${t.text}`} strokeWidth={1.3} />
                        </span>
                    </motion.div>
                    <span className="absolute -left-2 top-2 font-serif text-8xl text-ink/10">0{i + 1}</span>
                </div>
                <div>
                    <motion.p initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className={`text-sm font-semibold uppercase tracking-[0.2em] ${t.text}`}>{s.short}</motion.p>
                    <motion.h2 initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1, duration: 0.8 }} className="mt-4 text-5xl leading-[1.05] sm:text-6xl">{s.title}</motion.h2>
                    <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2, duration: 0.8 }} className="mt-6 text-lg leading-relaxed text-ink-soft">{s.body}</motion.p>
                    <ul className="mt-8 space-y-3">
                        {s.points.map((p, k) => (
                            <motion.li key={p} initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 + k * 0.1, duration: 0.6 }} className="flex items-center gap-4 border-b border-line pb-3 font-serif text-2xl">
                                <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full ${t.soft}`}><Check className={`h-4 w-4 ${t.text}`} strokeWidth={2.5} /></span>
                                {p}
                            </motion.li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
};

const Services = () => (
    <>
        <PageHeader kicker="Our services" title="Solutions shaped around" accent="your business." intro={servicesIntro} blob="#D6E6E0" />
        <nav className="wrap -mt-6 mb-10 flex flex-wrap gap-2">
            {services.map((s, i) => (
                <motion.a key={s.slug} href={`#${s.slug}`} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 + i * 0.06 }} className="rounded-full border border-line bg-white px-4 py-2 text-sm font-medium transition-colors hover:border-ink hover:bg-ink hover:text-ivory">
                    {s.title}
                </motion.a>
            ))}
        </nav>
        {services.map((s, i) => <ServiceRow key={s.slug} s={s} i={i} />)}
        <div className="border-t border-line pt-24 sm:pt-36"><Audiences /></div>
        <section className="wrap pb-10 text-center">
            <Kicker>Let&apos;s talk</Kicker>
            <h2 className="mx-auto mt-6 max-w-3xl text-5xl sm:text-6xl">Have a challenge in mind?</h2>
            <div className="mt-10 flex justify-center"><Button to="/contact" size="lg" icon={<ArrowUpRight className="h-5 w-5" />}>Start a conversation</Button></div>
        </section>
    </>
);

export default Services;
