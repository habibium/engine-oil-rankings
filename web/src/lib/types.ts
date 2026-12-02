export type RankingId = "protection" | "performance" | "value";
export type Riding = "city" | "hwy";

export interface Column {
  key: string;
  label: string;
  unit: string;
  warn?: string;
  dir: "high" | "low" | null;
  kind: string;
  d?: number;
}

export interface Cell {
  t: string;
  sub: string | null;
  v: number | null;
  m: "best" | "worst" | null;
}

export interface Oil {
  id: string;
  name: string;
  sub: string;
  type: string;
  datasheets: string[];
  logo: string | null;
  cells: Record<string, Cell>;
}

export interface Ranking {
  title: string;
  lede: string;
  picks: { label: string; name: string | null }[];
  order: string[];
  rank: Record<string, number | null>;
  pdf: string;
  png: string;
}

export interface Grade {
  category: string;
  grade: string;
  label: string;
  slug: string;
  region: string;
  updated: string;
  scope: string;
  notes: { prices: string; excluded: string };
  sources: string;
  types: { id: string; label: string }[];
  columns: Column[];
  rankings: Record<RankingId, Ranking>;
  oils: Oil[];
}
