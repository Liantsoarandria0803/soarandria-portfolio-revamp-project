import {
  Bot, BrainCircuit, Database, FileText, GraduationCap, Languages, Mic, Network, Satellite, ScanText,
} from 'lucide-react';

const artwork = {
  maia: { icon: GraduationCap, label: 'AI learning' },
  malagasy: { icon: Languages, label: 'Malagasy language model' },
  retrieval: { icon: Database, label: 'Document retrieval' },
  documents: { icon: FileText, label: 'Document generation' },
  network: { icon: Network, label: 'Network classification' },
  assistant: { icon: Bot, label: 'AI assistant' },
  wakeword: { icon: Mic, label: 'Custom wake-word API' },
  ocr: { icon: ScanText, label: 'Medical OCR and information extraction' },
  cubesat: { icon: Satellite, label: 'Satellite image classification' },
  generalization: { icon: BrainCircuit, label: 'Deep learning research' },
} as const;

type ArtworkVariant = keyof typeof artwork;

const ProjectArtwork = ({ variant, title }: { variant: ArtworkVariant; title: string }) => {
  const { icon: Icon, label } = artwork[variant];

  return (
    <div role="img" aria-label={`${title}: ${label}`} className="project-artwork">
      <span aria-hidden="true" className="artwork-index">LR / AI SYSTEMS</span>
      <Icon aria-hidden="true" className="artwork-icon" strokeWidth={1.25} />
      <span aria-hidden="true" className="artwork-label">{label}</span>
    </div>
  );
};

export default ProjectArtwork;
