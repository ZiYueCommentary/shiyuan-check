import { ArrowUpRight, BookOpen } from 'lucide-react';
import type { HistoricalSource } from '../types/source';
import { VerdictBadge } from './VerdictBadge';

interface SourceCardProps {
  source: HistoricalSource;
  onSelectTitle: (title: string) => void;
  availableTitles: Set<string>;
}

function extractLookupTitle(text: string): string {
  return text
    .replace(/（[^）]*）/g, '')
    .replace(/[《》]/g, '')
    .split('·')[0]
    .trim();
}

export function SourceCard({ source, onSelectTitle, availableTitles }: SourceCardProps) {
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

      {source.recommendedSources.length > 0 && (
        <div className="mt-4 rounded-lg border border-[#ede6da] bg-[#faf7f1] px-4 py-3">
          <div className="text-xs font-medium text-[#766f65]">推荐溯源书目</div>
          <div className="mt-2 flex flex-wrap gap-2">
            {source.recommendedSources.map((item) => {
              const cleanTitle = extractLookupTitle(item);
              const isClickable = availableTitles.has(cleanTitle);

              return isClickable ? (
                <button
                  key={item}
                  type="button"
                  onClick={() => onSelectTitle(cleanTitle)}
                  className="inline-flex items-center gap-1 rounded-md border border-[#dcd3c4] bg-[#fffdf9] px-2.5 py-1 text-xs font-medium text-[#1f1d1a] transition hover:border-[#9a5b13] hover:text-[#9a5b13] cursor-pointer"
                  title={`点击查询《${cleanTitle}》`}
                >
                  <span>{item}</span>
                  <ArrowUpRight className="h-3 w-3 opacity-65" />
                </button>
              ) : (
                <span
                  key={item}
                  className="inline-flex items-center rounded-md border border-[#e6dfd3] bg-[#fffdf9] px-2.5 py-1 text-xs text-[#5c564e]"
                >
                  {item}
                </span>
              );
            })}
          </div>
        </div>
      )}

      <div className="mt-4 border-t border-[#efe9df] pt-3 text-xs sm:text-[13px] leading-relaxed text-[#5c564e]">
        <span className="font-medium text-[#3f3b35]">引用提示：</span>
        {source.citationNote}
      </div>
    </article>
  );
}
