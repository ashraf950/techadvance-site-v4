import React from 'react';
import Reveal from './Reveal';

const Kicker = ({ children, light = false, className = '' }) => (
    <Reveal className={className}>
        <span className={`kicker ${light ? 'text-coral-100' : ''}`}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z" /></svg>
            {children}
        </span>
    </Reveal>
);

export default Kicker;
