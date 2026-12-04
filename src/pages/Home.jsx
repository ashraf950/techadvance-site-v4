import React from 'react';
import Hero from '../components/home/Hero';
import AboutIntro from '../components/home/AboutIntro';
import VisionStory from '../components/home/VisionStory';
import ServicePanels from '../components/home/ServicePanels';
import Audiences from '../components/home/Audiences';
import TalentConstellation from '../components/home/TalentConstellation';
import Manifesto from '../components/home/Manifesto';
import CareersPreview from '../components/home/CareersPreview';
import Marquee from '../components/ui/Marquee';

const words = ['Innovation', 'Talent', 'Custom Software', 'Product Engineering', 'IT Consulting', 'Enterprise Apps', 'Cloud & DevOps', 'Staff Augmentation'];

const Home = () => (
    <>
        <Hero />
        <section className="border-y border-line bg-white/60 py-7">
            <Marquee speed={50}>
                {words.map((w, i) => (
                    <span key={w} className="flex items-center">
                        <span className={`px-8 font-serif text-4xl sm:text-6xl ${i % 2 ? 'italic text-coral' : 'text-ink'}`}>{w}</span>
                        <svg width="28" height="28" viewBox="0 0 24 24" className={i % 2 ? 'text-azure' : 'text-sage'} fill="currentColor" aria-hidden><path d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z" /></svg>
                    </span>
                ))}
            </Marquee>
        </section>
        <AboutIntro />
        <VisionStory />
        <ServicePanels />
        <Audiences />
        <TalentConstellation />
        <Manifesto />
        <CareersPreview />
    </>
);

export default Home;
