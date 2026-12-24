import { Braces, Database, FlaskConical, Layers3 } from 'lucide-react';

const groups = [
  {
    icon: FlaskConical,
    label: 'Research topics',
    description: 'Areas I study through graduate work, research reading, and applied projects.',
    items: ['Machine learning', 'Deep learning', 'Bayesian machine learning', 'Neural network generalization', 'Multimodal AI', 'NLP & LLMs', 'Model evaluation'],
  },
  {
    icon: Layers3,
    label: 'AI engineering',
    description: 'Patterns used across the applications and experiments presented here.',
    items: ['Model integration', 'RAG systems', 'AI agent workflows', 'Model training', 'Experimental comparison', 'Inference APIs', 'Async task workflows'],
  },
  {
    icon: Braces,
    label: 'Languages & frameworks',
    description: 'Tools represented in project and experience work.',
    items: ['Python', 'PyTorch', 'TensorFlow', 'FastAPI', 'TypeScript', 'Node.js', 'Streamlit'],
  },
  {
    icon: Database,
    label: 'Data & infrastructure',
    description: 'Storage, retrieval, and delivery technologies used in application work.',
    items: ['MongoDB', 'Redis / RediSearch', 'SentenceTransformers', 'ONNX', 'Airtable', 'OpenAPI', 'Git'],
  },
];

const Skills = () => (
  <section id="skills" className="section-shell border-t border-border bg-muted/20">
    <div className="container mx-auto px-4">
      <div className="section-heading">
        <p className="eyebrow">Technical profile</p>
        <h2>Methods and tools</h2>
        <p className="section-intro">A concise view of the research areas and engineering tools connected to the work shown above.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {groups.map(({ icon: Icon, label, description, items }, index) => (
          <article className="info-card" key={label}>
            <div className="mb-5 flex items-center gap-3">
              <span className="icon-frame"><Icon aria-hidden="true" size={19} /></span>
              <h3 className="text-lg font-semibold">{label}</h3>
              <span className="ml-auto font-mono text-xs text-muted-foreground">0{index + 1}</span>
            </div>
            <p className="mb-5 text-sm leading-6 text-muted-foreground">{description}</p>
            <div className="flex flex-wrap gap-2">
              {items.map((item) => <span className="tech-tag" key={item}>{item}</span>)}
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Skills;
