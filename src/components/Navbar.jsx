import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Logo, ExternalLink } from './Common.jsx';
import { nav, links } from '../content.js';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="nav" onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}>
      <div className="wrap nav-row">
        <Logo />
        <button className="nav-toggle" aria-expanded={open} aria-controls="menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <nav id="menu" className={open ? 'menu open' : 'menu'} aria-label="Main">
          {nav.map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>)}
          <ExternalLink href={links.github}>GitHub</ExternalLink>
        </nav>
      </div>
    </header>
  );
}
