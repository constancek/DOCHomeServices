// Shows which strings of one town share 5-word phrases with other mold pages
// and every Structural Drying [sd], Indoor Air Quality [iaq], Emergency Water Extraction, Water Damage Restoration, Basement Flood Plumbing, After-Flood Plumbing, Gas Service Disconnection, Gas Line Repair,
// Electricity Disconnection, Water Quality, Sump Pump, Plumbing Installation, Garbage Disposal, Faucet Repair,
// Leak Detection & Repair, Emergency Plumbing, Plumbing Repair, Repiping, Pipe Repair, Sewer Repair,
// Sewer Backup Repair, Drain Cleaning and water heater page, so a writer can see what to reword.
// Hits from those folders are tagged [ewe], [wdr], [bflood], [afterflood], [gasdisc], [gasline], [elecdisc], [install],
// [disposal], [faucet], [leak], [emergency], [plumbing], [repipe], [pipe], [sewer], [backup], [drain],
// [whrepair], [whinstall], [whmaint], [tankless], [wq] or [sump]; untagged hits are other mold pages.
// Run from ./frontend:  node content/location-copy/mold-prevention-remediation-pilot/overlap.mjs <slug>
import path from 'path';
import { fileURLToPath } from 'url';
import { strings, shingles, loadDir, otherPhrases } from './phrase-cache.mjs';
const dir = path.dirname(fileURLToPath(import.meta.url));
const target = process.argv[2];
const towns = loadDir(dir);
if (!towns[target]) { console.log(`no one-format file for "${target}"`); process.exit(1); }
const own = new Set(Object.entries(towns).filter(([s]) => s !== target).flatMap(([, x]) => strings(x).flatMap(shingles)));
const TAGS = [['sd', 'structural-drying-pilot'], ['iaq', 'indoor-air-quality-pilot'], ['ewe', 'emergency-water-extraction-pilot'], ['wdr', 'water-damage-restoration-pilot'], ['bflood', 'basement-flood-plumbing-pilot'], ['afterflood', 'after-flood-plumbing-pilot'], ['gasdisc', 'gas-service-disconnection-pilot'], ['gasline', 'gas-line-repair-replacement-pilot'], ['elecdisc', 'electricity-disconnection-pilot'], ['wq', 'water-quality-pilot'], ['sump', 'sump-pumps-pilot'], ['install', 'plumbing-installation-pilot'], ['disposal', 'garbage-disposals-pilot'], ['faucet', 'faucet-repair-replacement-pilot'], ['leak', 'leak-detection-repair-pilot'], ['emergency', 'emergency-plumbing-pilot'], ['plumbing', 'plumbing-repair-pilot'], ['repipe', 'whole-house-repiping-pilot'], ['pipe', 'pipe-repair-replacement-pilot'], ['sewer', 'sewer-repair-replacement-pilot'], ['backup', 'sewer-backup-repair-pilot'], ['drain', 'drain-cleaning-pilot'], ['whrepair', 'water-heater-repair-pilot'], ['whinstall', 'water-heater-installation-pilot'], ['whmaint', 'water-heater-maintenance-pilot'], ['tankless', 'tankless-water-heater-pilot']];
const phraseSets = otherPhrases(TAGS.map(([, d]) => [d, path.join(dir, '..', d)]), 'mold-prevention-remediation');
const others = TAGS.map(([tag, d]) => [tag, phraseSets.get(d)]);
const tagOf = x => { const t = others.find(([, set]) => set.has(x)); return t ? `[${t[0]}] ` : ''; };
for (const s of strings(towns[target])) {
  const sh = shingles(s); const hit = sh.filter(x => own.has(x) || others.some(([, set]) => set.has(x)));
  if (hit.length) console.log(`${hit.length}/${sh.length}  ${s.slice(0, 90)}\n   ${[...new Set(hit)].map(x => tagOf(x) + x).join(' | ')}\n`);
}
