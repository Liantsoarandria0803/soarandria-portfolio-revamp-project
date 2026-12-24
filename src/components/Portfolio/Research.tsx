import {
  ArrowUpRight,
  AudioLines,
  BookOpenText,
  Github,
  Languages,
  Satellite,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

type ArtworkVariant = 'egofalls' | 'mmcultureqa' | 'cubesat';

const research = [
  {
    title: 'EGOFALLS — Audio-Visual Fall Detection',
    context: 'AI Research · Multimodal Learning · 2026',
    summary:
      'Developing a multimodal fall detection system using egocentric video and audio. The project investigates whether combining visual and audio information can reduce false alarms while maintaining high fall detection recall.',
    method:
      'Using deep learning models for video analysis and audio processing, followed by late score fusion. The evaluation follows a Leave-One-Subject-Out (LOSO) protocol to assess generalization across participants.',
    findings: [
      'Compared ResNet and ResNet-GRU video-based baselines.',
      'ResNet-GRU achieved an AUC of 0.730, compared with 0.639 for ResNet.',
      'Investigating audio-visual fusion to further reduce false alarms.',
    ],
    limitations:
      'Audio-visual fusion is still under investigation. No real-world or clinical validation is claimed.',
    artwork: 'egofalls' as ArtworkVariant,
    tags: [
      'Python',
      'PyTorch',
      'Computer Vision',
      'Audio Processing',
      'Multimodal Learning',
      'LOSO Evaluation',
    ],
    url: 'https://github.com/Liantsoarandria0803/multimodal-fall-detection',
    linkLabel: 'View GitHub Repository',
  },
  {
    title: 'MMCultureQA 2027 — Tanzanian Swahili Visual Question Answering',
    context: 'MMCultureQA 2027 · Multimodal LLMs · Spoken and Textual VQA',
    summary:
      'Investigated two multimodal question-answering tasks: Spoken VQA (an image with a spoken Swahili question) and Textual VQA (an image with a written question).',
    method:
      'Compared Qwen2.5-Omni-3B zero-shot inference with QLoRA fine-tuning using Qwen3-VL-2B and Qwen3-VL-4B, including LLM-only LoRA and visual projector/merger adaptation. Built an ASR–VLM cascade with a Swahili-adapted Whisper model, Qwen3-VL-4B-Instruct, and a custom qwenswahii adapter. Ran 10 Kaggle experiment notebooks on one NVIDIA T4 GPU (16 GiB).',
    findings: [
      'Official blind EvalAI BERTScore-F1: 0.7097 for Spoken VQA using Whisper–Qwen3-VL-4B.',
      'Official blind EvalAI BERTScore-F1: 0.7218 for Textual VQA using Qwen3-VL-4B on a 7,889-example run.',
      'The Swahili-adapted Whisper model achieved 2.9% WER on local-development data.',
      'Also evaluated Precision, Recall, BLEU, and ROUGE-L.',
    ],
    limitations:
      'Evaluation focuses on Tanzanian Swahili. The 2.9% WER is a local-development result; Spoken VQA and Textual VQA BERTScore-F1 values are official blind EvalAI scores.',
    artwork: 'mmcultureqa' as ArtworkVariant,
    tags: [
      'Python',
      'Qwen2.5-Omni-3B',
      'Qwen3-VL-2B/4B',
      'Swahili',
      'QLoRA',
      'Whisper',
      'qwenswahii',
      'BERTScore',
    ],
    url: 'https://github.com/Liantsoarandria0803/mmcultureqa-tanzanian-swahili-vqa',
    linkLabel: 'View GitHub Repository',
  },
  {
    title: 'CubeSat Image Classification',
    context: 'Hack4dev Data Science Hackathon Cascade · Madagascar · 2025',
    summary:
      'Developed a lightweight CNN-based solution as part of a three-person team to classify satellite images into five categories under constrained onboard computational resources.',
    method:
      'Compared lightweight CNN architectures using SeparableConv2D, 128 × 128 image resizing, class weighting, and data augmentation to improve classification efficiency.',
    findings: [
      'Achieved 99.83% accuracy on a blind test set.',
      'Approximately 10× faster inference than the reference model.',
      'Reported inference time of 44.6 seconds versus 445.5 seconds for the reference.',
      'One of 20 qualifying solutions among 48 submissions across 13 regional hackathons; contributed to the joint paper.',
    ],
    limitations:
      'Reported inference time is not an on-device deployment result. Further validation on target hardware would be necessary.',
    artwork: 'cubesat' as ArtworkVariant,
    tags: [
      'Python',
      'CNN',
      'SeparableConv2D',
      'Computer Vision',
      'Model Optimization',
    ],
    url: 'https://www.sciencedirect.com/science/article/pii/S266638992600245X',
    linkLabel: 'Read Research Paper',
  },
] as const;

const artworkConfig: Record<
  ArtworkVariant,
  {
    icon: LucideIcon;
    label: string;
    steps: string[];
  }
> = {
  egofalls: {
    icon: AudioLines,
    label: 'AUDIO-VISUAL FALL DETECTION',
    steps: ['VIDEO', 'AUDIO', 'FUSION'],
  },
  mmcultureqa: {
    icon: Languages,
    label: 'MULTIMODAL LANGUAGE AI',
    steps: ['IMAGE', 'QUESTION', 'ANSWER'],
  },
  cubesat: {
    icon: Satellite,
    label: 'EFFICIENT COMPUTER VISION',
    steps: ['SATELLITE IMAGE', 'CNN', 'CLASSIFICATION'],
  },
};

const ProjectArtwork = ({
  variant,
  title,
  fullHeight = false,
}: {
  variant: ArtworkVariant;
  title: string;
  fullHeight?: boolean;
}) => {
  const { icon: Icon, label, steps } = artworkConfig[variant];

  return (
    <div
      role="img"
      aria-label={`Illustration for ${title}`}
      className={`relative flex min-h-[220px] items-center justify-center overflow-hidden border-b border-white/5 bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 p-6 ${fullHeight ? 'xl:min-h-full' : ''}`}
    >
      <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full border border-blue-400/10" />
      <div className="pointer-events-none absolute -bottom-20 -left-16 h-56 w-56 rounded-full border border-violet-400/10" />

      <div className="relative z-10 text-center">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl border border-blue-400/20 bg-blue-400/10 shadow-lg shadow-blue-950/30">
          <Icon size={38} strokeWidth={1.3} className="text-blue-400" />
        </div>

        <p className="mb-5 text-xs font-semibold tracking-[0.2em] text-blue-300">
          {label}
        </p>

        <div className="pipeline-steps flex flex-wrap justify-center gap-2">
          {steps.map((step) => (
            <span
              key={step}
              className="pipeline-step rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[10px] font-medium tracking-wide text-slate-300"
            >
              {step}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

const Research = () => (
  <section id="research" className="section-shell">
    <div className="container mx-auto px-4">
      <div className="section-heading">
        <p className="eyebrow">Research &amp; Academic Work</p>

        <h2>Research &amp; Academic Projects</h2>

        <p className="section-intro">
          Selected research projects exploring multimodal artificial
          intelligence, low-resource language technologies, and efficient
          deep learning systems.
        </p>
      </div>

      <div className="grid gap-5 xl:grid-cols-2">
        {research.map((project, index) => (
          <article
            className={`research-panel overflow-hidden ${
              index === 0 ? 'xl:col-span-2' : ''
            }`}
            key={project.title}
          >
            <div
              className={
                index === 0
                  ? 'grid xl:grid-cols-[0.9fr_1.1fr]'
                  : 'flex h-full flex-col'
              }
            >
              <ProjectArtwork
                variant={project.artwork}
                title={project.title}
                fullHeight={index === 0}
              />

              <div className="flex flex-1 flex-col p-5 md:p-7">
                <p className="eyebrow">{project.context}</p>

                <h3 className="mb-3 text-xl font-semibold">
                  {project.title}
                </h3>

                <p className="mb-5 leading-7 text-muted-foreground">
                  {project.summary}
                </p>

                <div className="detail-block">
                  <p className="detail-label">Method</p>
                  <p>{project.method}</p>
                </div>

                <div className="detail-block mt-3">
                  <p className="detail-label">Key Findings</p>

                  <ul className="list-disc space-y-1 pl-5">
                    {project.findings.map((finding) => (
                      <li key={finding}>{finding}</li>
                    ))}
                  </ul>
                </div>

                <div className="detail-block mt-3">
                  <p className="detail-label">Limitations &amp; Next Steps</p>
                  <p>{project.limitations}</p>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span className="tech-tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>

                <a
                  className="project-link mt-6"
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {project.url.includes('github.com') ? (
                    <Github aria-hidden="true" size={16} />
                  ) : (
                    <BookOpenText aria-hidden="true" size={16} />
                  )}

                  {project.linkLabel}

                  <ArrowUpRight aria-hidden="true" size={15} />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Research;
