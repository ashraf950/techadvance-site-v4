import { Code2, Rocket, Lightbulb, Building2, Users, Cloud, Brain, Layers, UserCheck } from 'lucide-react';

export const TAGLINE = 'Empowering Businesses with Innovation and Talent.';
export const EMAIL = 'tags@techadvanceglobalsolutions.com';
export const LINKEDIN = 'https://www.linkedin.com/company/tech-advance-global-solutions';
export const FORM_ENDPOINT = 'https://formspree.io/f/xovozqky';

export const nav = [
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Careers', path: '/careers' },
    { name: 'Contact', path: '/contact' },
];

export const about = {
    title: 'About Us',
    body: "At Tech Advance Global Solutions, we are a dynamic IT startup driven by innovation and passion. Our core strength lies in building scalable, future-ready products while offering expert consulting and IT services tailored to our clients' needs. We collaborate with businesses across industries to turn ideas into impactful solutions—combining creativity, technical excellence, and a customer-first approach.",
    values: ['Creativity', 'Technical excellence', 'Customer-first approach'],
};

export const vision = {
    lead: 'Our vision is to be a catalyst for digital transformation—empowering businesses with innovation and talent to unlock their full potential in a rapidly evolving world.',
    aspiration: 'We aspire to become a global leader in AI-driven solutions, strategic IT consulting, and specialized talent delivery, enabling organizations to transform challenges into opportunities.',
    pillars: [
        {
            icon: Brain, color: 'azure',
            title: 'Innovation Through Intelligent Solutions',
            short: 'AI-powered products and platforms that solve complex, real-world problems.',
            body: 'We are committed to designing and delivering cutting-edge AI-powered products and platforms that solve complex, real-world problems. By leveraging emerging technologies like artificial intelligence, machine learning, automation, and data analytics, we help organizations stay ahead of the curve and drive measurable value across their operations.',
            tags: ['Artificial intelligence', 'Machine learning', 'Automation', 'Data analytics'],
        },
        {
            icon: Layers, color: 'coral',
            title: 'Strategic Digital Enablement',
            short: 'Customised, scalable solutions that boost efficiency, agility and resilience.',
            body: "We focus on crafting customized, scalable business solutions tailored to the specific needs of our clients. Whether it's modernizing legacy systems, building cloud-native architectures, or enhancing operational workflows, we empower companies to boost efficiency, agility, and resilience through optimized digital strategies.",
            tags: ['Legacy modernisation', 'Cloud-native architecture', 'Workflow optimisation'],
        },
        {
            icon: UserCheck, color: 'sage',
            title: 'Excellence in Talent Empowerment',
            short: 'A global ecosystem of skilled professionals, ready when you need them.',
            body: 'We believe that the right talent is the foundation of every successful transformation. Our vision includes building a global ecosystem of skilled professionals—connecting businesses with top-tier developers, architects, analysts, and technology consultants. Through tailored recruitment, outsourcing, and staff augmentation services, we ensure our clients are always equipped with the expertise they need to succeed.',
            tags: ['Recruitment', 'Outsourcing', 'Staff augmentation'],
        },
    ],
    closing: 'By combining technological innovation, industry insight, and human potential, we aim to be the trusted partner businesses rely on to drive growth, navigate disruption, and embrace the future with confidence.',
    manifesto: 'Our vision is not just to adapt to change—but to lead it, by continually pushing boundaries, inspiring progress, and empowering businesses through innovation and talent.',
};

export const servicesIntro = 'We offer a blend of product development and service-based IT solutions, designed to support startups, enterprises, and vendors alike.';
export const servicesOutro = 'We tailor each engagement to suit the business needs and technical challenges of our clients.';

