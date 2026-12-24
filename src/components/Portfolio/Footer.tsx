import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';

const Footer = () => (
  <footer className="border-t border-border bg-card">
    <div className="container mx-auto grid gap-8 px-4 py-10 md:grid-cols-[1fr_auto] md:items-end">
      <div>
        <a className="text-lg font-semibold" href="#home">Liantsoa Randrianasimbolarivelo</a>
        <p className="mt-2 max-w-md text-sm leading-6 text-muted-foreground">AI Engineer focused on machine learning research and applied AI systems.</p>
        <p className="mt-5 text-xs text-muted-foreground">© {new Date().getFullYear()} Liantsoa Randrianasimbolarivelo</p>
      </div>
      <div className="flex flex-wrap gap-x-5 gap-y-3 text-sm">
        <a className="social-link" href="mailto:liantsoa@aims.ac.za"><Mail aria-hidden="true" size={16} /> Email</a>
        <a className="social-link" href="https://github.com/Liantsoarandria0803" target="_blank" rel="noopener noreferrer"><Github aria-hidden="true" size={16} /> GitHub <ArrowUpRight aria-hidden="true" size={13} /></a>
        <a className="social-link" href="https://www.linkedin.com/in/liantsoa-rantoniaina-randrianasimbolarivelo-90789a314" target="_blank" rel="noopener noreferrer"><Linkedin aria-hidden="true" size={16} /> LinkedIn <ArrowUpRight aria-hidden="true" size={13} /></a>
        <a className="social-link" href="/resume1.pdf" target="_blank" rel="noopener noreferrer">CV <ArrowUpRight aria-hidden="true" size={13} /></a>
      </div>
    </div>
  </footer>
);

export default Footer;
