import React, { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { ArrowUpRight, Mail, Linkedin } from 'lucide-react';
import Logo from './Logo';
import Button from './ui/Button';
import { Blob } from './ui/Blob';
import { nav, EMAIL, LINKEDIN, TAGLINE } from '../data/content';
import { ease, easeInOut } from '../lib/motion';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [hidden, setHidden] = useState(false);
    const [open, setOpen] = useState(false);
    const { scrollY } = useScroll();
    useMotionValueEvent(scrollY, 'change', (v) => {
        const prev = scrollY.getPrevious() ?? 0;
        setScrolled(v > 30);
        setHidden(v > prev && v > 600 && !open);
    });
    useEffect(() => {
        document.body.style.overflow = open ? 'hidden' : '';
        return () => { document.body.style.overflow = ''; };
    }, [open]);
    const close = () => setOpen(false);

    return (
        <>
            <motion.header animate={{ y: hidden ? -110 : 0 }} transition={{ duration: 0.5, ease }} className="fixed inset-x-0 top-0 z-[60]">
                <div className={`transition-all duration-500 ${scrolled && !open ? 'bg-ivory/80 shadow-[0_1px_0_#E7E0D4] backdrop-blur-xl' : ''}`}>
                    <nav className="wrap flex h-20 items-center justify-between">
                        <Logo onClick={close} light={open} />
                        <ul className="hidden items-center gap-1 md:flex">
                            {nav.map((n) => (
                                <li key={n.path}>
                                    <NavLink to={n.path} className="group relative block overflow-hidden px-4 py-2 text-[15px] font-medium">
                                        {({ isActive }) => (
                                            <>
                                                <span className={`block transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:-translate-y-full ${isActive ? 'text-coral-600' : 'text-ink'}`}>{n.name}</span>
                                                <span aria-hidden className="absolute inset-x-4 top-2 block translate-y-full font-serif italic text-coral-600 transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-y-0">{n.name}</span>
                                                {isActive && <motion.span layoutId="nav-dot" className="absolute bottom-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-coral" />}
                                            </>
                                        )}
                                    </NavLink>
                                </li>
                            ))}
                        </ul>
                        <div className="hidden md:block">
                            <Button to="/contact" size="sm" icon={<ArrowUpRight className="h-4 w-4" />}>Let&apos;s talk</Button>
                        </div>
                        <button onClick={() => setOpen((v) => !v)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} className={`relative grid h-12 w-12 place-items-center rounded-full md:hidden ${open ? 'bg-ivory' : 'bg-ink'}`}>
                            <span className={`absolute h-[2px] w-5 rounded transition-all duration-300 ${open ? 'rotate-45 bg-ink' : '-translate-y-[4px] bg-ivory'}`} />
                            <span className={`absolute h-[2px] w-5 rounded transition-all duration-300 ${open ? '-rotate-45 bg-ink' : 'translate-y-[4px] bg-ivory'}`} />
                        </button>
                    </nav>
                </div>
            </motion.header>

            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ clipPath: 'circle(0% at calc(100% - 44px) 40px)' }}
                        animate={{ clipPath: 'circle(160% at calc(100% - 44px) 40px)' }}
                        exit={{ clipPath: 'circle(0% at calc(100% - 44px) 40px)' }}
                        transition={{ duration: 0.8, ease: easeInOut }}
                        className="fixed inset-0 z-[55] flex flex-col overflow-y-auto bg-ink px-6 pb-8 pt-28 text-ivory md:hidden"
                    >
                        <Blob className="absolute -right-24 top-20 h-80 w-80" color="#2F6FED" color2="#E07A5F" opacity={0.35} seed={3} />
                        <ul className="relative">
                            {[{ name: 'Home', path: '/' }, ...nav].map((n, i) => (
                                <motion.li key={n.path} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + i * 0.07, duration: 0.6, ease }}>
                                    <NavLink to={n.path} end={n.path === '/'} onClick={close} className={({ isActive }) => `flex items-baseline gap-4 py-3 font-serif text-5xl ${isActive ? 'italic text-coral' : 'text-ivory'}`}>
                                        <span className="font-sans text-xs text-ivory/40">0{i + 1}</span>{n.name}
                                    </NavLink>
                                </motion.li>
                            ))}
                        </ul>
                        <div className="relative mt-auto space-y-3 pt-10 text-sm text-ivory/70">
                            <p className="font-serif text-lg italic text-ivory/90">{TAGLINE}</p>
                            <a href={`mailto:${EMAIL}`} className="flex items-center gap-2"><Mail className="h-4 w-4" /> {EMAIL}</a>
                            <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2"><Linkedin className="h-4 w-4" /> LinkedIn</a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navbar;
