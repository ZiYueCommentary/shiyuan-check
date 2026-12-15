export type CitationVerdict = 'direct' | 'trace' | 'avoid';

export interface HistoricalSource {
  id: string;
  title: string;
  aliases: string[];
  dynasty: string;
  author: string;
  genre: string;
  verdict: CitationVerdict;
  summary: string;
  recommendedSources: string[];
  citationNote: string;
}