export const services = [
    { slug: 'custom-software', icon: Code2, title: 'Custom Software Development', short: 'Software shaped around how your business actually works.', body: 'Tailored applications, platforms and integrations designed around your processes — built to be reliable, secure and easy to evolve.', points: ['Web & mobile applications', 'APIs & integrations', 'Workflow automation'], tone: 'azure' },
    { slug: 'product-mvp', icon: Rocket, title: 'Product Engineering & MVP Launch', short: 'From idea to a launched product — fast.', body: 'We help founders and product teams validate ideas, ship a focused MVP and then scale it into a robust, future-ready product.', points: ['Discovery & prototyping', 'MVP build & launch', 'Scale-up engineering'], tone: 'coral' },
    { slug: 'consulting', icon: Lightbulb, title: 'IT Consulting & Business Solutions', short: 'Clear advice that connects technology to outcomes.', body: 'Strategic consulting to assess where you are, design the right architecture and roadmap, and guide delivery with you.', points: ['Technology strategy', 'Architecture & roadmaps', 'Digital transformation'], tone: 'sage' },
    { slug: 'enterprise', icon: Building2, title: 'Enterprise Application Development', short: 'Robust systems for complex organisations.', body: 'Enterprise-grade applications and the modernisation of legacy systems — engineered for scale, security and long-term maintainability.', points: ['Legacy modernisation', 'Enterprise integrations', 'Java & mainframe expertise'], tone: 'azure' },
    { slug: 'talent', icon: Users, title: 'Staffing & Talent Augmentation', short: 'The right experts, exactly when you need them.', body: 'Top-tier developers, architects, analysts and consultants through tailored recruitment, outsourcing and staff augmentation.', points: ['Staff augmentation', 'Recruitment', 'Dedicated teams'], tone: 'coral' },
    { slug: 'cloud-devops', icon: Cloud, title: 'Cloud & DevOps Services', short: 'Cloud-native platforms and faster, safer releases.', body: 'Cloud migration, cloud-native architecture and automated CI/CD pipelines that make delivery faster and operations more resilient.', points: ['Cloud migration', 'Cloud-native architecture', 'CI/CD & automation'], tone: 'sage' },
];

export const audiences = [
    { k: 'Startups', d: 'Validate ideas and launch your MVP with an experienced product team.' },
    { k: 'Enterprises', d: 'Modernise systems, scale platforms and add specialist capacity.' },
    { k: 'Vendors', d: 'Extend your delivery capability with skilled engineers and partners.' },
];

export const talentRoles = ['Developers', 'Architects', 'Analysts', 'Consultants', 'Cloud engineers', 'Data & AI', 'QA engineers', 'DevOps'];

export const careersIntro = "At Tech Advance Global Solutions, we're building more than just technology—we're building a team of thinkers, doers, and innovators.";

export const jobs = [
    { title: 'Java Full Stack Developer', exp: '5–10 years', type: 'Full Time', location: 'Noida' },
    { title: 'Mainframe COBOL Developers', exp: '5–10 years', type: 'Full Time', location: 'Noida' },
    { title: 'Technical Architect', exp: '10–12 years', type: 'Full Time', location: 'Noida' },
    { title: 'Business Analyst (Payments)', exp: '10–12 years', type: 'Full Time', location: 'Noida' },
    { title: 'Management Trainees', exp: 'Fresher – 2 years', type: 'Full Time', location: 'Noida' },
];

export const offices = [
    { code: 'IN', city: 'Noida', country: 'India', label: 'Headquarters', company: 'Techadvance Global Solutions Pvt Ltd', address: 'UTC, Plot No. B-35, IC-914, Tower A, Block D, Sector 132, Noida – 201301, Gautam Buddha Nagar, Uttar Pradesh, India' },
    { code: 'BE', city: 'Brussels', country: 'Belgium', label: 'European Office', company: 'Techadvance Global Solutions SRL', address: 'Rue Léopold Lenders 6/89, 1210 Saint-Josse-ten-Noode, Brussels, Belgium' },
];

export const tones = {
    azure: { bg: 'bg-azure', soft: 'bg-azure-50', text: 'text-azure', hex: '#2F6FED' },
    coral: { bg: 'bg-coral', soft: 'bg-coral-50', text: 'text-coral-600', hex: '#E07A5F' },
    sage: { bg: 'bg-sage', soft: 'bg-sage-50', text: 'text-sage-600', hex: '#7FA89A' },
};
