import { ArrowUpRight, BookOpen, BrainCircuit, FlaskConical } from 'lucide-react';

const focusAreas = [
  {
    icon: BrainCircuit,
    title: 'Machine learning research',
    description: 'Deep learning, Bayesian machine learning, neural network generalization, and careful model evaluation.',
  },
  {
    icon: FlaskConical,
    title: 'Applied AI engineering',
    description: 'End-to-end AI applications, model and API integration, LLM workflows, and practical system design.',
  },
  {
    icon: BookOpen,
    title: 'Mathematical foundations',
    description: 'Graduate training in mathematical sciences informs how I reason about models, experiments, and evidence.',
  },
];

const About = () => (
  <section id="profile" className="section-shell">
    <div className="container mx-auto px-4">
      <div className="section-heading">
        <p className="eyebrow">Profile</p>
        <h2>Research depth, built into practical AI</h2>
        <p className="section-intro">I bring together mathematical training, research practice, and software engineering to study machine learning and turn useful ideas into working systems.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {focusAreas.map(({ icon: Icon, title, description }, index) => (
          <article key={title} className="info-card">
            <div className="mb-6 flex items-center justify-between">
              <span className="icon-frame"><Icon aria-hidden="true" size={20} /></span>
              <span className="font-mono text-xs text-muted-foreground">0{index + 1}</span>
            </div>
            <h3 className="mb-2 text-lg font-semibold">{title}</h3>
            <p className="text-sm leading-6 text-muted-foreground">{description}</p>
          </article>
        ))}
      </div>
      <a className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline" href="#research">Explore research work <ArrowUpRight aria-hidden="true" size={16} /></a>
    </div>
  </section>
);

export default About;
