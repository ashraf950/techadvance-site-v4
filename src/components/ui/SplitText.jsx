import React from 'react';
import { motion } from 'framer-motion';
import { ease } from '../../lib/motion';

/**
 * Word-by-word masked reveal. `children` may be a string or an array of
 * strings / React nodes (nodes are revealed as one unit).
 */
const SplitText = ({ children, className = '', delay = 0, stagger = 0.06, inView = false, as = 'span' }) => {
    const parts = (Array.isArray(children) ? children : [children]).flatMap((c, ci) =>
        typeof c === 'string'
            ? c.split(/(\s+)/).filter(Boolean).map((w, wi) => ({ key: `${ci}-${wi}`, node: w, space: /^\s+$/.test(w) }))
            : [{ key: `${ci}-n`, node: c, space: false }]
    );
    let i = 0;
    const Tag = motion[as] || motion.span;
    const trigger = inView
        ? { initial: 'hidden', whileInView: 'show', viewport: { once: true, margin: '-40px' } }
        : { initial: 'hidden', animate: 'show' };

    return (
        <Tag className={className} {...trigger}>
            {parts.map((p) => {
                if (p.space) return <span key={p.key}> </span>;
                const idx = i++;
                return (
                    <span key={p.key} className="inline-block overflow-hidden pb-[0.12em] align-top -mb-[0.12em]">
                        <motion.span
                            className="inline-block"
                            variants={{
                                hidden: { y: '110%', rotate: 4 },
                                show: { y: '0%', rotate: 0, transition: { duration: 0.9, ease, delay: idx * stagger + delay } },
                            }}
                        >
                            {p.node}
                        </motion.span>
                    </span>
                );
            })}
        </Tag>
    );
};

export default SplitText;
