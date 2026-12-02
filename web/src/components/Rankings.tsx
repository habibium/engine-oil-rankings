import { useEffect, useMemo, useRef, useState } from "react";
import type { Cell, Column, Grade, Oil, RankingId, Riding } from "../lib/types";

const RANKINGS: { id: RankingId; label: string }[] = [
  { id: "protection", label: "Protection" },
  { id: "performance", label: "Performance" },
  { id: "value", label: "Value" },
];
const RIDING: { id: Riding; label: string }[] = [
  { id: "city", label: "City" },
  { id: "hwy", label: "Highway" },
];
const GROUP_START = new Set(["sport_score", "price", "kv40", "city_km", "hwy_km"]);
const NUMERIC = new Set(["num", "price", "km"]);
const JASO_NOTE: Record<string, string> = {
  registered: "listed",
  "claimed, not on JASO list": "not listed",
  "no number on JASO list": "not listed",
  "number not on JASO list": "not listed",
  "not stated": "",
};
// The interval and Taka/km columns exist for both riding styles; only the chosen pair is shown.
const RIDING_KEYS: Record<Riding, Record<string, string>> = {
  city: { city_km: "Change every", tk_city: "Taka/km" },
  hwy: { hwy_km: "Change every", tk_hwy: "Taka/km" },
};
const SWAP: Record<string, string> = { city_km: "hwy_km", hwy_km: "city_km", tk_city: "tk_hwy", tk_hwy: "tk_city" };

interface State {
  grade: string;
  rank: RankingId;
  type: string;
  ride: Riding;
  sort: string;
  dir: "ascending" | "descending";
}

const collator = new Intl.Collator("en", { numeric: true, sensitivity: "base" });

function readHash(grades: Grade[], fallback: State): State {
  const p = new URLSearchParams(location.hash.slice(1));
  const s = { ...fallback };
  const grade = p.get("grade");
  if (grade && grades.some((g) => g.slug === grade)) s.grade = grade;
  const rank = p.get("rank");
  if (RANKINGS.some((r) => r.id === rank)) s.rank = rank as RankingId;
  if (p.get("type")) s.type = p.get("type")!;
  if (p.get("ride") === "hwy") s.ride = "hwy";
  if (p.get("sort")) {
    s.sort = p.get("sort")!;
    s.dir = p.get("dir") === "desc" ? "descending" : "ascending";
  }
  return s;
}

function writeHash(s: State) {
  const p = new URLSearchParams();
  p.set("grade", s.grade);
  p.set("rank", s.rank);
  if (s.type !== "all") p.set("type", s.type);
  if (s.ride !== "city") p.set("ride", s.ride);
  if (s.sort !== "rank") {
    p.set("sort", s.sort);
    p.set("dir", s.dir === "descending" ? "desc" : "asc");
  }
  history.replaceState(null, "", "#" + p.toString());
}

function Segmented<T extends string>(props: {
  id: string;
  label: string;
  items: { id: T; label: string }[];
  value: T;
  onChange: (id: T) => void;
  stacked?: boolean;
}) {
  const id = `seg-${props.id}`;
  return (
    <div
      className={
        props.stacked
          ? "flex flex-col gap-1.5"
          : "flex flex-col gap-1.5 @min-[22rem]:flex-row @min-[22rem]:items-center @min-[22rem]:gap-3 @2xl:flex-col @2xl:items-start @2xl:gap-1.5"
      }
    >
      <span id={id} className={`shrink-0 text-[13px] text-muted ${props.stacked ? "" : "@min-[22rem]:w-[4.25rem] @2xl:w-auto"}`}>
        {props.label}
      </span>
      <div role="group" aria-labelledby={id} className="flex flex-1 rounded-lg bg-band p-0.5 @2xl:w-fit @2xl:flex-none">
        {props.items.map((it) => (
          <button
            key={it.id}
            type="button"
            aria-pressed={it.id === props.value}
            onClick={() => props.onChange(it.id)}
            className="h-11 flex-1 rounded-md px-2 text-sm whitespace-nowrap @2xl:h-9 @2xl:flex-none @2xl:px-3 text-muted transition-colors hover:text-ink active:scale-[0.98] aria-pressed:bg-[var(--c-seg-on)] aria-pressed:font-semibold aria-pressed:text-ink aria-pressed:shadow-[0_1px_2px_rgb(0_0_0/0.12)]"
          >
            {it.label}
          </button>
        ))}
      </div>
    </div>
  );
}

