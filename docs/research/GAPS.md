# Gap-filling brief

Read `build/research/BRIEF.md` first: every rule there applies (scope, field meanings, datasheet handling, JASO checking, no commits, no publishing, only write into `datasheets/<brand>/` and your own output files).

Earlier workers left the oils below with a Bangladesh price but no datasheet figures, or with open questions. Their records are in `build/research/w1-europe.json`, `w2-majors.json`, `w3-asia.json` and `w4-oem-local.json`: read the matching record (including `notes`, `prices` and the file's `doubts`) before you start, so you don't redo what's done.

Your job: for each oil in your list, find the maker's own TDS/PDS for that exact product and grade (official brand sites, regional sites such as Thailand, Malaysia, Indonesia, India, Singapore, UAE, or the maker's PDS/MSDS portals; a regional sheet is fine if you say which region and date in `notes`), download it, and fill the lab fields from it. Also settle the specific question listed for that oil.

Output: `build/research/<your-id>.json` in the same shape as BRIEF.md. In `oils`, put a **complete** replacement record for every oil you touched (copy the old record, then correct and fill it), so the orchestrator can swap it in by grade + name. Keep `name` and `grade` identical to the old record unless the name was wrong, and in that case add `"replaces": "<old name>"`. New oils you find in scope also go in `oils`. If you still can't find a datasheet, keep the record with nulls and say exactly where you looked.
