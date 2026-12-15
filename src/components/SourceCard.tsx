import { ArrowUpRight, BookOpen } from 'lucide-react';
import type { CrossRefRelation, HistoricalSource } from '../types/source';
import { VerdictBadge } from './VerdictBadge';

interface SourceCardProps {
  source: HistoricalSource;
  onSelectSourceById: (sourceId: string) => void;
}

const RELATION_LABEL: Record<CrossRefRelation, string> = {
  trace: '溯源',
  parallel: '互参',
  derived: '衍生',
};

const RELATION_CLASS: Record<CrossRefRelation, string> = {
  trace: 'text-[#9a5b13] bg-[#fdf5ea] border-[#e8cfa8]',
  parallel: 'text-[#235d47] bg-[#eef6f2] border-[#b8d9cb]',
  derived: 'text-[#6c655c] bg-[#f3efe7] border-[#dfd7c9]',
};

export function SourceCard({ source, onSelectSourceById }: SourceCardProps) {
  return (
    <article className="rounded-xl border border-[#e6dfd3] bg-[#fffdf9] p-5 sm:p-6 shadow-[0_2px_12px_rgba(31,29,26,0.03)] transition-colors hover:border-[#d4cab8]">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-baseline gap-2.5">
            <h2 className="font-serif-sc text-xl sm:text-2xl font-semibold text-[#1f1d1a]">
              《{source.title}》
            </h2>
            <span className="text-sm text-[#5c564e]">
              {source.dynasty} · {source.author}
            </span>
          </div>
          <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs text-[#766f65]">
            <span className="inline-flex items-center gap-1 rounded bg-[#f3efe7] px-2 py-0.5 text-[#5c564e]">
              <BookOpen className="h-3 w-3" />
              {source.genre}
            </span>
            {source.aliases.length > 0 && (
              <span>又名：{source.aliases.map((a) => `《${a}》`).join('、')}</span>
            )}
          </div>
        </div>

        <VerdictBadge verdict={source.verdict} />
      </div>

      <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#2c2924]">
        {source.summary}
      </p>

      <div className="mt-4 rounded-lg border border-[#ede6da] bg-[#faf7f1] px-4 py-3">
        <div className="text-xs font-medium text-[#766f65]">交叉引用</div>
        {source.crossRefs.length === 0 ? (
          <p className="mt-1.5 text-xs text-[#8c8478]">暂无</p>
        ) : (
          <div className="mt-2 flex flex-wrap gap-2">
            {source.crossRefs.map((ref) => {
              const relTag = (
                <span
                  className={`rounded border px-1 py-0.2 text-[10px] leading-tight ${RELATION_CLASS[ref.relation]}`}
                >
                  {RELATION_LABEL[ref.relation]}
                </span>
              );

              return ref.sourceId ? (
                <button
                  key={`${ref.sourceId}-${ref.label}`}
                  type="button"
                  onClick={() => onSelectSourceById(ref.sourceId!)}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#dcd3c4] bg-[#fffdf9] px-2.5 py-1 text-xs font-medium text-[#1f1d1a] transition hover:border-[#9a5b13] hover:text-[#9a5b13] cursor-pointer"
                  title={`点击跳转至${ref.label}`}
                >
                  {relTag}
                  <span>{ref.label}</span>
                  <ArrowUpRight className="h-3 w-3 opacity-65" />
                </button>
              ) : (
                <span
                  key={ref.label}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#e6dfd3] bg-[#fffdf9] px-2.5 py-1 text-xs text-[#5c564e]"
                >
                  {relTag}
                  <span>{ref.label}</span>
                </span>
              );
            })}
          </div>
        )}
      </div>

      <div className="mt-4 border-t border-[#efe9df] pt-3 text-xs sm:text-[13px] leading-relaxed text-[#5c564e]">
        <span className="font-medium text-[#3f3b35]">引用提示：</span>
        {source.citationNote}
      </div>
    </article>
  );
}