function SortIcon() {
  return (
    <svg className="sort-icon shrink-0" width="8" height="12" viewBox="0 0 8 12" aria-hidden="true">
      <path className="up" d="M4 0 8 5H0z" fill="currentColor" />
      <path className="down" d="M4 12 0 7h8z" fill="currentColor" />
    </svg>
  );
}

function HeaderCell(props: {
  label: string;
  unit?: string;
  warn?: string;
  sortKey: string;
  state: State;
  onSort: (key: string) => void;
  className?: string;
  align?: "start" | "end";
}) {
  const active = props.state.sort === props.sortKey;
  const end = props.align === "end";
  return (
    <th scope="col" aria-sort={active ? props.state.dir : undefined} className={`p-0 align-bottom font-normal ${props.className ?? ""}`}>
      <button
        type="button"
        aria-description="Sortable"
        onClick={() => props.onSort(props.sortKey)}
        className={`flex min-h-6 w-full cursor-pointer flex-col gap-0.5 px-2.5 py-2 hover:bg-[color-mix(in_oklab,var(--c-rule)_25%,transparent)] ${end ? "items-end text-right" : "items-start text-left"}`}
      >
        <span className={`flex items-center gap-1 text-[13px] leading-tight font-semibold ${active ? "text-amber" : "text-ink"}`}>
          {props.label}
          <SortIcon />
        </span>
        {props.unit ? <span className="text-[11.5px] leading-tight text-muted">{props.unit}</span> : null}
        {props.warn ? (
          <span className="mt-0.5 rounded bg-warn-fill px-1.5 py-px text-[11px] leading-tight font-semibold whitespace-nowrap text-warn">
            {props.warn}
          </span>
        ) : null}
      </button>
    </th>
  );
}

function sheetLabel(href: string) {
  return /(^|[-_])sds([-_.]|$)/.test(href.split("/").pop() ?? "") ? "SDS" : "TDS";
}

function DataCell({ col, cell }: { col: Column; cell: Cell }) {
  const na = cell.t === "—";
  const tone = cell.m === "best" ? "best bg-best-fill text-best font-semibold" : cell.m === "worst" ? "worst bg-worst-fill text-worst" : na ? "text-muted" : "";
  const sub = col.kind === "jaso" && cell.sub != null ? JASO_NOTE[cell.sub] ?? cell.sub : cell.sub;
  return (
    <td
      className={`border-b border-line px-2.5 py-1 text-[14px] whitespace-nowrap ${NUMERIC.has(col.kind) ? "text-right" : "text-left"} ${GROUP_START.has(col.key) ? "border-l border-l-rule" : ""} ${tone}`}
    >
      {cell.t}
      {sub ? <span className="ml-1.5 text-[11.5px] font-normal opacity-80">{sub}</span> : null}
    </td>
  );
}

const LAB = ["kv40", "kv100", "vi", "hths", "flash", "pour", "noack", "tbn", "sa"];

function toneOf(cell: Cell | undefined) {
  if (cell?.m === "best") return "bg-best-fill text-best";
  if (cell?.m === "worst") return "bg-worst-fill text-worst";
  return cell?.t === "—" ? "bg-band/60 text-muted" : "";
}

function Chip({ cell, children }: { cell?: Cell; children: React.ReactNode }) {
  return <li className={`rounded-md px-2 py-0.5 text-[12.5px] font-medium ${toneOf(cell) || "bg-band text-ink"}`}>{children}</li>;
}

