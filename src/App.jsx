import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation, Link } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Preloader from './components/Preloader';
import Cursor from './components/Cursor';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Careers from './pages/Careers';
import Contact from './pages/Contact';
import { easeInOut } from './lib/motion';

const names = { '/': 'Home', '/about': 'About', '/services': 'Services', '/careers': 'Careers', '/contact': 'Contact' };

/** Page content: holds while the curtain covers, then fades in once revealed. */
const Page = ({ children }) => (
    <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition: { delay: 0.85, duration: 0.5 } }}
        exit={{ opacity: 0, transition: { delay: 0.6, duration: 0 } }}
    >
        {children}
    </motion.div>
);

/**
 * Curved curtain: rises with a curved top edge, shows the destination's name,
 * then continues up with a curved bottom edge to reveal the new page.
 */
const Curtain = ({ label }) => (
    <motion.div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[120]"
        initial={{ y: '118%' }}
        animate={{ y: ['118%', '0%', '0%', '-135%'] }}
        transition={{ duration: 1.7, times: [0, 0.38, 0.55, 1], ease: easeInOut }}
    >
        <svg className="absolute bottom-full left-0 h-[14vh] w-full" viewBox="0 0 100 10" preserveAspectRatio="none"><path d="M0 10 Q50 0 100 10 Z" fill="#12233D" /></svg>
        <div className="grid h-full place-items-center bg-ink">
            <motion.p
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: [0, 1, 1, 0], y: [40, 0, 0, -40] }}
                transition={{ duration: 1.5, times: [0.2, 0.42, 0.6, 0.75] }}
                className="font-serif text-6xl italic text-ivory sm:text-8xl"
            >
                {label}
            </motion.p>
        </div>
        <svg className="absolute left-0 top-full h-[14vh] w-full" viewBox="0 0 100 10" preserveAspectRatio="none"><path d="M0 0 Q50 10 100 0 Z" fill="#12233D" /></svg>
    </motion.div>
);

const NotFound = () => (
    <section className="wrap flex min-h-[70vh] flex-col items-center justify-center pt-24 text-center">
        <p className="kicker">404</p>
        <h1 className="mt-4 text-6xl">This page wandered off.</h1>
        <Link to="/" className="mt-8 font-semibold text-azure underline underline-offset-4">Back to home</Link>
    </section>
);

const ScrollManager = () => {
    const { pathname, hash } = useLocation();
    useEffect(() => {
        const t = setTimeout(() => {
            if (hash) {
                const el = document.getElementById(hash.slice(1));
                if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
            }
            window.scrollTo({ top: 0, behavior: 'instant' });
        }, hash ? 900 : 700);
        return () => clearTimeout(t);
    }, [pathname, hash]);
    return null;
};

const Progress = () => {
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 26 });
    return <motion.div style={{ scaleX }} className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-gradient-to-r from-azure via-sage to-coral" />;
};

const AppRoutes = () => {
    const location = useLocation();
    return (
        <>
        <AnimatePresence initial={false}>
            <Curtain key={location.pathname} label={names[location.pathname] || 'Tech Advance'} />
        </AnimatePresence>
        <AnimatePresence mode="wait" initial={false}>
            <Routes location={location} key={location.pathname}>
                <Route path="/" element={<Page><Home /></Page>} />
                <Route path="/about" element={<Page><About /></Page>} />
                <Route path="/services" element={<Page><Services /></Page>} />
                <Route path="/careers" element={<Page><Careers /></Page>} />
                <Route path="/contact" element={<Page><Contact /></Page>} />
                <Route path="*" element={<Page><NotFound /></Page>} />
            </Routes>
        </AnimatePresence>
        </>
    );
};

export default function App() {
    return (
        <BrowserRouter>
            <div className="grain">
                <Preloader />
                <Cursor />
                <Progress />
                <ScrollManager />
                <Navbar />
                <main className="min-h-screen overflow-x-clip">
                    <AppRoutes />
                </main>
                <Footer />
            </div>
        </BrowserRouter>
    );
}
