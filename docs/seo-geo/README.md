# Monthly SEO / GEO audit

Hands in Clay uses a **Cursor Automation** that audits on-page SEO and local GEO each month and opens a pull request with the report. It does **not** change the live site.

## What it is

| Piece | Value |
|-------|--------|
| Name | Monthly SEO/GEO Audit |
| Repo / branch | `SerBK888/hands-in-clay` · `main` |
| Schedule | 1st of each month at **09:00** (`0 9 1 * *`) |
| Output | PR only (audit in the PR body; optional markdown under `audits/`) |
| Memory | On — so runs can compare with the previous month |
| Site changes | None — report only |

**GEO** here means local / geographic search for the studio on **Pelješac, southern Dalmatia, Croatia** (place names, regional intent, NAP consistency, wrong city/country bugs). It is not a redesign pass.

## How it is made

1. A **scheduled Cursor Automation** checks out this repo on `main`.
2. A cloud agent runs the audit instructions (see below).
3. Agent memory stores prior findings so the next run can note what improved or regressed.
4. The agent opens a **PR** whose body is the full audit. It may also add one file like `audits/seo-geo-YYYY-MM.md`.
5. You review and merge (or close) the PR. Merging the audit file keeps a history in the repo; the site code stays untouched unless you apply fixes in a separate PR.

Cloud compute for Automations is configured in the [Cloud Agents dashboard](https://cursor.com/dashboard?tab=cloud-agents).

### Agent instructions

These are the instructions the automation should use:

> Check out this site. Audit on-page SEO and GEO for a pottery studio on Pelješac, southern Dalmatia, Croatia. Weight local/GEO signals for Pelješac and Dalmatia (place names, regional intent, language/locale, maps/NAP consistency, metadata, headings, structured data gaps, crawlability, internal linking, content mismatches like wrong city/country). Compare with the previous run if memory has one. Do not change the live site. Open a PR whose body is the full audit, optionally with one markdown file like `audits/seo-geo-YYYY-MM.md`. Prioritize findings; separate must-fix vs nice-to-have; no redesign suggestions.

### What each run should check

- **Metadata** — titles, descriptions, Open Graph / social tags, locale
- **Headings & content** — hierarchy, keyword/local relevance without stuffing
- **Local / GEO** — Pelješac, Dalmatia, Croatia signals; maps/NAP consistency; stale wrong locations (e.g. Portland, OR in metadata)
- **Structured data** — gaps for LocalBusiness / Organization / FAQ where useful
- **Crawlability** — sitemap, robots, indexable routes, internal links
- **Month-over-month** — what changed since the last audit (if memory has one)

Findings should be prioritized as **must-fix** vs **nice-to-have**. No redesign suggestions.

## How to use it

### Review a monthly run

1. Open the PR the automation creates (title/body will be the audit).
2. Skim **must-fix** first (wrong country/city, missing critical metadata, broken crawl paths).
3. Optionally keep the report by merging so `audits/seo-geo-YYYY-MM.md` lands on `main`.
4. Apply real site fixes in a **separate** PR (or hand them to a coding agent). Do not expect this automation to edit production pages.

### Run it outside the schedule

- In Cursor → **Automations**, open **Monthly SEO/GEO Audit** and use **Run now** (or the equivalent manual trigger).
- Or start a one-off cloud/agent chat with the same instructions above, pointing at this repo.

### Edit the automation

1. Open Cursor → **Automations**.
2. Edit **Monthly SEO/GEO Audit**.
3. Adjust schedule, repo/branch, or the instructions paste above.
4. Confirm the editor’s timezone matches the intended **09:00**.
5. Save.

### Where reports live

| Location | Purpose |
|----------|---------|
| PR body | Full audit every run |
| `audits/seo-geo-YYYY-MM.md` | Optional committed history when you merge the report PR |

Create the `audits/` folder on first merge if it does not exist yet.

## Guardrails

- **Do not** let this automation edit live page copy, components, or deploy config.
- **Do** treat wrong location/country metadata as must-fix (the site has previously leaked non-Croatia locations).
- Scope stays **Pelješac / southern Dalmatia / Croatia** — not Portland or other stub locations.
- Notifications are **PR-only** (no email/Slack unless you add that later).

## Related site entry points

Current on-page metadata lives mainly in:

- `app/layout.tsx` — root title / description
- `app/gallery/page.tsx` — gallery title / description

Local copy (e.g. Croatia) also appears in footer and other sections; the monthly audit should flag mismatches between metadata and visible content.
