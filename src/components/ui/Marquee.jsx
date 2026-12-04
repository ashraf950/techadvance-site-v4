import React from 'react';

const Marquee = ({ children, speed = 45, reverse = false, className = '' }) => (
    <div className={`group flex overflow-hidden ${className}`}>
        <div className="flex w-max shrink-0 animate-marquee items-center group-hover:[animation-play-state:paused]" style={{ animationDuration: `${speed}s`, animationDirection: reverse ? 'reverse' : 'normal' }}>
            <div className="flex shrink-0 items-center">{children}</div>
            <div className="flex shrink-0 items-center" aria-hidden>{children}</div>
        </div>
    </div>
);

export default Marquee;
