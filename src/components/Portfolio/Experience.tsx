import { BriefcaseBusiness } from 'lucide-react';

const experiences = [
  {
    period: 'June 2026 – Present',
    title: 'AI Engineer Consultant / Contractor',
    company: 'MATSIYA',
    description: 'Contributing to Superfasttt AI, including an intelligent document editor, an AI agent for controlling Excel, and a Windows voice assistant activated with OpenWakeWord. Also contributing to a Space for training and testing custom wake words for the assistant.',
    technologies: ['AI agents', 'Python', 'FastAPI', 'OpenWakeWord', 'ONNX', 'Windows'],
  },
  {
    period: 'May 2025 – Present',
    title: 'AI Research Engineer',
    company: 'LIAM',
    description: 'Work across applied AI research and development, including experimentation, evaluation, deployment, and monitoring of solutions.',
    technologies: ['Python', 'PyTorch', 'TensorFlow', 'FastAPI'],
  },
  {
    period: 'May – July 2025',
    title: 'AI Intern',
    company: 'Thorus AI',
    description: 'Developed and evaluated machine learning and deep learning models, prepared data, and improved ML/DL pipelines.',
    technologies: ['Python', 'TensorFlow', 'PyTorch', 'OpenCV', 'FastAPI'],
  },
  {
    period: 'April – July 2025',
    title: 'Predictive Macroeconomic Modeling',
    company: 'Ministry of Economy and Finance',
    description: 'Designed a multi-equation structural model to forecast more than 80 macroeconomic variables, including GDP, debt, taxation, and investment.',
    technologies: ['Python', 'Pandas', 'NumPy', 'Matplotlib'],
  },
];

const Experience = () => (
  <section id="experience" className="section-shell border-y border-border bg-muted/20">
    <div className="container mx-auto px-4">
      <div className="section-heading flex flex-col gap-4 text-left md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow">Experience</p>
          <h2>Applied work in real technical settings</h2>
          <p className="section-intro">Responsibilities across AI product development, applied research, model evaluation, and economic modeling.</p>
        </div>
        <BriefcaseBusiness aria-hidden="true" className="mb-1 hidden text-primary md:block" size={30} />
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        {experiences.map((experience, index) => (
          <article className="experience-card" key={experience.company}>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <p className="font-mono text-xs text-primary">{experience.period}</p>
              <span className="font-mono text-xs text-muted-foreground">0{index + 1}</span>
            </div>
            <h3 className="text-lg font-semibold">{experience.title}</h3>
            <p className="mb-3 text-sm font-medium text-foreground/70">{experience.company}</p>
            <p className="mb-5 text-sm leading-6 text-muted-foreground">{experience.description}</p>
            <div className="flex flex-wrap gap-2">
              {experience.technologies.map((technology) => <span key={technology} className="tech-tag">{technology}</span>)}
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Experience;