function OilCard({ o, rank, columns, ride }: { o: Oil; rank: number | null; columns: Column[]; ride: Riding }) {
  const c = o.cells;
  const byKey = new Map(columns.map((col) => [col.key, col]));
  const jasoNote = c.jaso.sub != null ? JASO_NOTE[c.jaso.sub] ?? c.jaso.sub : "";
  const metrics: [string, Cell][] = [
    ["Sport score", c.sport_score],
    ["Taka/km", c[ride === "city" ? "tk_city" : "tk_hwy"]],
    ["Change every", { ...c[ride === "city" ? "city_km" : "hwy_km"], t: `${c[ride === "city" ? "city_km" : "hwy_km"].t} km` }],
  ];
  return (
    <li className="border-b border-line px-3 py-3.5 last:border-b-0">
      <div className="flex gap-3">
        <span
          className={`mt-0.5 grid size-7 shrink-0 place-items-center rounded-full text-[13px] font-bold ${
            rank != null && rank <= 3 ? "bg-amber-fill text-amber-ink" : "text-muted ring-1 ring-rule ring-inset"
          }`}
        >
          {rank ?? "–"}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-[15.5px] leading-tight font-semibold text-balance">{o.name}</h3>
            <span className={`shrink-0 rounded-md px-1.5 text-[15.5px] font-semibold tabular-nums ${toneOf(c.price)}`}>{c.price.t}</span>
          </div>
          {o.sub ? <p className="mt-0.5 text-[12.5px] text-muted">{o.sub}</p> : null}
          <ul className="mt-2 flex flex-wrap gap-1.5" aria-label="Specification">
            <Chip cell={c.type}>{c.type.t}</Chip>
            {c.ester.t === "Yes" ? <Chip cell={c.ester}>Ester</Chip> : null}
            {c.api.t !== "—" ? <Chip cell={c.api}>API {c.api.t}</Chip> : null}
            <Chip cell={c.jaso}>
              JASO {c.jaso.t}
              {jasoNote ? `, ${jasoNote}` : ""}
            </Chip>
          </ul>
          <dl className="mt-2.5 grid grid-cols-3 gap-1.5">
            {metrics.map(([label, cell]) => (
              <div key={label} className={`rounded-md px-2 py-1.5 ${toneOf(cell) || "bg-band/60"}`}>
                <dt className="text-[11.5px] leading-tight opacity-80">{label}</dt>
                <dd className="text-[15px] leading-snug font-semibold tabular-nums">{cell.t}</dd>
              </div>
            ))}
          </dl>
          <details className="mt-2">
            <summary className="flex min-h-11 items-center gap-2 text-[14px] font-semibold text-amber">
              <svg className="chev size-3" viewBox="0 0 12 12" aria-hidden="true">
                <path d="M4 2l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.8" />
              </svg>
              Lab data and datasheets
            </summary>
            <dl className="grid grid-cols-2 gap-1.5 pb-1">
              {LAB.map((key) => {
                const col = byKey.get(key);
                const cell = c[key];
                if (!col || !cell) return null;
                return (
                  <div key={key} className={`rounded-md px-2 py-1.5 ${toneOf(cell) || "bg-band/60"}`}>
                    <dt className="text-[12px] leading-tight font-medium">{col.label}</dt>
                    <dd className="text-[15px] font-semibold tabular-nums">{cell.t}</dd>
                    <dd className="text-[11.5px] leading-tight opacity-75">{col.unit}</dd>
                  </div>
                );
              })}
            </dl>
            <div className="mt-2 flex flex-wrap gap-2">
              {o.datasheets.map((href, i) => (
                <a
                  key={href}
                  href={`/${href}`}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex h-11 items-center rounded-lg border border-rule px-3 text-[14px] font-semibold active:bg-band"
                >
                  {sheetLabel(href) === "SDS" ? "Safety data sheet" : "Technical data sheet"}
                  {o.datasheets.filter((h) => sheetLabel(h) === sheetLabel(href)).length > 1 ? ` ${i + 1}` : ""}
                </a>
              ))}
            </div>
          </details>
        </div>
      </div>
    </li>
  );
}

