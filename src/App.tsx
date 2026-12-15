import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import rawSources from './data/sources.json';
import type { HistoricalSource } from './types/source';
import { SourceCard } from './components/SourceCard';

const SOURCES = rawSources as HistoricalSource[];

const QUICK_EXAMPLES = [
  '通鉴纪事本末',
  '史记',
  '资治通鉴',
  '太平御览',
  '今本竹书纪年',
  '三国演义',
];

function normalizeQuery(input: string): string {
  return input.replace(/[《》\s]/g, '').toLowerCase();
}

export function App() {
  const [query, setQuery] = useState('');

  const availableTitles = useMemo(
    () => new Set(SOURCES.map((s) => s.title)),
    []
  );

  const normalizedQuery = normalizeQuery(query);

  const results = useMemo(() => {
    if (!normalizedQuery) return [];

    return SOURCES.filter((item) => {
      const fields = [
        item.title,
        ...item.aliases,
        item.author,
        item.dynasty,
        item.genre,
      ];
      return fields.some((field) =>
        normalizeQuery(field).includes(normalizedQuery)
      );
    }).sort((a, b) => {
      const aExact = normalizeQuery(a.title) === normalizedQuery ? 0 : 1;
      const bExact = normalizeQuery(b.title) === normalizedQuery ? 0 : 1;
      if (aExact !== bExact) return aExact - bExact;
      const aStarts = normalizeQuery(a.title).startsWith(normalizedQuery) ? 0 : 1;
      const bStarts = normalizeQuery(b.title).startsWith(normalizedQuery) ? 0 : 1;
      return aStarts - bStarts;
    });
  }, [normalizedQuery]);

  return (
    <div className="min-h-screen flex flex-col bg-[#faf8f5] text-[#1f1d1a]">
      <main className="mx-auto w-full max-w-2xl flex-1 px-4 pt-14 pb-16 sm:px-6 sm:pt-20">
        {/* 标题区 */}
        <header className="text-center">
          <div className="inline-block border-y border-[#d8cfc0] px-4 py-1 text-xs tracking-[0.25em] text-[#766f65]">
            史料引用核查
          </div>
          <h1 className="font-serif-sc mt-4 text-3xl sm:text-4xl font-bold tracking-wider text-[#1f1d1a]">
            史源鉴
          </h1>
          <p className="mt-2.5 text-sm text-[#5c564e]">
            查询古代文献体例与史源属性，辨析能否直接作为学术参考文献引用
          </p>
        </header>

        {/* 搜索框 */}
        <section className="mt-8">
          <div className="relative">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#8c8478]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="输入文献名、别名、作者或体例（如：通鉴纪事本末、袁枢、类书）"
              aria-label="查询历史文献"
              className="w-full rounded-xl border border-[#d9d0c1] bg-[#fffdf9] py-3.5 pl-12 pr-11 text-[15px] text-[#1f1d1a] placeholder:text-[#9c9387] shadow-[0_2px_10px_rgba(31,29,26,0.03)] outline-none transition focus:border-[#9a5b13] focus:ring-2 focus:ring-[#9a5b13]/15"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="清空搜索"
                className="absolute right-3.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-[#8c8478] hover:bg-[#f2ece1] hover:text-[#1f1d1a] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* 快捷示例 */}
          <div className="mt-3 flex flex-wrap items-center justify-center gap-1.5 text-xs text-[#766f65]">
            <span>常查示例：</span>
            {QUICK_EXAMPLES.map((title) => (
              <button
                key={title}
                type="button"
                onClick={() => setQuery(title)}
                className="rounded-md border border-[#e6dfd3] bg-[#fffdf9] px-2.5 py-1 text-[#5c564e] transition hover:border-[#bcae97] hover:text-[#1f1d1a] cursor-pointer"
              >
                《{title}》
              </button>
            ))}
          </div>
        </section>

        {/* 结果或空状态 */}
        <section className="mt-8">
          {!normalizedQuery ? (
            <div className="rounded-xl border border-dashed border-[#ded6c8] bg-[#fffdf9]/60 p-6 text-center">
              <p className="text-sm text-[#5c564e]">
                已收录 <span className="font-medium text-[#1f1d1a]">{SOURCES.length}</span> 部中国古代史高频核心典籍
              </p>
              <div className="mt-4 flex flex-wrap items-center justify-center gap-3 text-xs">
                <span className="inline-flex items-center gap-1.5 text-[#235d47]">
                  <span className="h-2 w-2 rounded-full bg-[#235d47]" />
                  可直接引用（正史 / 原始档案）
                </span>
                <span className="inline-flex items-center gap-1.5 text-[#9a5b13]">
                  <span className="h-2 w-2 rounded-full bg-[#9a5b13]" />
                  建议溯源（纪事本末 / 类书 / 转引）
                </span>
                <span className="inline-flex items-center gap-1.5 text-[#a6342a]">
                  <span className="h-2 w-2 rounded-full bg-[#a6342a]" />
                  不可作信史（伪书 / 演义）
                </span>
              </div>
            </div>
          ) : results.length > 0 ? (
            <div className="space-y-4">
              <div className="text-xs text-[#766f65]">
                共找到 <span className="font-medium text-[#1f1d1a]">{results.length}</span> 条相关文献
              </div>
              {results.map((source) => (
                <SourceCard
                  key={source.id}
                  source={source}
                  onSelectTitle={setQuery}
                  availableTitles={availableTitles}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-[#e6dfd3] bg-[#fffdf9] p-8 text-center">
              <p className="font-serif-sc text-base font-medium text-[#1f1d1a]">
                暂未收录与「{query.trim()}」相关的文献
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#766f65]">
                当前知识库聚焦于常见正史、纪事本末体、政书、类书及典型伪书演义。
                <br />
                若为二手编纂或辑录文献，学术规范通常建议追查其所据之原始正史或档案。
              </p>
            </div>
          )}
        </section>
      </main>

      <footer className="border-t border-[#ebe4d8] py-5 text-center text-xs text-[#8c8478]">
        史源鉴 · 仅作历史学与史料学常规引用规范参考
      </footer>
    </div>
  );
}

export default App;
