import React from 'react';
import { Link } from 'react-router-dom';
import mark from '../assets/logo-mark.png';

const Logo = ({ light = false, onClick }) => (
    <Link to="/" onClick={onClick} className="group flex items-center gap-3" aria-label="Tech Advance Global Solutions — home">
        <span className="grid h-11 w-11 place-items-center rounded-full bg-white shadow-soft ring-1 ring-line transition-transform duration-700 group-hover:rotate-[360deg]">
            <img src={mark} alt="" className="h-7 w-7 object-contain" />
        </span>
        <span className="leading-tight">
            <span className={`block font-serif text-[20px] font-semibold ${light ? 'text-ivory' : 'text-ink'}`}>Tech Advance</span>
            <span className={`block text-[10px] font-semibold uppercase tracking-[0.28em] ${light ? 'text-ivory/55' : 'text-ink-mute'}`}>Global Solutions</span>
        </span>
    </Link>
);

export default Logo;
