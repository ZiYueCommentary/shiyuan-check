import { CheckCircle2, GitBranch, XCircle } from 'lucide-react';
import type { CitationVerdict } from '../types/source';

interface VerdictConfig {
  label: string;
  badgeClass: string;
  Icon: typeof CheckCircle2;
}

const VERDICT_CONFIG: Record<CitationVerdict, VerdictConfig> = {
  direct: {
    label: '可直接引用',
    badgeClass: 'bg-[#eef6f2] text-[#235d47] border-[#b8d9cb]',
    Icon: CheckCircle2,
  },
  trace: {
    label: '建议溯源（勿直接引）',
    badgeClass: 'bg-[#fdf5ea] text-[#9a5b13] border-[#e8cfa8]',
    Icon: GitBranch,
  },
  avoid: {
    label: '不可作为信史引用',
    badgeClass: 'bg-[#fcefed] text-[#a6342a] border-[#eac3be]',
    Icon: XCircle,
  },
};

export function VerdictBadge({ verdict }: { verdict: CitationVerdict }) {
  const { label, badgeClass, Icon } = VERDICT_CONFIG[verdict];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium tracking-wide ${badgeClass}`}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" />
      <span>{label}</span>
    </span>
  );
}
