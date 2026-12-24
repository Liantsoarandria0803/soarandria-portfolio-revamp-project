import { ArrowUpRight, Github } from 'lucide-react';
import ProjectArtwork from './ProjectArtwork';

const projects = [
  {
    title: 'OpenWakeWord for Superfasttt',
    type: 'AI engineering · Speech',
    summary: 'A remote service for training and testing custom wake-word models used by a Windows voice assistant.',
    architecture: 'FastAPI training and test endpoints combine user recordings, synthetic speech samples, and negative examples. Training jobs run asynchronously and produce ONNX models for the client.',
    evidence: 'A public Hugging Face Space provides the training and model-testing workflow. No benchmark results are published.',
    constraints: 'Remote training and ONNX delivery make model lifecycle and client compatibility important. Next, measure missed detections, false activations, and latency across speakers and noisy conditions.',
    artwork: 'wakeword',
    technologies: ['Python', 'FastAPI', 'openWakeWord', 'ONNX', 'Voxtral TTS'],
    url: 'https://huggingface.co/spaces/Liantsoaxx08/OpenWakeWord1',
    linkLabel: 'Open live Space',
  },
  {
    title: 'MAIA — Ianatrav2',
    type: 'AI engineering · Education',
    summary: 'An adaptive learning assistant for preparation for the Gardien de la Paix exam, the baccalaureate, and preparatory classes.',
    architecture: 'A learner profile and diagnostic results guide study sessions. Course material is retrieved with RAG, while the tutor uses Feynman-style explanations and Socratic questions.',
    evidence: 'The application and implementation are documented in the project repository. No evaluation metrics are published.',
    constraints: 'Session quality depends on learner data and relevant course retrieval. Next, evaluate retrieval relevance and learning outcomes with a defined study protocol.',
    artwork: 'maia',
    technologies: ['Python', 'FastAPI', 'Groq', 'RAG'],
    url: 'https://github.com/Liantsoarandria0803/Ianatrav2/tree/main',
    linkLabel: 'View source repository',
  },
  {
    title: 'Document Q&A with RAG',
    type: 'AI engineering · Retrieval',
    summary: 'A document question-answering pipeline designed to ground generated responses in retrieved source passages.',
    architecture: 'Documents are stored in MongoDB, embedded with SentenceTransformers, and indexed in Redis/RediSearch for vector retrieval. An LLM composes answers from retrieved passages.',
    evidence: 'The repository contains the implementation. No retrieval or answer-quality benchmark is published.',
    constraints: 'The separate document store and vector index require consistent updates. Next, measure retrieval recall, answer grounding, and end-to-end latency.',
    artwork: 'retrieval',
    technologies: ['Python', 'MongoDB', 'Redis', 'SentenceTransformers'],
    url: 'https://github.com/Liantsoarandria0803/RAG-reddis-Mongo',
    linkLabel: 'View source repository',
  },
  {
    title: 'Process IQ — Document Generator',
    type: 'Software engineering · APIs',
    summary: 'A backend service for candidate management and generation of administrative documents.',
    architecture: 'The Node.js and TypeScript API integrates with Airtable and generates documents such as CERFA forms and information sheets. OpenAPI is used to document the API.',
    evidence: 'Source code and API documentation are available in the repository.',
    constraints: 'Document correctness depends on input data and template handling. Next, validate generated files against representative cases and document error handling.',
    artwork: 'documents',
    technologies: ['TypeScript', 'Node.js', 'Airtable', 'OpenAPI'],
    url: 'https://github.com/Liantsoarandria0803/ProcessIQFileGenerator',
    linkLabel: 'View source repository',
  },
  {
    title: 'FRIDAY — Multi-Agent AI Assistant',
    type: 'AI engineering · Agents',
    summary: 'An AI assistant for reminders, email interaction, and text generation.',
    architecture: 'The project is presented as a Python-based assistant combining agent workflows with language-model capabilities.',
    evidence: 'A live Hugging Face demo is available. Detailed evaluation results are not published.',
    constraints: 'The public project summary provides limited detail on agent roles and failure handling. Next, document the workflow and measure task completion on a fixed set of tasks.',
    artwork: 'assistant',
    technologies: ['Python', 'AI agents', 'NLP', 'LLMs'],
    url: 'https://huggingface.co/spaces/Liantsoaxx08/Friday',
    linkLabel: 'Open live demo',
  },
  {
    title: 'OCR Pipeline — Medical Information Extraction',
    type: 'AI engineering · OCR & document intelligence',
    summary: 'A FastAPI-based OCR pipeline that extracts text from images and identifies relevant medical information, including multi-column content.',
    architecture: 'Image processing combines OCR and medical information extraction behind a FastAPI REST API. The pipeline supports multi-column text extraction.',
    evidence: 'A public Hugging Face Space provides access to the project.',
    constraints: 'No extraction-quality metrics are listed. Next, evaluate text recognition and information extraction across document types and column layouts.',
    artwork: 'ocr',
    technologies: ['Python', 'FastAPI', 'OCR', 'Information Extraction', 'Docker', 'REST API'],
    url: 'https://huggingface.co/spaces/Liantsoaxx08/OCRpipline',
    linkLabel: 'View Hugging Face Space',
  },
] as const;

const Projects = () => (
  <section id="projects" className="section-shell border-y border-border bg-muted/20">
    <div className="container mx-auto px-4">
      <div className="section-heading">
        <p className="eyebrow">Selected work</p>
        <h2>Selected AI Engineering Projects</h2>
        <p className="section-intro">Systems that connect models, APIs, data, and user-facing applications. Each project describes its architecture and the evidence currently available.</p>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        {projects.map((project, index) => (
          <article className="project-panel" key={project.title}>
            <ProjectArtwork variant={project.artwork} title={project.title} />
            <div className="p-5 md:p-7">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <p className="eyebrow !mb-0">{project.type}</p>
                <span className="font-mono text-xs text-muted-foreground">0{index + 1}</span>
              </div>
              <h3 className="mb-2 text-xl font-semibold">{project.title}</h3>
              <p className="mb-5 leading-7 text-muted-foreground">{project.summary}</p>
              <div className="detail-block">
                <p className="detail-label">Architecture &amp; decisions</p>
                <p>{project.architecture}</p>
              </div>
              <div className="detail-block mt-3">
                <p className="detail-label">Evidence</p>
                <p>{project.evidence}</p>
              </div>
              <div className="detail-block mt-3">
                <p className="detail-label">Constraints &amp; next evaluation</p>
                <p>{project.constraints}</p>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.technologies.map((technology) => <span className="tech-tag" key={technology}>{technology}</span>)}
              </div>
              <a className="project-link mt-6" href={project.url} target="_blank" rel="noopener noreferrer">
                {project.url.includes('huggingface.co') ? <ArrowUpRight aria-hidden="true" size={16} /> : <Github aria-hidden="true" size={16} />}
                {project.linkLabel}
              </a>
            </div>
          </article>
        ))}
      </div>
      <div className="mt-8 text-center">
        <a className="project-link" href="https://github.com/Liantsoarandria0803?tab=repositories" target="_blank" rel="noopener noreferrer">
          <Github aria-hidden="true" size={17} /> Browse all GitHub repositories <ArrowUpRight aria-hidden="true" size={16} />
        </a>
      </div>
    </div>
  </section>
);

export default Projects;
