import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import Kicker from '../components/ui/Kicker';
import Reveal from '../components/ui/Reveal';
import ScrollWords from '../components/ui/ScrollWords';
import Button from '../components/ui/Button';
import { BlobImage, Blob } from '../components/ui/Blob';
import Manifesto from '../components/home/Manifesto';
import { about, vision, offices, tones } from '../data/content';

const IMG1 = 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1400&auto=format&fit=crop';

const PillarCard = ({ p, i }) => {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 0.35'] });
    const scale = useTransform(scrollYProgress, [0, 1], [0.88, 1]);
    const t = tones[p.color];
    return (
        <div ref={ref} className="sticky" style={{ top: `${110 + i * 28}px` }}>
            <motion.article style={{ scale }} className="relative overflow-hidden rounded-[36px] border border-line bg-white p-8 shadow-lift sm:p-12">
                <Blob className="absolute -right-24 -top-24 h-72 w-72" color={t.hex} opacity={0.15} seed={i * 4} />
                <div className="relative grid gap-8 lg:grid-cols-[auto_1fr]">
                    <div className="flex items-start gap-5 lg:flex-col">
                        <span className={`font-serif text-7xl ${t.text}`}>0{i + 1}</span>
                        <span className={`grid h-16 w-16 place-items-center rounded-full ${t.soft}`}><p.icon className={`h-7 w-7 ${t.text}`} /></span>
                    </div>
                    <div>
                        <h3 className="text-4xl leading-tight sm:text-5xl">{p.title}</h3>
                        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-ink-soft">{p.body}</p>
                        <div className="mt-6 flex flex-wrap gap-2">
                            {p.tags.map((tag) => <span key={tag} className={`rounded-full px-4 py-1.5 text-sm font-medium ${t.soft} ${t.text}`}>{tag}</span>)}
                        </div>
                    </div>
                </div>
            </motion.article>
        </div>
    );
};

const About = () => (
    <>
        <PageHeader kicker="About us" title="Driven by innovation," accent="powered by people." intro={about.body} />

        <section className="wrap grid items-center gap-16 py-16 lg:grid-cols-2">
            <Reveal className="relative aspect-square">
                <Blob className="absolute inset-[-5%] h-[110%] w-[110%]" color="#E07A5F" color2="#2F6FED" opacity={0.85} seed={3} />
                <BlobImage src={IMG1} alt="Tech Advance team collaborating" className="absolute inset-0" seed={5} />
            </Reveal>
            <div>
                <Kicker>Our vision</Kicker>
                <ScrollWords className="mt-6 font-serif text-3xl leading-[1.25] sm:text-[44px]" text={vision.lead.replace('innovation and talent', '*innovation* and *talent*')} />
                <Reveal delay={0.1}><p className="mt-8 text-lg leading-relaxed text-ink-soft">{vision.aspiration}</p></Reveal>
            </div>
        </section>

        <section className="py-24">
            <div className="wrap">
                <div className="text-center">
                    <Kicker>Three core pillars</Kicker>
                    <h2 className="mx-auto mt-6 max-w-3xl text-5xl leading-[1.05] sm:text-6xl">What our vision is <em className="text-azure">grounded in.</em></h2>
                </div>
                <div className="mt-16 space-y-8 pb-10">
                    {vision.pillars.map((p, i) => <PillarCard key={p.title} p={p} i={i} />)}
                </div>
            </div>
        </section>

        <Manifesto />

        <section className="wrap pb-24">
            <div className="grid gap-4 md:grid-cols-2">
                {offices.map((o, i) => (
                    <Reveal key={o.code} delay={i * 0.12}>
                        <div className="group relative h-full overflow-hidden rounded-[32px] bg-ink p-10 text-ivory">
                            <Blob className="absolute -right-20 -top-20 h-72 w-72 transition-transform duration-1000 group-hover:scale-125" color={i ? '#E07A5F' : '#2F6FED'} opacity={0.4} seed={i * 5} />
                            <p className="relative text-xs font-semibold uppercase tracking-[0.24em] text-ivory/60">{o.label}</p>
                            <h3 className="relative mt-4 text-5xl">{o.city}, <em className="text-coral">{o.country}</em></h3>
                            <p className="relative mt-6 font-semibold">{o.company}</p>
                            <p className="relative mt-1 max-w-md text-sm leading-relaxed text-ivory/65">{o.address}</p>
                        </div>
                    </Reveal>
                ))}
            </div>
            <div className="mt-12 flex justify-center"><Button to="/careers" size="lg" icon={<ArrowUpRight className="h-5 w-5" />}>Join our team</Button></div>
        </section>
    </>
);

export default About;
