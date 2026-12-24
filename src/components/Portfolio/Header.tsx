import { useState } from 'react';
import { Download, Github, Linkedin, Menu, X } from 'lucide-react';

const links = [
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#research', label: 'Research' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/70 bg-background/85 backdrop-blur-xl">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <a className="font-semibold tracking-tight text-foreground" href="#home" aria-label="Liantsoa Randrianasimbolarivelo, home">
          LR<span className="ml-2 text-xs font-normal tracking-normal text-muted-foreground">/ AI ENGINEER</span>
        </a>
        <nav aria-label="Main navigation" className="hidden items-center gap-6 lg:flex">
          {links.map((link) => <a className="nav-link" href={link.href} key={link.href}>{link.label}</a>)}
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <a className="icon-link" href="https://github.com/Liantsoarandria0803" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github size={17} /></a>
          <a className="icon-link" href="https://www.linkedin.com/in/liantsoa-rantoniaina-randrianasimbolarivelo-90789a314" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin size={17} /></a>
          <a className="button-secondary !px-3 !py-2 text-xs" href="/resume1.pdf" target="_blank" rel="noopener noreferrer">CV <Download aria-hidden="true" size={14} /></a>
        </div>
        <button className="icon-link lg:hidden" type="button" aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={isMenuOpen} onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>
      {isMenuOpen && (
        <nav aria-label="Mobile navigation" className="mobile-menu-enter border-t border-border bg-background px-4 py-3 lg:hidden">
          {links.map((link) => (
            <a className="block border-b border-border/70 py-3 text-sm text-foreground/80 last:border-0" href={link.href} key={link.href} onClick={() => setIsMenuOpen(false)}>{link.label}</a>
          ))}
          <a className="button-secondary mt-4 w-full" href="/resume1.pdf" target="_blank" rel="noopener noreferrer" onClick={() => setIsMenuOpen(false)}>Download CV <Download aria-hidden="true" size={15} /></a>
        </nav>
      )}
    </header>
  );
};

export default Header;
