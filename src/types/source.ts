export type CitationVerdict = 'direct' | 'trace' | 'avoid';

export type GenreCategory =
  | 'zhengshi'
  | 'benmo'
  | 'biannian'
  | 'zhengshu'
  | 'leishu'
  | 'biji'
  | 'weiyanyi';

export type CrossRefRelation = 'trace' | 'parallel' | 'derived';

export interface CrossReference {
  /** 库内文献 ID；若为库外扩展参考书目可省略 */
  sourceId?: string;
  /** 展示名称（如《资治通鉴》或《宋史·夏国传》） */
  label: string;
  /** 关系类型：trace=溯源原书，parallel=互参校勘，derived=衍生重编/取材 */
  relation: CrossRefRelation;
}

export interface HistoricalSource {
  id: string;
  title: string;
  aliases: string[];
  dynasty: string;
  author: string;
  genre: string;
  genreCategory: GenreCategory;
  verdict: CitationVerdict;
  summary: string;
  /** 交叉引用（库内引用须满足双向相互引用；无相关交叉引用时为空数组，页面显示“暂无”） */
  crossRefs: CrossReference[];
  citationNote: string;
}
