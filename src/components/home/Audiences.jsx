import React from 'react';
import { motion } from 'framer-motion';
import { Rocket, Building2, Handshake } from 'lucide-react';
import Kicker from '../ui/Kicker';
import SplitText from '../ui/SplitText';
import { audiences, servicesOutro } from '../../data/content';

const icons = [Rocket, Building2, Handshake];
const hov = ['hover:bg-azure', 'hover:bg-ink', 'hover:bg-coral'];

const Audiences = () => (
    <section className="relative pb-24 sm:pb-36">
        <div className="wrap">
            <div className="text-center">
                <Kicker>Who we work with</Kicker>
                <h2 className="mx-auto mt-6 max-w-3xl text-5xl leading-[1.05] sm:text-6xl"><SplitText inView>{['Built for ', <em key="a" className="text-coral">startups</em>, ', enterprises & vendors alike.']}</SplitText></h2>
            </div>
            <div className="mt-16 grid gap-4 md:grid-cols-3">
                {audiences.map((a, i) => {
                    const Icon = icons[i];
                    return (
                        <motion.div
                            key={a.k}
                            initial={{ opacity: 0, y: 60, rotate: i === 1 ? 0 : i === 0 ? -3 : 3 }}
                            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                            viewport={{ once: true, margin: '-60px' }}
                            transition={{ delay: i * 0.12, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                            className={`group relative h-full min-h-[340px] overflow-hidden rounded-[32px] border border-line bg-white p-9 transition-colors duration-700 hover:text-ivory ${hov[i]}`}
                        >
                            <span className="absolute -right-6 -top-6 font-serif text-[160px] leading-none text-ink/[0.05] transition-colors duration-700 group-hover:text-white/10">0{i + 1}</span>
                            <span className="relative grid h-14 w-14 place-items-center rounded-full bg-sand transition-all duration-700 group-hover:rotate-[20deg] group-hover:bg-white/15">
                                <Icon className="h-6 w-6" />
                            </span>
                            <h3 className="relative mt-24 text-5xl">{a.k}</h3>
                            <p className="relative mt-3 text-ink-soft transition-colors duration-700 group-hover:text-ivory/80">{a.d}</p>
                        </motion.div>
                    );
                })}
            </div>
            <p className="mx-auto mt-12 max-w-2xl text-center font-serif text-2xl italic text-ink-soft">{servicesOutro}</p>
        </div>
    </section>
);

export default Audiences;
