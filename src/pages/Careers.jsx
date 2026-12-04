import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Briefcase, Clock, MapPin, Lightbulb, Hammer, Sparkles } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import Kicker from '../components/ui/Kicker';
import Reveal from '../components/ui/Reveal';
import Button from '../components/ui/Button';
import { Blob } from '../components/ui/Blob';
import { jobs, careersIntro, EMAIL } from '../data/content';

const traits = [
    { icon: Lightbulb, k: 'Thinkers', d: 'Curious minds who question, explore and design better answers.', c: '#2F6FED' },
    { icon: Hammer, k: 'Doers', d: 'People who take ownership and turn ideas into working software.', c: '#E07A5F' },
    { icon: Sparkles, k: 'Innovators', d: 'Builders who embrace new technologies and push boundaries.', c: '#7FA89A' },
];

const apply = (title) => `mailto:${EMAIL}?subject=${encodeURIComponent(`Application — ${title}`)}&body=${encodeURIComponent('Hello Tech Advance team,\n\nPlease find my CV attached.\n\nName:\nPhone:\nCurrent location:\nNotice period:\n')}`;

const Careers = () => (
    <>
        <PageHeader kicker="Careers" title="Build more than technology —" accent="build your future." intro={careersIntro} blob="#F8DCD3" blob2="#D4E3FD" />

        <section className="wrap grid gap-4 pb-20 md:grid-cols-3">
            {traits.map((t, i) => (
                <Reveal key={t.k} delay={i * 0.12}>
                    <div className="group relative h-full overflow-hidden rounded-[32px] border border-line bg-white p-8">
                        <Blob className="absolute -bottom-24 -right-24 h-64 w-64 transition-transform duration-1000 group-hover:scale-150" color={t.c} opacity={0.18} seed={i * 3} />
                        <t.icon className="relative h-8 w-8" style={{ color: t.c }} strokeWidth={1.5} />
                        <h3 className="relative mt-16 text-5xl italic">{t.k}</h3>
                        <p className="relative mt-3 text-ink-soft">{t.d}</p>
                    </div>
                </Reveal>
            ))}
        </section>

        <section className="wrap pb-24">
            <Kicker>We&apos;re currently hiring for</Kicker>
            <div className="mt-10 space-y-4">
                {jobs.map((j, i) => (
                    <motion.a
                        key={j.title}
                        href={apply(j.title)}
                        data-cursor-label="Apply"
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.08, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                        className="group relative flex flex-col gap-6 overflow-hidden rounded-[28px] border border-line bg-white p-7 sm:p-9 md:flex-row md:items-center md:justify-between"
                    >
                        <span className="absolute inset-0 origin-bottom scale-y-0 rounded-[28px] bg-ink transition-transform duration-700 ease-[cubic-bezier(.76,0,.24,1)] group-hover:scale-y-100" />
                        <div className="relative">
                            <p className="text-sm text-ink-mute transition-colors group-hover:text-ivory/50">0{i + 1}</p>
                            <h3 className="mt-1 text-3xl transition-all duration-500 group-hover:italic group-hover:text-ivory sm:text-4xl">{j.title}</h3>
                        </div>
                        <div className="relative flex flex-wrap items-center gap-2">
                            {[[Briefcase, j.exp], [MapPin, j.location], [Clock, j.type]].map(([Icon, v]) => (
                                <span key={v} className="inline-flex items-center gap-1.5 rounded-full bg-sand px-4 py-2 text-sm font-medium transition-colors group-hover:bg-white/10 group-hover:text-ivory">
                                    <Icon className="h-3.5 w-3.5" />{v}
                                </span>
                            ))}
                            <span className="ml-2 grid h-12 w-12 place-items-center rounded-full bg-coral text-white transition-transform duration-500 group-hover:rotate-45"><ArrowUpRight className="h-5 w-5" /></span>
                        </div>
                    </motion.a>
                ))}
            </div>

            <Reveal className="mt-16">
                <div className="relative overflow-hidden rounded-[36px] bg-azure p-10 text-white sm:p-14">
                    <Blob className="absolute -right-24 -top-24 h-96 w-96" color="#E07A5F" opacity={0.5} seed={4} />
                    <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
                        <div>
                            <h3 className="text-4xl sm:text-5xl">Don&apos;t see your role?</h3>
                            <p className="mt-3 max-w-xl text-white/85">We&apos;re always looking for talented people. Send us your CV and we&apos;ll be in touch when the right opportunity comes up.</p>
                        </div>
                        <Button href={apply('General application')} variant="cream" size="lg" icon={<ArrowUpRight className="h-5 w-5" />}>Send your CV</Button>
                    </div>
                </div>
            </Reveal>
        </section>
    </>
);

export default Careers;
