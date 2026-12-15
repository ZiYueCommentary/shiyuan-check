import { useCallback, useEffect, useMemo, useState } from 'react';
import { Filter, RotateCcw, Search, X } from 'lucide-react';
import rawSources from './data/sources.json';
import type {
  CitationVerdict,
  GenreCategory,
  HistoricalSource,
} from './types/source';
import { SourceCard } from './components/SourceCard';
import { Bookshelf } from './components/Bookshelf';
import { FloatingActions } from './components/FloatingActions';

const SOURCES = rawSources as HistoricalSource[];

const QUICK_EXAMPLES = [
  '通鉴纪事本末',
  '史记',
  '资治通鉴',
  '太平御览',
  '今本竹书纪年',
  '三国演义',
];

type VerdictFilter = 'all' | CitationVerdict;
type GenreFilter = 'all' | GenreCategory;

const VERDICT_OPTIONS: { value: VerdictFilter; label: string; dotClass?: string }[] = [
  { value: 'all', label: '全部状态' },
  { value: 'direct', label: '可直接引用', dotClass: 'bg-[#235d47]' },
  { value: 'trace', label: '建议溯源', dotClass: 'bg-[#9a5b13]' },
  { value: 'avoid', label: '不可作信史', dotClass: 'bg-[#a6342a]' },
];

const GENRE_OPTIONS: { value: GenreFilter; label: string }[] = [
  { value: 'all', label: '全部体例' },
  { value: 'zhengshi', label: '纪传体正史' },
  { value: 'benmo', label: '纪事本末体' },
  { value: 'biannian', label: '编年体 / 实录' },
  { value: 'zhengshu', label: '政书 / 会要' },
  { value: 'leishu', label: '类书' },
  { value: 'biji', label: '方志 / 笔记' },
  { value: 'weiyanyi', label: '伪书 / 演义' },
];

const VALID_VERDICTS = new Set<string>(['direct', 'trace', 'avoid']);
const VALID_GENRES = new Set<string>([
  'zhengshi',
  'benmo',
  'biannian',
  'zhengshu',
  'leishu',
  'biji',
  'weiyanyi',
]);

interface UrlState {
  query: string;
  verdictFilter: VerdictFilter;
  genreFilter: GenreFilter;
  browseAll: boolean;
}

function readUrlState(): UrlState {
  if (typeof window === 'undefined') {
    return { query: '', verdictFilter: 'all', genreFilter: 'all', browseAll: false };
  }
  const params = new URLSearchParams(window.location.search);
  const q = params.get('q') ?? '';
  const v = params.get('verdict') ?? 'all';
  const g = params.get('genre') ?? 'all';
  const all = params.get('all') === '1';

  return {
    query: q,
    verdictFilter: VALID_VERDICTS.has(v) ? (v as VerdictFilter) : 'all',
    genreFilter: VALID_GENRES.has(g) ? (g as GenreFilter) : 'all',
    browseAll: all,
  };
}

function writeUrlState(state: UrlState, replace = false) {
  if (typeof window === 'undefined') return;
  const params = new URLSearchParams();
  if (state.query.trim()) params.set('q', state.query.trim());
  if (state.verdictFilter !== 'all') params.set('verdict', state.verdictFilter);
  if (state.genreFilter !== 'all') params.set('genre', state.genreFilter);
  if (state.browseAll) params.set('all', '1');

  const qs = params.toString();
  const nextUrl = qs ? `${window.location.pathname}?${qs}` : window.location.pathname;
  const currentUrl = `${window.location.pathname}${window.location.search}`;
  if (nextUrl === currentUrl) return;

  if (replace) {
    window.history.replaceState(null, '', nextUrl);
  } else {
    window.history.pushState(null, '', nextUrl);
  }
}

function normalizeQuery(input: string): string {
  return input.replace(/[《》\s]/g, '').toLowerCase();
}

