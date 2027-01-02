import fs from "node:fs";
import path from "node:path";
import type { Lang } from "./i18n";
import type { Grade } from "./types";

// Written by `npm run data` (src/build_site.py) before every build.
const read = (file: string) => JSON.parse(fs.readFileSync(path.resolve("public/data", file), "utf8"));
const slugs: string[] = read("grades.json").map((g: { slug: string }) => g.slug);

export const loadGrades = (lang: Lang): Grade[] => slugs.map((slug) => read(`${lang === "en" ? "" : "bn/"}${slug}.json`));

/** The first grade is on the home page, so it has no page of its own. */
export const gradePages = () => slugs.slice(1).map((grade) => ({ params: { grade } }));
