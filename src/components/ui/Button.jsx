import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const styles = {
    dark: 'bg-ink text-ivory',
    azure: 'bg-azure text-white',
    light: 'bg-white text-ink border border-line',
    ghost: 'bg-transparent text-ink border border-ink/20',
    cream: 'bg-ivory text-ink',
};
const fill = { dark: 'bg-coral', azure: 'bg-ink', light: 'bg-ink', ghost: 'bg-ink', cream: 'bg-coral' };
const fillTxt = { dark: 'group-hover/b:text-white', azure: 'group-hover/b:text-ivory', light: 'group-hover/b:text-ivory', ghost: 'group-hover/b:text-ivory', cream: 'group-hover/b:text-white' };
const sizes = { sm: 'h-10 px-5 text-sm', md: 'h-12 px-7 text-[15px]', lg: 'h-14 px-8 text-base' };

/** Magnetic pill; a colour wave rises from the bottom on hover and the label rolls. */
const Button = ({ children, to, href, variant = 'dark', size = 'md', icon, full = false, className = '', ...props }) => {
    const ref = useRef(null);
    const x = useSpring(useMotionValue(0), { stiffness: 200, damping: 14, mass: 0.3 });
    const y = useSpring(useMotionValue(0), { stiffness: 200, damping: 14, mass: 0.3 });
    const move = (e) => {
        const r = ref.current?.getBoundingClientRect();
        if (!r) return;
        x.set((e.clientX - r.left - r.width / 2) * 0.25);
        y.set((e.clientY - r.top - r.height / 2) * 0.35);
    };
    const leave = () => { x.set(0); y.set(0); };
    const cls = `group/b relative isolate inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full font-semibold transition-colors duration-300 focus:outline-none focus-visible:ring-4 focus-visible:ring-azure/30 disabled:pointer-events-none disabled:opacity-60 ${sizes[size]} ${styles[variant]} ${full ? 'w-full' : ''} ${className}`;
    const inner = (
        <>
            <span className={`absolute inset-x-[-10%] top-full -z-10 h-[220%] rounded-[50%] transition-transform duration-[650ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover/b:-translate-y-[70%] ${fill[variant]}`} />
            <span className={`relative block overflow-hidden ${fillTxt[variant]}`}>
                <span className="block transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover/b:-translate-y-full">{children}</span>
                <span aria-hidden className="absolute inset-0 block translate-y-full transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover/b:translate-y-0">{children}</span>
            </span>
            {icon && <span className={`relative transition-transform duration-500 group-hover/b:rotate-45 ${fillTxt[variant]}`}>{icon}</span>}
        </>
    );
    let el;
    if (to) el = <Link to={to} className={cls} {...props}>{inner}</Link>;
    else if (href) el = <a href={href} className={cls} {...props}>{inner}</a>;
    else el = <button className={cls} {...props}>{inner}</button>;
    return <motion.span ref={ref} onMouseMove={move} onMouseLeave={leave} style={{ x, y }} className={`inline-flex ${full ? 'w-full' : ''}`} data-cursor="grow">{el}</motion.span>;
};

export default Button;