export function App() {
  const initial = useMemo(() => readUrlState(), []);
  const [query, setQuery] = useState(initial.query);
  const [verdictFilter, setVerdictFilter] = useState<VerdictFilter>(initial.verdictFilter);
  const [genreFilter, setGenreFilter] = useState<GenreFilter>(initial.genreFilter);
  const [browseAll, setBrowseAll] = useState(initial.browseAll);

  const sourceById = useMemo(
    () => new Map(SOURCES.map((s) => [s.id, s])),
    []
  );

  // 监听浏览器前进/后退
  useEffect(() => {
    const onPopState = () => {
      const s = readUrlState();
      setQuery(s.query);
      setVerdictFilter(s.verdictFilter);
      setGenreFilter(s.genreFilter);
      setBrowseAll(s.browseAll);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const normalizedQuery = normalizeQuery(query);
  const hasActiveFilter = verdictFilter !== 'all' || genreFilter !== 'all';
  const showResults = Boolean(normalizedQuery) || hasActiveFilter || browseAll;

  const results = useMemo(() => {
    if (!showResults) return [];

    return SOURCES.filter((item) => {
      if (verdictFilter !== 'all' && item.verdict !== verdictFilter) {
        return false;
      }
      if (genreFilter !== 'all' && item.genreCategory !== genreFilter) {
        return false;
      }
      if (!normalizedQuery) return true;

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
      if (!normalizedQuery) return 0;
      const aExact = normalizeQuery(a.title) === normalizedQuery ? 0 : 1;
      const bExact = normalizeQuery(b.title) === normalizedQuery ? 0 : 1;
      if (aExact !== bExact) return aExact - bExact;
      const aStarts = normalizeQuery(a.title).startsWith(normalizedQuery) ? 0 : 1;
      const bStarts = normalizeQuery(b.title).startsWith(normalizedQuery) ? 0 : 1;
      return aStarts - bStarts;
    });
  }, [showResults, verdictFilter, genreFilter, normalizedQuery]);

  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleQueryChange = (next: string) => {
    setQuery(next);
    setBrowseAll(false);
    writeUrlState(
      { query: next, verdictFilter, genreFilter, browseAll: false },
      true
    );
  };

  const handleVerdictChange = (next: VerdictFilter) => {
    setVerdictFilter(next);
    writeUrlState({ query, verdictFilter: next, genreFilter, browseAll });
  };

  const handleGenreChange = (next: GenreFilter) => {
    setGenreFilter(next);
    writeUrlState({ query, verdictFilter, genreFilter: next, browseAll });
  };

  const handleSelectBookTitle = (title: string) => {
    setVerdictFilter('all');
    setGenreFilter('all');
    setBrowseAll(false);
    setQuery(title);
    writeUrlState({
      query: title,
      verdictFilter: 'all',
      genreFilter: 'all',
      browseAll: false,
    });
    scrollToTop();
  };

  const handleSelectSourceById = (sourceId: string) => {
    const target = sourceById.get(sourceId);
    if (!target) return;
    handleSelectBookTitle(target.title);
  };

  const handleBrowseAll = () => {
    setVerdictFilter('all');
    setGenreFilter('all');
    setQuery('');
    setBrowseAll(true);
    writeUrlState({
      query: '',
      verdictFilter: 'all',
      genreFilter: 'all',
      browseAll: true,
    });
    scrollToTop();
  };

  const resetAll = () => {
    setQuery('');
    setVerdictFilter('all');
    setGenreFilter('all');
    setBrowseAll(false);
    writeUrlState({
      query: '',
      verdictFilter: 'all',
      genreFilter: 'all',
      browseAll: false,
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#faf8f5] text-[#1f1d1a]">
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 pt-12 pb-16 sm:px-6 sm:pt-16">
        {/* 标题区 */}
        <header className="text-center">
          <div className="inline-block border-y border-[#d8cfc0] px-4 py-1 text-xs tracking-[0.25em] text-[#766f65]">
            史料引用核查
          </div>
          <h1 className="mt-4">
            <button
              type="button"
              onClick={resetAll}
              title="回到首页"
              className="font-serif-sc text-3xl sm:text-4xl font-bold tracking-wider text-[#1f1d1a] transition-colors hover:text-[#9a5b13] cursor-pointer"
            >
              史源鉴
            </button>
          </h1>
          <p className="mt-2.5 text-sm text-[#5c564e]">
            查询古代文献体例与史源属性，辨析能否直接作为学术参考文献引用
          </p>
        </header>

        {/* 搜索框与筛选器 */}
        <section className="mt-8 space-y-3.5">
          <div className="relative">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#8c8478]" />
            <input
              type="text"
              value={query}
              onChange={(e) => handleQueryChange(e.target.value)}
              placeholder="输入文献名、别名、作者或体例（如：通鉴纪事本末、袁枢、类书）"
              aria-label="查询历史文献"
              className="w-full rounded-xl border border-[#d9d0c1] bg-[#fffdf9] py-3.5 pl-12 pr-11 text-[15px] text-[#1f1d1a] placeholder:text-[#9c9387] shadow-[0_2px_10px_rgba(31,29,26,0.03)] outline-none transition focus:border-[#9a5b13] focus:ring-2 focus:ring-[#9a5b13]/15"
            />
            {query && (
              <button
                type="button"
                onClick={() => handleQueryChange('')}
                aria-label="清空搜索"
                className="absolute right-3.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-[#8c8478] hover:bg-[#f2ece1] hover:text-[#1f1d1a] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* 快捷示例 */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 text-xs text-[#766f65]">
            <span>常查示例：</span>
            {QUICK_EXAMPLES.map((title) => (
              <button
                key={title}
                type="button"
                onClick={() => handleSelectBookTitle(title)}
                className="rounded-md border border-[#e6dfd3] bg-[#fffdf9] px-2.5 py-1 text-[#5c564e] transition hover:border-[#bcae97] hover:text-[#1f1d1a] cursor-pointer"
              >
                《{title}》
              </button>
            ))}
          </div>

          {/* 筛选栏：可引用性 + 体例 */}
          <div className="flex flex-wrap items-center justify-between gap-2.5 rounded-xl border border-[#e6dfd3] bg-[#fffdf9] px-3.5 py-2.5">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1 inline-flex items-center gap-1 text-xs text-[#766f65]">
                <Filter className="h-3.5 w-3.5" />
                筛选：
              </span>
              {VERDICT_OPTIONS.map((opt) => {
                const active = verdictFilter === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => handleVerdictChange(opt.value)}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs transition cursor-pointer ${
                      active
                        ? 'border-[#1f1d1a] bg-[#1f1d1a] text-[#fffdf9]'
                        : 'border-[#e6dfd3] bg-[#faf8f5] text-[#5c564e] hover:border-[#c8beae] hover:text-[#1f1d1a]'
                    }`}
                  >
                    {opt.dotClass && (
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          active ? 'bg-[#fffdf9]' : opt.dotClass
                        }`}
                      />
                    )}
                    <span>{opt.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <select
                value={genreFilter}
                onChange={(e) => handleGenreChange(e.target.value as GenreFilter)}
                aria-label="按体例筛选"
                className="rounded-lg border border-[#dfd7c9] bg-[#faf8f5] px-2.5 py-1 text-xs text-[#1f1d1a] outline-none transition focus:border-[#9a5b13] cursor-pointer"
              >
                {GENRE_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>

              {showResults && (
                <button
                  type="button"
                  onClick={resetAll}
                  title="重置筛选与搜索"
                  className="inline-flex items-center gap-1 rounded-lg border border-[#e6dfd3] px-2 py-1 text-xs text-[#766f65] transition hover:bg-[#f3efe7] hover:text-[#1f1d1a] cursor-pointer"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>重置</span>
                </button>
              )}
            </div>
          </div>
        </section>

        {/* 书架或筛选/搜索结果 */}
        <section className="mt-8">
          {!showResults ? (
            <Bookshelf
              sources={SOURCES}
              onSelectBook={handleSelectBookTitle}
              onBrowseAll={handleBrowseAll}
            />
          ) : results.length > 0 ? (
            <div className="space-y-4">
              <div className="text-xs text-[#766f65]">
                共找到 <span className="font-medium text-[#1f1d1a]">{results.length}</span> 条相关文献
              </div>
              {results.map((source) => (
                <SourceCard
                  key={source.id}
                  source={source}
                  onSelectSourceById={handleSelectSourceById}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-[#e6dfd3] bg-[#fffdf9] p-8 text-center">
              <p className="font-serif-sc text-base font-medium text-[#1f1d1a]">
                暂未找到符合当前条件的文献
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#766f65]">
                可以尝试清空关键词或切换筛选条件。
              </p>
            </div>
          )}
        </section>
      </main>

      <footer className="border-t border-[#ebe4d8] py-5 text-center text-xs text-[#8c8478]">
        史源鉴 · 仅作历史学与史料学常规引用规范参考
      </footer>

      <FloatingActions />
    </div>
  );
}

export default App;
