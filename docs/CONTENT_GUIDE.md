# Content Guide / コンテンツ更新手順

All content lives in typed data files — edit data, not components, wherever possible.

| What | File |
|---|---|
| Profile / education / research interests / cycle | `src/data/profile.ts` |
| Projects (status labels are mandatory) | `src/data/projects.ts` |
| Achievements (keep category distinct: award/selected/finalist/completed/participation/screening) | `src/data/achievements.ts` |
| Publications (empty until real; DOI/BibTeX/ORCID optional, never fabricate) | `src/data/publications.ts` |
| Journal entries | `src/data/journal.ts` |
| Media / talks (verifiable only) | `src/data/media.ts` |
| UI dictionary (ja/en) | `src/lib/i18n.ts` |

## Add an achievement
Append an object to `achievements` with the correct `category`. Never list a contest that was only applied to. Add the official URL to `url` only after verifying it on the organiser's official page.

## Add a publication
Append to `publications` only after publication is confirmed. Fill DOI/BibTeX/ORCID only with real identifiers.

## Add a project feature
Set `status` honestly: `implemented` / `prototype` / `concept` / `future`. The UI renders this as a badge in both languages.

## After editing
Run `npm test && npm run typecheck && npm run build` and re-check `docs/FACT_CHECK_CHECKLIST.md`.
