import React from 'react';
import { motion } from 'framer-motion';
import Kicker from './ui/Kicker';
import SplitText from './ui/SplitText';
import { Blob } from './ui/Blob';
import { ease } from '../lib/motion';

/** Inner-page header: kicker, giant serif title (with optional italic accent), intro. */
const PageHeader = ({ kicker, title, accent, intro, blob = '#D4E3FD', blob2 = '#F8DCD3' }) => (
    <section className="relative overflow-hidden pb-16 pt-40 sm:pb-24 sm:pt-48">
        <Blob className="absolute -right-32 -top-24 h-[520px] w-[520px]" color={blob} opacity={0.6} seed={2} />
        <Blob className="absolute -left-40 bottom-[-30%] h-[420px] w-[420px]" color={blob2} opacity={0.55} seed={6} />
        <div className="wrap relative">
            <Kicker>{kicker}</Kicker>
            <h1 className="mt-7 max-w-5xl text-[52px] leading-[1] sm:text-7xl lg:text-[104px]">
                <SplitText delay={0.1} stagger={0.07}>{title}</SplitText>{' '}
                {accent && (
                    <motion.em initial={{ opacity: 0, y: 40, filter: 'blur(8px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ delay: 0.5, duration: 0.9, ease }} className="inline-block text-coral">
                        {accent}
                    </motion.em>
                )}
            </h1>
            {intro && (
                <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7, duration: 0.9, ease }} className="mt-8 max-w-2xl text-lg leading-relaxed text-ink-soft sm:text-xl">
                    {intro}
                </motion.p>
            )}
            <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.9, duration: 1.4, ease }} className="mt-16 h-px origin-left bg-ink/15" />
        </div>
    </section>
);

export default PageHeader;
