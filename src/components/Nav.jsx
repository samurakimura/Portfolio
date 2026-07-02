import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';

const links = [
  { to: '/', label: 'Home' },
  { to: '/systems', label: 'Systems' },
  { to: '/experience', label: 'Experience' },
  { to: '/contact', label: 'Contact' }
];

const Nav = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-paper/80 backdrop-blur-md shadow-soft">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <NavLink to="/" className="font-display italic text-2xl text-ink">
          Samuel Kimura
        </NavLink>

        <nav className="hidden md:flex items-center gap-1">
          {links.map(l => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) =>
                `eyebrow px-4 py-2 rounded-full transition-all ${
                  isActive ? 'bg-ink text-white shadow-soft' : 'text-inkSoft hover:bg-paper2'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <button
          className="md:hidden eyebrow text-ink bg-white shadow-soft px-3 py-1.5 rounded-full"
          onClick={() => setOpen(o => !o)}
          aria-expanded={open}
          aria-label="Toggle navigation"
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </div>

      {open && (
        <nav className="md:hidden bg-paper shadow-soft px-6 py-4 flex flex-col gap-3">
          {links.map(l => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              onClick={() => setOpen(false)}
              className={({ isActive }) => `eyebrow ${isActive ? 'text-coral' : 'text-inkSoft'}`}
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
};

export default Nav;
