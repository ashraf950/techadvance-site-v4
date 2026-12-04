import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Loader2, Mail, Linkedin, XCircle } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import Reveal from '../components/ui/Reveal';
import Button from '../components/ui/Button';
import { Blob } from '../components/ui/Blob';
import { offices, services, EMAIL, LINKEDIN, FORM_ENDPOINT } from '../data/content';

const Field = ({ id, label, textarea, className = '', ...p }) => (
    <div className={`relative ${className}`}>
        {textarea ? <textarea id={id} name={id} rows={4} placeholder={label} className="field resize-none" {...p} /> : <input id={id} name={id} placeholder={label} className="field" {...p} />}
        <label htmlFor={id} className="field-label">{label}</label>
        <span className="field-bar" />
    </div>
);

const topics = [...services.map((s) => s.title.replace(' Development', '').replace(' Services', '')), 'Something else'];

const Contact = () => {
    const blank = { name: '', email: '', phone: '', company: '', message: '' };
    const [d, setD] = useState(blank);
    const [picked, setPicked] = useState([]);
    const [busy, setBusy] = useState(false);
    const [status, setStatus] = useState(null);
    const on = (e) => setD((s) => ({ ...s, [e.target.id]: e.target.value }));

    const submit = async (e) => {
        e.preventDefault();
        setBusy(true); setStatus(null);
        try {
            const res = await fetch(FORM_ENDPOINT, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
                body: JSON.stringify({ ...d, interests: picked.join(', '), subject: `Website enquiry${picked.length ? ` — ${picked.join(', ')}` : ''}` }),
            });
            if (res.ok) { setStatus('success'); setD(blank); setPicked([]); setTimeout(() => setStatus(null), 6000); }
            else setStatus('error');
        } catch (err) {
            console.error('Form submit failed', err);
            setStatus('error');
        } finally { setBusy(false); }
    };

    return (
        <>
            <PageHeader kicker="Contact" title="Let's turn your ideas into" accent="impact." intro="Product development, IT consulting, enterprise applications, cloud or the right talent for your team — tell us what you're working on." />

            <section className="wrap grid gap-16 pb-24 lg:grid-cols-[1fr_1.3fr]">
                <div className="space-y-6">
                    <Reveal>
                        <a href={`mailto:${EMAIL}`} className="group block rounded-[28px] bg-ink p-8 text-ivory">
                            <Mail className="h-6 w-6 text-coral" />
                            <p className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-ivory/50">Write to us</p>
                            <p className="mt-2 break-words font-serif text-xl transition-colors group-hover:text-coral xl:text-2xl">{EMAIL}</p>
                        </a>
                    </Reveal>
                    <Reveal delay={0.1}>
                        <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between rounded-[28px] border border-line bg-white p-6">
                            <span className="flex items-center gap-3 font-serif text-2xl"><Linkedin className="h-5 w-5 text-azure" /> Follow us on LinkedIn</span>
                            <ArrowUpRight className="h-5 w-5 transition-transform duration-500 group-hover:rotate-45" />
                        </a>
                    </Reveal>
                    {offices.map((o, i) => (
                        <Reveal key={o.code} delay={0.2 + i * 0.1}>
                            <div className="relative overflow-hidden rounded-[28px] border border-line bg-white p-7">
                                <Blob className="absolute -right-16 -top-16 h-48 w-48" color={i ? '#F8DCD3' : '#D4E3FD'} seed={i * 4} />
                                <p className="relative text-xs font-semibold uppercase tracking-[0.2em] text-ink-mute">{o.label}</p>
                                <p className="relative mt-2 font-serif text-3xl">{o.city}, <em className="text-coral">{o.country}</em></p>
                                <p className="relative mt-3 text-sm font-semibold">{o.company}</p>
                                <p className="relative mt-1 text-sm leading-relaxed text-ink-mute">{o.address}</p>
                            </div>
                        </Reveal>
                    ))}
                </div>

                <Reveal delay={0.15}>
                    <form onSubmit={submit} className="rounded-[36px] border border-line bg-white p-7 shadow-lift sm:p-12">
                        <h2 className="text-4xl">Send us a <em className="text-azure">message</em></h2>
                        <p className="mt-6 text-sm font-semibold text-ink-soft">What can we help with?</p>
                        <div className="mt-3 flex flex-wrap gap-2">
                            {topics.map((t) => {
                                const sel = picked.includes(t);
                                return (
                                    <motion.button key={t} type="button" whileTap={{ scale: 0.93 }} onClick={() => setPicked((p) => (sel ? p.filter((x) => x !== t) : [...p, t]))}
                                        className={`rounded-full border px-4 py-2 text-sm font-medium transition-all duration-300 ${sel ? 'border-coral bg-coral text-white' : 'border-line hover:border-ink/40'}`}>
                                        {t}
                                    </motion.button>
                                );
                            })}
                        </div>
                        <div className="mt-6 grid gap-x-8 gap-y-2 sm:grid-cols-2">
                            <Field id="name" label="Your name *" value={d.name} onChange={on} required disabled={busy} autoComplete="name" />
                            <Field id="email" type="email" label="Email *" value={d.email} onChange={on} required disabled={busy} autoComplete="email" />
                            <Field id="phone" type="tel" label="Phone" value={d.phone} onChange={on} disabled={busy} autoComplete="tel" />
                            <Field id="company" label="Company" value={d.company} onChange={on} disabled={busy} autoComplete="organization" />
                            <Field id="message" textarea label="Tell us about your project or the talent you need *" value={d.message} onChange={on} required disabled={busy} className="sm:col-span-2" />
                        </div>
                        <AnimatePresence>
                            {status && (
                                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
                                    <div className={`mt-6 flex items-center gap-3 rounded-2xl p-4 text-sm font-medium ${status === 'success' ? 'bg-sage-50 text-sage-600' : 'bg-coral-50 text-coral-600'}`}>
                                        {status === 'success' ? <CheckCircle2 className="h-5 w-5" /> : <XCircle className="h-5 w-5" />}
                                        {status === 'success' ? "Thank you — your message is on its way. We'll be in touch soon." : 'Something went wrong. Please try again or email us directly.'}
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                        <div className="mt-8">
                            <Button type="submit" size="lg" full disabled={busy} icon={busy ? <Loader2 className="h-5 w-5 animate-spin" /> : <ArrowUpRight className="h-5 w-5" />}>
                                {busy ? 'Sending…' : 'Send message'}
                            </Button>
                        </div>
                    </form>
                </Reveal>
            </section>
        </>
    );
};

export default Contact;
