# Leak Detection & Repair merge + wave (handoff)

Started 2026-12-03. Leak Detection and Leak Repair merged into one service at `/services/leak-detection-repair/`.

## Done before the wave
- New master page `frontend/app/services/leak-detection-repair/page.tsx` (both old masters merged) and town config `[location]/page.tsx` (localHeadingName, emergencyHeadingName, steps band).
- `content/location-copy/leak-detection-repair.ts` wires only `leak-detection-repair-pilot/index.ts` (no old copy as fallback).
- Old routes, `leak-detection.ts`, `leak-repair.ts` and both `-parts` folders removed (`git rm`).
- 36 links repointed; nav (site.ts, servicePages.ts), servicePages entry, bookingLabels, og-images (+ public/og/leak-detection-repair.png), `[slug]` MASTER_SLUGS, sitemap updated.
- vercel.json: 301s for /services/leak-detection and /services/leak-repair (master and :town, with and without trailing slash).
- Spec: location-writer-pack.md "## Service: Leak Detection & Repair"; page-format.md entry.
- Pilot folder `frontend/content/location-copy/leak-detection-repair-pilot/` (check.mjs, overlap.mjs, build-index.mjs, phrase-cache.mjs). Uniqueness set adds emergency-plumbing-pilot.

## Wave
- 17 writers (l1-l17), same town groups as the Emergency Plumbing wave (see notes/emergency-wave-handoff.md); English Woods and Queensgate not written. Writer IDs in the session scratchpad `writer-map-leak.txt`.

## Still to do after the writers
- Reword pass (pages under 65%, aim 66%+), final check.mjs, figure scan, fact scan (house styles, basements/slabs, years).
- build-index.mjs, tsc, dev check of a few town pages and a redirect read-through.
- Logs: changes.rtf, updated location pages.rtf (Leak Detection and Leak Repair were two "Not updated yet" services of 170 towns each; now one service of 168).
- Commit only when the user says so; push to cincy.

## Update 2026-12-03 (first pass done)
- All 168 pages landed; 167 failed on uniqueness only (avg 49.0%), Fort Thomas passed at 66.9%.
- Reword pass sent to all 17 writers (same agents). Fact fixes in the messages: Mount Lookout upstairs-bathroom lines made conditional; CUF, Delhi Hills, Wilder and the Mount hillside lines kept general. New Miami's village Water Department line is confirmed by its facts file.

## Done 2026-12-03
All 168 pass (see memory for the range), wired (index.ts 168 towns), tsc clean, dev pages load (master lists 168 towns; English Woods 404s). Hand fixes: Kenwood condo boards, Alexandria "young by NKY standards", Ross/Pleasant Run "regular coverage", Crestview Hills "around 1990"; 119 British spellings made American. Logs updated. Not committed.
