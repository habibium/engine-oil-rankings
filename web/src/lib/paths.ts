import type { Lang } from "./i18n";

export const gradePath = (lang: Lang, slug: string, first: string) =>
  `${lang === "en" ? "/" : "/bn/"}${slug === first ? "" : `${slug}/`}`;
