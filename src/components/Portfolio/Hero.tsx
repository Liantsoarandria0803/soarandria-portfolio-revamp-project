import { ArrowDownRight, Download, Github, Linkedin, Mail } from 'lucide-react';

const credentials = [
  'MSc in Mathematical Sciences',
  'AIMS AI for Science',
  'Google DeepMind Scholar',
  'Stellenbosch University',
];

const Hero = () => (
  <section id="home" className="relative overflow-hidden border-b border-border pt-32 pb-20 md:pt-40 md:pb-28">
    <div aria-hidden="true" className="hero-grid absolute inset-0 opacity-40" />
    <div className="container relative mx-auto px-4">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.45fr_0.55fr] lg:items-end">
        <div className="min-w-0">
          <p className="mb-5 flex items-center gap-3 text-sm font-medium uppercase tracking-[0.2em] text-primary">
            <span className="h-px w-8 bg-primary" /> AI / Machine Learning
          </p>
          <h1 className="hero-enter mb-5 max-w-full text-[clamp(1.25rem,7vw,3rem)] font-semibold leading-tight tracking-tight text-foreground sm:text-[clamp(3rem,4.1vw,3.5rem)]">
            <span className="block sm:inline">Liantsoa</span>{' '}
            <span className="whitespace-nowrap">Randrianasimbolarivelo</span>
          </h1>
          <p className="hero-enter hero-delay-1 mb-6 text-xl font-medium text-foreground/80 md:text-2xl">
            AI Engineer <span className="text-primary">|</span> Machine Learning &amp; Applied AI
          </p>
          <p className="hero-enter hero-delay-2 max-w-2xl text-lg leading-8 text-muted-foreground">
            Building intelligent systems through machine learning research, mathematical foundations, and practical AI engineering. My work spans deep learning, multimodal AI, natural language processing, and AI-powered applications.
          </p>

          <div className="hero-enter hero-delay-3 mt-8 flex flex-wrap gap-3">
            <a className="button-primary" href="#projects">Explore AI projects <ArrowDownRight aria-hidden="true" size={17} /></a>
            <a className="button-secondary" href="/resume1.pdf" target="_blank" rel="noopener noreferrer">Download CV <Download aria-hidden="true" size={16} /></a>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm">
            <a className="social-link" href="https://github.com/Liantsoarandria0803" target="_blank" rel="noopener noreferrer"><Github aria-hidden="true" size={17} /> GitHub</a>
            <a className="social-link" href="https://www.linkedin.com/in/liantsoa-rantoniaina-randrianasimbolarivelo-90789a314" target="_blank" rel="noopener noreferrer"><Linkedin aria-hidden="true" size={17} /> LinkedIn</a>
            <a className="social-link" href="mailto:liantsoa@aims.ac.za"><Mail aria-hidden="true" size={17} /> Email</a>
          </div>
        </div>

        <aside className="rounded-2xl border border-border bg-card/80 p-6 shadow-2xl shadow-black/10 backdrop-blur-sm md:p-7" aria-label="Professional credentials and availability">
          <div className="mb-5 flex items-center gap-3">
            <span className="relative flex h-2.5 w-2.5" aria-hidden="true"><span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400/20" /><span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" /></span>
            <p className="text-sm font-medium text-foreground">Open to international AI/ML opportunities</p>
          </div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">Academic and research foundation</p>
          <ul className="divide-y divide-border">
            {credentials.map((credential, index) => (
              <li key={credential} className="flex items-center gap-4 py-3 text-sm text-foreground/90">
                <span className="font-mono text-xs text-primary">0{index + 1}</span>{credential}
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </div>
  </section>
);

export default Hero;
