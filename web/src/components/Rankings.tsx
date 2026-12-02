import { useEffect, useMemo, useRef, useState } from "react";
import { dict, type Dict, type Lang } from "../lib/i18n";
import type { Cell, Column, Grade, Oil, RankingId, Riding } from "../lib/types";

const RANKING_IDS: RankingId[] = ["protection", "performance", "value"];
const GROUP_START = new Set(["sport_score", "price", "kv40", "city_km", "hwy_km"]);
const NUMERIC = new Set(["num", "price", "km"]);
// The interval and Taka/km columns exist for both riding styles; only the chosen pair is shown.
const RIDING_KEYS: Record<Riding, Record<string, "km" | "tk">> = {
  city: { city_km: "km", tk_city: "tk" },
  hwy: { hwy_km: "km", tk_hwy: "tk" },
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
  if (RANKING_IDS.some((r) => r === rank)) s.rank = rank as RankingId;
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
  sortable: string;
}) {
  const active = props.state.sort === props.sortKey;
  const end = props.align === "end";
  return (
    <th scope="col" aria-sort={active ? props.state.dir : undefined} className={`p-0 align-bottom font-normal ${props.className ?? ""}`}>
      <button
        type="button"
        aria-description={props.sortable}
        onClick={() => props.onSort(props.sortKey)}
        className={`flex min-h-11 w-full cursor-pointer flex-col justify-end gap-0.5 px-2 py-1.5 @2xl:min-h-6 @2xl:px-2.5 @2xl:py-2 hover:bg-[color-mix(in_oklab,var(--c-rule)_25%,transparent)] ${end ? "items-end text-right" : "items-start text-left"}`}
      >
        <span className={`flex items-center gap-1 text-[13px] leading-tight font-semibold ${active ? "text-amber" : "text-ink"}`}>
          {props.label}
          <SortIcon />
        </span>
        {props.unit ? <span className="hidden text-[11.5px] leading-tight text-muted @2xl:block">{props.unit}</span> : null}
        {props.unit?.includes(",") ? <span className="text-[11.5px] leading-tight text-muted @2xl:hidden">{props.unit.split(",")[0]}</span> : null}
        {props.warn ? (
          <span className="mt-0.5 hidden rounded bg-warn-fill px-1.5 py-px text-[11px] leading-tight font-semibold whitespace-nowrap text-warn @2xl:inline">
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

function DataCell({ col, cell, t }: { col: Column; cell: Cell; t: Dict }) {
  const na = cell.t === "—";
  const tone = cell.m === "best" ? "best bg-best-fill text-best font-semibold" : cell.m === "worst" ? "worst bg-worst-fill text-worst" : na ? "text-muted" : "";
  const sub = col.kind === "jaso" && cell.sub != null ? t.jaso[cell.sub] ?? (cell.sub === "not stated" ? "" : cell.sub) : cell.sub;
  return (
    <td
      className={`border-b border-line px-2 py-1 text-[13.5px] whitespace-nowrap @2xl:px-2.5 @2xl:text-[14px] ${NUMERIC.has(col.kind) ? "text-right" : "text-left"} ${GROUP_START.has(col.key) ? "border-l border-l-rule" : ""} ${tone}`}
    >
      {cell.t}
      {sub ? <span className="ml-1.5 text-[11.5px] font-normal opacity-80">{sub}</span> : null}
    </td>
  );
}

export default function Rankings({ grades, lang }: { grades: Grade[]; lang: Lang }) {
  const t = dict[lang];
  const RANKINGS = RANKING_IDS.map((id) => ({ id, label: t.rankings[id] }));
  const RIDING: { id: Riding; label: string }[] = [
    { id: "city", label: t.riding.city },
    { id: "hwy", label: t.riding.hwy },
  ];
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
        .map((c) => (c.key in RIDING_KEYS[state.ride] ? { ...c, label: t.ridingCols[RIDING_KEYS[state.ride][c.key]] } : c)),
    [g, state.ride, t],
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
    const label = key === "rank" ? t.rank : key === "name" ? t.name : columns.find((c) => c.key === key)?.label ?? key;
    update({ sort: key, dir });
    setStatus(t.sortedBy(label, dir));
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

  const f = t.faq;
  const faq: [string, React.ReactNode][] = [
    [f.ranking.q, f.ranking.a.map((para) => <p key={para}>{para}</p>)],
    [
      f.sport.q,
      <>
        <p>{f.sport.intro}</p>
        <table className="w-full max-w-xl border-collapse text-[14px]">
          <thead>
            <tr className="border-b border-rule text-left text-ink">
              <th scope="col" className="py-1.5 pr-4 font-semibold">{f.sport.head[0]}</th>
              <th scope="col" className="py-1.5 text-right font-semibold">{f.sport.head[1]}</th>
            </tr>
          </thead>
          <tbody>
            {f.sport.rows.map(([feature, points], i) => {
              const total = i === f.sport.rows.length - 1;
              return (
                <tr key={feature} className={total ? "border-t border-rule font-semibold text-ink" : "border-b border-line"}>
                  <td className="py-1.5 pr-4">{feature}</td>
                  <td className="py-1.5 text-right tabular-nums">{points}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <p>{f.sport.outro}</p>
      </>,
    ],
    [f.tested.q, <p>{f.tested.a}</p>],
    [f.jaso.q, <p>{f.jaso.a}</p>],
    [f.interval.q, <p>{f.interval.a}</p>],
    [f.tbn.q, <p>{f.tbn.a}</p>],
    [f.prices.q, <p>{`${g.notes.prices} ${f.prices.after}`}</p>],
    [f.missing.q, <p>{g.notes.excluded}</p>],
    [f.sources.q, <p>{`${g.sources} ${f.sources.after}`}</p>],
  ];

  return (
    <div className="@container">
      <section className="mb-5 max-w-[68rem]">
        <h1 className="text-[clamp(1.6rem,1rem+2.4vw,2.85rem)] leading-[1.05] font-extrabold tracking-[-0.01em] text-balance [font-stretch:125%]">
          {title.split(g.grade).flatMap((part, i) => (i === 0 ? [part] : [<span key={i} className="whitespace-nowrap">{g.grade}</span>, part]))}
        </h1>
        <p className="mt-3 hidden max-w-[72ch] text-[15.5px] leading-relaxed text-muted text-pretty @2xl:block">{ranking.lede}</p>
        <details className="mt-2 @2xl:hidden">
          <summary className="flex min-h-11 items-center gap-2 text-[14px] font-semibold text-muted">
            <svg className="chev size-3" viewBox="0 0 12 12" aria-hidden="true">
              <path d="M4 2l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.8" />
            </svg>
            {t.howRanking}
          </summary>
          <p className="pb-1 text-[14.5px] leading-relaxed text-muted text-pretty">{ranking.lede}</p>
        </details>
      </section>

      <section aria-label={t.options} className="mb-4 flex flex-col gap-2 @2xl:flex-row @2xl:flex-wrap @2xl:items-end @2xl:gap-x-6 @2xl:gap-y-3">
        <Segmented id="grade" label={t.grade} items={grades.map((x) => ({ id: x.slug, label: x.grade }))} value={g.slug} onChange={pickGrade} />
        <Segmented id="rank" label={t.rankBy} items={RANKINGS} value={state.rank} onChange={pickRanking} />
        <div className="hidden @2xl:contents">
          <Segmented id="type" label={t.oilType} items={[{ id: "all", label: t.all }, ...g.types]} value={type} onChange={(t) => update({ type: t })} />
          <Segmented id="ride" label={t.yourRiding} items={RIDING} value={state.ride} onChange={pickRiding} />
        </div>
        <div className="mt-1 flex items-end gap-2 @2xl:mt-0 @2xl:max-w-xs @2xl:min-w-[13rem] @2xl:flex-1">
          <div className="flex min-w-0 flex-1 flex-col gap-1.5">
            <label htmlFor="search" className="sr-only text-[13px] text-muted @2xl:not-sr-only">
              {t.find}
            </label>
            <input
              id="search"
              type="search"
              autoComplete="off"
              placeholder={t.findPlaceholder}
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
            {t.filterSort}
            {changed ? (
              <span className="grid size-5 place-items-center rounded-full bg-amber-fill text-[12px] text-amber-ink" aria-label={t.changed(changed)}>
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
            <dd className="text-right text-[14.5px] font-semibold @2xl:text-left @2xl:text-[15px]">{p.name ?? t.noneYet}</dd>
          </div>
        ))}
      </dl>

      <div className="mb-2 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 text-[13px] text-muted">
        <p>{t.showing(rows.length, g.oils.length, g.label, g.updated, g.region)}</p>
        <p className="hidden @2xl:block">{t.sortHint}</p>
        <p className="@2xl:hidden">{t.swipeHint}</p>
        <p className="rounded bg-warn-fill px-1.5 font-semibold text-warn @2xl:hidden">{t.pricesOld}</p>
      </div>

      <div
        className="table-scroll rounded-xl border border-line bg-surface"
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
              <HeaderCell label={t.oil} unit={t.oilUnit(g.grade)} sortKey="rank" state={state} onSort={onSort} sortable={t.sortable} className="col-name border-b border-rule" />
              {columns.map((c) => (
                <HeaderCell
                  key={c.key}
                  label={c.label}
                  unit={c.unit}
                  warn={c.warn}
                  sortKey={c.key}
                  state={state}
                  onSort={onSort}
                  sortable={t.sortable}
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
                  <th scope="row" className="col-name w-[9.5rem] max-w-[9.5rem] border-b border-line py-1 pr-2 pl-2 text-left font-normal @md:w-[12rem] @md:max-w-[12rem] @2xl:w-[18rem] @2xl:max-w-[18rem] @2xl:px-2.5">
                    <div className="flex items-start gap-1.5 @2xl:gap-2">
                      <span
                        className={`w-4 shrink-0 text-right text-[12px] leading-[1.45] tabular-nums @2xl:w-5 ${
                          rank != null && rank <= 3 ? "font-bold text-amber" : "text-muted"
                        }`}
                      >
                        {rank ?? "–"}
                      </span>
                      <div className="min-w-0">
                        {o.logo ? (
                          <img src={`/${o.logo}`} alt="" loading="lazy" decoding="async" className="brand-logo mb-0.5 h-3.5 w-auto max-w-[4.5rem] object-contain object-left @2xl:h-4" />
                        ) : null}
                        <div className="text-[13.5px] leading-tight font-semibold @2xl:text-[14px] @2xl:text-balance">{o.name}</div>
                        <div className="flex flex-wrap items-center gap-x-2 text-[12px] leading-snug text-muted">
                          {o.sub ? <span className="hidden @md:inline">{o.sub}</span> : null}
                          {o.datasheets.map((href) => (
                            <a
                              key={href}
                              href={`/${href}`}
                              target="_blank"
                              rel="noopener"
                              className="inline-flex min-h-6 items-center font-medium text-amber underline decoration-1 underline-offset-2 hover:decoration-2"
                              aria-label={t.sheetFor(t.sheet[sheetLabel(href)], o.name)}
                            >
                              {sheetLabel(href)}
                            </a>
                          ))}
                        </div>
                      </div>
                    </div>
                  </th>
                  {columns.map((c) => (
                    <DataCell key={c.key} col={c} cell={o.cells[c.key]} t={t} />
                  ))}
                </tr>
              );
            })}
            {rows.length === 0 ? (
              <tr>
                <td colSpan={columns.length + 1} className="px-4 py-8 text-center text-muted">
                  {t.noMatch}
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
            <span className="rounded bg-best-fill px-1.5 font-semibold text-best">{t.legend.green}</span> {t.legend.best}
          </li>
          <li className="flex items-center gap-1.5">
            <span className="rounded bg-worst-fill px-1.5 text-worst">{t.legend.red}</span> {t.legend.worst}
          </li>
          <li>{t.legend.na}</li>
          <li>{t.legend.min}</li>
          <li>{t.legend.sheets}</li>
        </ul>
        <div className="flex flex-wrap items-center gap-2">
          <span>{t.download}</span>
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
        {t.caution}
      </p>

      <section aria-labelledby="notes-title" className="mt-8">
        <h2 id="notes-title" className="mb-2 text-xl font-bold [font-stretch:112%]">
          {t.qa}
        </h2>
        <div className="divide-y divide-line border-y border-line">
          {faq.map(([q, a]) => (
            <details key={q} className="group">
              <summary className="flex min-h-11 items-center gap-2 py-2 text-[15px] font-semibold">
                <svg className="chev size-3 text-muted" viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M4 2l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.8" />
                </svg>
                {q}
              </summary>
              <div className="flex max-w-[78ch] flex-col gap-2.5 pb-4 pl-5 text-[14.5px] leading-relaxed text-muted">{a}</div>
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
            {t.filterSort}
          </h1>
          <form method="dialog">
            <button type="submit" className="grid size-11 place-items-center rounded-lg text-muted active:bg-band">
              <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
                <path d="M4 4l10 10M14 4 4 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <span className="sr-only">{t.close}</span>
            </button>
          </form>
        </div>
        <div className="flex flex-col gap-4 overflow-y-auto px-4 py-4">
          <Segmented stacked id="m-type" label={t.oilType} items={[{ id: "all", label: t.all }, ...g.types]} value={type} onChange={(t) => update({ type: t })} />
          <Segmented stacked id="m-ride" label={t.yourRidingLong} items={RIDING} value={state.ride} onChange={pickRiding} />
          <div className="flex flex-col gap-1.5">
            <label htmlFor="m-sort" className="text-[13px] text-muted">
              {t.sortBy}
            </label>
            <select
              id="m-sort"
              value={state.sort}
              onChange={(e) => update({ sort: e.target.value, dir: "ascending" })}
              className="h-11 rounded-lg border border-rule bg-surface px-3 text-[16px]"
            >
              <option value="rank">{t.sortRank}</option>
              <option value="name">{t.sortName}</option>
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
            label={t.order}
            items={[
              { id: "ascending", label: t.asc },
              { id: "descending", label: t.desc },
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
            {t.reset}
          </button>
          <button type="submit" className="h-11 flex-1 rounded-lg bg-ink text-[15px] font-semibold text-page active:opacity-90">
            {t.show(rows.length)}
          </button>
        </form>
      </dialog>
    </div>
  );
}