export default function Rankings({ grades }: { grades: Grade[] }) {
  const initial: State = { grade: grades[0].slug, rank: "protection", type: "all", ride: "city", sort: "rank", dir: "ascending" };
  const [state, setState] = useState<State>(initial);
  const [query, setQuery] = useState("");
  const [ready, setReady] = useState(false);
  const [status, setStatus] = useState("");

  useEffect(() => {
    setState(readHash(grades, initial));
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) writeHash(state);
  }, [state, ready]);

  const g = grades.find((x) => x.slug === state.grade) ?? grades[0];
  const ranking = g.rankings[state.rank];
  const type = g.types.some((t) => t.id === state.type) ? state.type : "all";

  const columns = useMemo(
    () =>
      g.columns
        .filter((c) => !(c.key in SWAP) || c.key in RIDING_KEYS[state.ride])
        .map((c) => (c.key in RIDING_KEYS[state.ride] ? { ...c, label: RIDING_KEYS[state.ride][c.key] } : c)),
    [g, state.ride],
  );

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    const pos = new Map(ranking.order.map((id, i) => [id, i]));
    const sign = state.dir === "ascending" ? 1 : -1;
    const value = (o: Oil): number | string | null => {
      if (state.sort === "rank") return ranking.rank[o.id] ?? null;
      if (state.sort === "name") return o.name;
      return o.cells[state.sort]?.v ?? null;
    };
    return g.oils
      .filter((o) => (type === "all" || o.type === type) && (!q || `${o.name} ${o.sub}`.toLowerCase().includes(q)))
      .sort((a, b) => {
        const va = value(a);
        const vb = value(b);
        // Missing values stay at the bottom whichever way the column is sorted.
        if (va == null && vb != null) return 1;
        if (vb == null && va != null) return -1;
        if (va != null && vb != null && va !== vb) {
          return sign * (typeof va === "string" ? collator.compare(va, vb as string) : va < (vb as number) ? -1 : 1);
        }
        return (pos.get(a.id) ?? 0) - (pos.get(b.id) ?? 0);
      });
  }, [g, ranking, type, query, state.sort, state.dir]);

  const update = (patch: Partial<State>) => setState((s) => ({ ...s, ...patch }));
  const pickGrade = (slug: string) => update({ grade: slug, sort: "rank", dir: "ascending" });
  const pickRanking = (id: RankingId) => update({ rank: id, sort: "rank", dir: "ascending" });
  const pickRiding = (ride: Riding) =>
    setState((s) => ({ ...s, ride, sort: s.sort in SWAP && !(s.sort in RIDING_KEYS[ride]) ? SWAP[s.sort] : s.sort }));

  const onSort = (key: string) => {
    const dir = state.sort === key && state.dir === "ascending" ? "descending" : "ascending";
    const label = key === "rank" ? "rank" : key === "name" ? "name" : columns.find((c) => c.key === key)?.label ?? key;
    update({ sort: key, dir });
    setStatus(`Sorted by ${label}, ${dir}`);
  };

  const title = ranking.title.split(":")[0];
  const sheet = useRef<HTMLDialogElement>(null);
  const changed = Number(type !== "all") + Number(state.ride !== "city") + Number(state.sort !== "rank");

  useEffect(() => {
    // Light dismiss where <dialog closedby> isn't supported (Safari).
    const d = sheet.current;
    if (!d || "closedBy" in HTMLDialogElement.prototype) return;
    const onClick = (e: MouseEvent) => {
      if (e.target !== d) return;
      const r = d.getBoundingClientRect();
      if (e.clientY < r.top || e.clientY > r.bottom || e.clientX < r.left || e.clientX > r.right) d.close();
    };
    d.addEventListener("click", onClick);
    return () => d.removeEventListener("click", onClick);
  }, []);

  return (
    <div className="@container">
      <section className="mb-5 max-w-[68rem]">
        <h1 className="text-[clamp(1.6rem,1rem+2.4vw,2.85rem)] leading-[1.05] font-extrabold tracking-[-0.01em] text-balance [font-stretch:125%]">
          {title}
        </h1>
        <p className="mt-3 hidden max-w-[72ch] text-[15.5px] leading-relaxed text-muted text-pretty @2xl:block">{ranking.lede}</p>
        <details className="mt-2 @2xl:hidden">
          <summary className="flex min-h-11 items-center gap-2 text-[14px] font-semibold text-muted">
            <svg className="chev size-3" viewBox="0 0 12 12" aria-hidden="true">
              <path d="M4 2l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.8" />
            </svg>
            How this ranking works
          </summary>
          <p className="pb-1 text-[14.5px] leading-relaxed text-muted text-pretty">{ranking.lede}</p>
        </details>
      </section>

      <section aria-label="Ranking options" className="mb-4 flex flex-col gap-2 @2xl:flex-row @2xl:flex-wrap @2xl:items-end @2xl:gap-x-6 @2xl:gap-y-3">
        <Segmented id="grade" label="Grade" items={grades.map((x) => ({ id: x.slug, label: x.grade }))} value={g.slug} onChange={pickGrade} />
        <Segmented id="rank" label="Rank by" items={RANKINGS} value={state.rank} onChange={pickRanking} />
        <div className="hidden @2xl:contents">
          <Segmented id="type" label="Oil type" items={[{ id: "all", label: "All" }, ...g.types]} value={type} onChange={(t) => update({ type: t })} />
          <Segmented id="ride" label="Your riding" items={RIDING} value={state.ride} onChange={pickRiding} />
        </div>
        <div className="mt-1 flex items-end gap-2 @2xl:mt-0 @2xl:max-w-xs @2xl:min-w-[13rem] @2xl:flex-1">
          <div className="flex min-w-0 flex-1 flex-col gap-1.5">
            <label htmlFor="search" className="sr-only text-[13px] text-muted @2xl:not-sr-only">
              Find an oil
            </label>
            <input
              id="search"
              type="search"
              autoComplete="off"
              placeholder="Find a brand or oil"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="h-11 w-full rounded-lg border border-rule bg-surface px-3 text-[16px] placeholder:text-muted @2xl:h-9 @2xl:text-[15px]"
            />
          </div>
          <button
            type="button"
            onClick={() => sheet.current?.showModal()}
            className="inline-flex h-11 shrink-0 items-center gap-2 rounded-lg border border-rule bg-surface px-3.5 text-[15px] font-semibold active:bg-band @2xl:hidden"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M2 4h12M4 8h8M6 12h4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
            Filter and sort
            {changed ? (
              <span className="grid size-5 place-items-center rounded-full bg-amber-fill text-[12px] text-amber-ink" aria-label={`${changed} changed`}>
                {changed}
              </span>
            ) : null}
          </button>
        </div>
      </section>

      <dl className="mb-4 grid gap-y-1.5 border-y border-line py-3 @2xl:flex @2xl:flex-wrap @2xl:gap-x-10 @2xl:gap-y-3">
        {ranking.picks.map((p) => (
          <div key={p.label} className="flex items-baseline justify-between gap-4 @2xl:block">
            <dt className="text-[13px] text-muted">{p.label}</dt>
            <dd className="text-right text-[14.5px] font-semibold @2xl:text-left @2xl:text-[15px]">{p.name ?? "None yet"}</dd>
          </div>
        ))}
      </dl>

      <div className="mb-2 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 text-[13px] text-muted">
        <p>
          Showing {rows.length} of {g.oils.length} {g.label}. Prices from {g.updated}, {g.region}.
        </p>
        <p className="hidden @2xl:block">Select a column heading to sort by it; select it again to reverse.</p>
        <p className="rounded bg-warn-fill px-1.5 font-semibold text-warn @2xl:hidden">Prices could be out of date</p>
      </div>

      <section aria-labelledby="list-title" className="rounded-xl border border-line bg-surface @2xl:hidden">
        <h2 id="list-title" className="sr-only">
          {ranking.title}
        </h2>
        <ol>
          {rows.map((o) => (
            <OilCard key={o.id} o={o} rank={ranking.rank[o.id] ?? null} columns={columns} ride={state.ride} />
          ))}
        </ol>
        {rows.length === 0 ? <p className="px-4 py-8 text-center text-muted">No oil matches. Clear the search or change the filters.</p> : null}
      </section>

      <div
        className="table-scroll hidden rounded-xl border border-line bg-surface @2xl:block"
        role="region"
        aria-labelledby="table-caption"
        tabIndex={0}
      >
        <table className="oil-table min-w-max">
          <caption id="table-caption" className="sr-only">
            {ranking.title}
          </caption>
          <thead>
            <tr>
              <HeaderCell label="Oil" unit={`${g.grade}, 1 L, by rank`} sortKey="rank" state={state} onSort={onSort} className="col-name border-b border-rule" />
              {columns.map((c) => (
                <HeaderCell
                  key={c.key}
                  label={c.label}
                  unit={c.unit}
                  warn={c.warn}
                  sortKey={c.key}
                  state={state}
                  onSort={onSort}
                  align={NUMERIC.has(c.kind) ? "end" : "start"}
                  className={`border-b border-rule ${GROUP_START.has(c.key) ? "border-l border-l-rule" : ""} ${c.kind === "num" || c.kind === "km" ? "max-w-[7.5rem]" : ""}`}
                />
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((o) => {
              const rank = ranking.rank[o.id];
              return (
                <tr key={o.id}>
                  <th scope="row" className="col-name w-[12.5rem] max-w-[12.5rem] border-b border-line px-2.5 py-1 text-left font-normal sm:w-[18rem] sm:max-w-[18rem]">
                    <div className="flex items-start gap-2">
                      <span
                        className={`mt-px grid size-6 shrink-0 place-items-center rounded-full text-[12px] font-bold ${
                          rank != null && rank <= 3 ? "bg-amber-fill text-amber-ink" : "text-muted ring-1 ring-rule ring-inset"
                        }`}
                      >
                        {rank ?? "–"}
                      </span>
                      <div className="min-w-0">
                        <div className="text-[14px] leading-tight font-semibold text-balance">{o.name}</div>
                        <div className="flex flex-wrap gap-x-2 text-[12px] leading-snug text-muted">
                          {o.sub ? <span>{o.sub}</span> : null}
                          {o.datasheets.map((href) => (
                            <a
                              key={href}
                              href={`/${href}`}
                              target="_blank"
                              rel="noopener"
                              className="font-medium text-amber underline decoration-1 underline-offset-2 hover:decoration-2"
                              aria-label={`${sheetLabel(href) === "SDS" ? "Safety data sheet" : "Technical data sheet"} for ${o.name}`}
                            >
                              {sheetLabel(href)}
                            </a>
                          ))}
                        </div>
                      </div>
                    </div>
                  </th>
                  {columns.map((c) => (
                    <DataCell key={c.key} col={c} cell={o.cells[c.key]} />
                  ))}
                </tr>
              );
            })}
            {rows.length === 0 ? (
              <tr>
                <td colSpan={columns.length + 1} className="px-4 py-8 text-center text-muted">
                  No oil matches. Clear the search or pick another oil type.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
      <p role="status" className="sr-only-status">
        {status}
      </p>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 text-[13px] text-muted">
        <ul className="flex flex-wrap items-center gap-x-5 gap-y-1.5">
          <li className="flex items-center gap-1.5">
            <span className="rounded bg-best-fill px-1.5 font-semibold text-best">Green</span> best in its column
          </li>
          <li className="flex items-center gap-1.5">
            <span className="rounded bg-worst-fill px-1.5 text-worst">Red</span> worst in its column
          </li>
          <li>— not published by the maker</li>
          <li>≥ or &gt; only a minimum is published, so it isn't coloured</li>
          <li>TDS technical data sheet, SDS safety data sheet</li>
        </ul>
        <div className="flex flex-wrap items-center gap-2">
          <span>Download this ranking:</span>
          {[
            ["PDF", ranking.pdf],
            ["PNG", ranking.png],
            ["JSON", `data/${g.slug}.json`],
          ].map(([label, href]) => (
            <a
              key={label}
              href={`/${href}`}
              target="_blank"
              rel="noopener"
              className="inline-flex h-9 items-center rounded-md border border-rule bg-surface px-3 font-semibold text-ink transition-[translate,background-color] hover:-translate-y-px hover:bg-band active:translate-y-0"
            >
              {label}
            </a>
          ))}
        </div>
      </div>

      <p className="mt-8 rounded-lg bg-warn-fill px-4 py-3 text-[14.5px] text-warn">
        Fake and refilled oil is common in Bangladesh. Buy from the official importer or a trusted shop, check the seal before paying,
        and check your bike's owner's manual for the grade it needs.
      </p>

      <section aria-labelledby="notes-title" className="mt-8">
        <h2 id="notes-title" className="mb-2 text-xl font-bold [font-stretch:112%]">
          How to read this
        </h2>
        <div className="divide-y divide-line border-y border-line">
          {[
            [
              "Which interval is yours",
              "City means heavy traffic, ride-hailing work and dusty village roads; highway means long steady rides and touring. Change the oil at the distance shown or every 4 months, whichever comes first, and never later than your bike maker's interval. Semi-synthetic is set at 2,500 km city and 3,500 km highway, synthetic at 3,000 and 4,000 km. Taka/km is the price of one litre divided by the interval.",
            ],
            [
              "TBN and sulfated ash",
              "TBN is the acid-neutralising reserve from detergent additives. Sulfated ash is the metal content of detergent and anti-wear additives; JASO MA2 allows up to 1.2%.",
            ],
            ["Prices and data", g.notes.prices],
            ["What's left out", g.notes.excluded],
            ["Sources", g.sources],
          ].map(([q, a]) => (
            <details key={q} className="group">
              <summary className="flex min-h-11 items-center gap-2 py-2 text-[15px] font-semibold">
                <svg className="chev size-3 text-muted" viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M4 2l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.8" />
                </svg>
                {q}
              </summary>
              <p className="max-w-[78ch] pb-4 pl-5 text-[14.5px] leading-relaxed text-muted">{a}</p>
            </details>
          ))}
        </div>
      </section>

      <dialog
        ref={sheet}
        {...({ closedby: "any" } as object)}
        aria-labelledby="sheet-title"
        className="sheet"
      >
        <div className="flex items-center justify-between border-b border-line px-4 py-2">
          <h1 id="sheet-title" className="text-[17px] font-bold [font-stretch:112%]">
            Filter and sort
          </h1>
          <form method="dialog">
            <button type="submit" className="grid size-11 place-items-center rounded-lg text-muted active:bg-band">
              <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
                <path d="M4 4l10 10M14 4 4 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <span className="sr-only">Close</span>
            </button>
          </form>
        </div>
        <div className="flex flex-col gap-4 overflow-y-auto px-4 py-4">
          <Segmented stacked id="m-type" label="Oil type" items={[{ id: "all", label: "All" }, ...g.types]} value={type} onChange={(t) => update({ type: t })} />
          <Segmented stacked id="m-ride" label="Your riding, for change interval and Taka/km" items={RIDING} value={state.ride} onChange={pickRiding} />
          <div className="flex flex-col gap-1.5">
            <label htmlFor="m-sort" className="text-[13px] text-muted">
              Sort by
            </label>
            <select
              id="m-sort"
              value={state.sort}
              onChange={(e) => update({ sort: e.target.value, dir: "ascending" })}
              className="h-11 rounded-lg border border-rule bg-surface px-3 text-[16px]"
            >
              <option value="rank">Rank in this ranking</option>
              <option value="name">Name</option>
              {columns.map((c) => (
                <option key={c.key} value={c.key}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>
          <Segmented
            stacked
            id="m-dir"
            label="Order"
            items={[
              { id: "ascending", label: "Low to high" },
              { id: "descending", label: "High to low" },
            ]}
            value={state.dir}
            onChange={(dir) => update({ dir })}
          />
        </div>
        <form method="dialog" className="flex gap-2 border-t border-line px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          <button
            type="button"
            onClick={() => update({ type: "all", ride: "city", sort: "rank", dir: "ascending" })}
            className="h-11 rounded-lg border border-rule px-4 text-[15px] font-semibold active:bg-band"
          >
            Reset
          </button>
          <button type="submit" className="h-11 flex-1 rounded-lg bg-ink text-[15px] font-semibold text-page active:opacity-90">
            Show {rows.length} {rows.length === 1 ? "oil" : "oils"}
          </button>
        </form>
      </dialog>
    </div>
  );
}
