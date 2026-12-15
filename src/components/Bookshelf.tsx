import type { CitationVerdict, HistoricalSource } from '../types/source';

interface BookshelfProps {
  sources: HistoricalSource[];
  onSelectBook: (title: string) => void;
  onBrowseAll: () => void;
}

interface ShelfSection {
  verdict: CitationVerdict;
  title: string;
  subtitle: string;
  bookIds: string[];
  accentBg: string;
  accentBorder: string;
  badgeText: string;
  badgeClass: string;
  spineTint: string;
}

const SHELF_SECTIONS: ShelfSection[] = [
  {
    verdict: 'direct',
    title: '可直接引用',
    subtitle: '正史、实录、原始政书与亲历文献',
    bookIds: [
      'shiji',
      'hanshu',
      'sanguozhi',
      'jiutangshu',
      'xuzizhi-tongjian-changbian',
      'ming-shilu',
      'song-huiyao-jigao',
      'guben-zhushu-jinian',
    ],
    accentBg: 'bg-[#f4f8f5]',
    accentBorder: 'border-[#c6ddd0]',
    badgeText: '可直引',
    badgeClass: 'bg-[#eef6f2] text-[#235d47] border-[#b8d9cb]',
    spineTint: 'bg-[#235d47]',
  },
  {
    verdict: 'trace',
    title: '建议溯源（勿直接引）',
    subtitle: '纪事本末、类书、二手通史与政书',
    bookIds: [
      'tongjian-jishi-benmo',
      'songshi-jishi-benmo',
      'mingshi-jishi-benmo',
      'zizhi-tongjian',
      'taiping-yulan',
      'cefu-yuangui',
      'wenxian-tongkao',
      'shishuo-xinyu',
    ],
    accentBg: 'bg-[#fdf9f2]',
    accentBorder: 'border-[#ead8b8]',
    badgeText: '需溯源',
    badgeClass: 'bg-[#fdf5ea] text-[#9a5b13] border-[#e8cfa8]',
    spineTint: 'bg-[#9a5b13]',
  },
  {
    verdict: 'avoid',
    title: '不可作为信史引用',
    subtitle: '明清演义小说、伪书与志怪笔记',
    bookIds: [
      'jinben-zhushu-jinian',
      'weigwen-shangshu',
      'sanguo-yanyi',
      'dongzhou-lieguozhi',
      'shuoyue-quanzhuan',
      'yuewei-caotang-biji',
    ],
    accentBg: 'bg-[#fcf5f4]',
    accentBorder: 'border-[#eccbc7]',
    badgeText: '不可引',
    badgeClass: 'bg-[#fcefed] text-[#a6342a] border-[#eac3be]',
    spineTint: 'bg-[#a6342a]',
  },
];

export function Bookshelf({ sources, onSelectBook, onBrowseAll }: BookshelfProps) {
  const sourceMap = new Map(sources.map((s) => [s.id, s]));

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#766f65]">
        <span>典籍书架 · 点击任意书卷查看详细判定与溯源</span>
        <button
          type="button"
          onClick={onBrowseAll}
          className="font-medium text-[#9a5b13] underline-offset-4 hover:underline cursor-pointer"
        >
          浏览全部 {sources.length} 部典籍 →
        </button>
      </div>

      {SHELF_SECTIONS.map((shelf) => {
        const books = shelf.bookIds
          .map((id) => sourceMap.get(id))
          .filter((b): b is HistoricalSource => Boolean(b));

        return (
          <section key={shelf.verdict} aria-label={shelf.title}>
            {/* 书架层标题 */}
            <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
              <div className="flex items-center gap-2">
                <span
                  className={`h-2.5 w-2.5 rounded-full ${shelf.spineTint}`}
                />
                <h2 className="font-serif-sc text-base font-semibold text-[#1f1d1a]">
                  {shelf.title}
                </h2>
              </div>
              <span className="text-xs text-[#766f65]">{shelf.subtitle}</span>
            </div>

            {/* 书架格与木质层板 */}
            <div className="relative">
              <div className="grid grid-cols-2 gap-3 px-2 sm:grid-cols-4 sm:gap-3.5">
                {books.map((book) => (
                  <button
                    key={book.id}
                    type="button"
                    onClick={() => onSelectBook(book.title)}
                    className={`group relative flex h-36 flex-col justify-between rounded-r-lg rounded-l-[3px] border ${shelf.accentBorder} ${shelf.accentBg} p-3 text-left shadow-[0_3px_8px_rgba(31,29,26,0.06)] transition-all duration-200 hover:-translate-y-1.5 hover:shadow-[0_8px_16px_rgba(31,29,26,0.1)] cursor-pointer`}
                  >
                    {/* 左侧线装书脊装订线效果 */}
                    <div
                      className={`absolute left-0 top-0 bottom-0 w-1.5 rounded-l-[3px] ${shelf.spineTint} opacity-85`}
                    />
                    <div className="absolute left-2.5 top-3 bottom-3 flex flex-col justify-between pointer-events-none opacity-25">
                      <span className="h-1 w-1 rounded-full bg-[#1f1d1a]" />
                      <span className="h-1 w-1 rounded-full bg-[#1f1d1a]" />
                      <span className="h-1 w-1 rounded-full bg-[#1f1d1a]" />
                      <span className="h-1 w-1 rounded-full bg-[#1f1d1a]" />
                    </div>

                    {/* 书名签条 */}
                    <div className="pl-2.5">
                      <div className="inline-block rounded-sm border border-[#d8cfc0] bg-[#fffdf9] px-1.5 py-0.5 font-serif-sc text-sm font-semibold leading-snug text-[#1f1d1a] group-hover:text-[#9a5b13] transition-colors">
                        {book.title}
                      </div>
                      <div className="mt-1.5 text-[11px] text-[#766f65] line-clamp-1">
                        {book.dynasty} · {book.author}
                      </div>
                    </div>

                    {/* 底部状态标签与体例 */}
                    <div className="pl-2.5 flex items-center justify-between gap-1">
                      <span className="text-[10px] text-[#766f65] truncate">
                        {book.genre.split('（')[0]}
                      </span>
                      <span
                        className={`shrink-0 rounded border px-1.5 py-0.5 text-[10px] font-medium ${shelf.badgeClass}`}
                      >
                        {shelf.badgeText}
                      </span>
                    </div>
                  </button>
                ))}
              </div>

              {/* 木质书架层板 */}
              <div className="mt-1 h-2.5 w-full rounded-sm bg-gradient-to-b from-[#dfd3c0] to-[#cbbba2] shadow-[0_4px_10px_rgba(85,68,46,0.14)]" />
            </div>
          </section>
        );
      })}
    </div>
  );
}
