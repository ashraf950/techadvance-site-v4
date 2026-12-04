import React from 'react';
import { motion } from 'framer-motion';
import { ease } from '../../lib/motion';

const Reveal = ({ children, delay = 0, y = 32, className = '', as = 'div', ...rest }) => {
    const M = motion[as] || motion.div;
    return (
        <M
            initial={{ opacity: 0, y }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.9, delay, ease }}
            className={className}
            {...rest}
        >
            {children}
        </M>
    );
};

export default Reveal;
