// Checks every one-format town file in this folder against page-format.md.
// Run from ./frontend:  node content/location-copy/surge-protector-installation-pilot/check.mjs [slug ...]
// Exit code 1 if any checked town fails. Costs no tokens: run it instead of
// asking an agent to check its own work.
// Uniqueness is measured against every other surge protector page AND every
// Electrical Inspections, Electrical Panel Replacement, Home Rewiring and EV
// Charger Installation page,
// including the same town's, with the unrounded score (64.6% fails).
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const dir = path.dirname(fileURLToPath(import.meta.url));
const SAME_SUBJECT = ['electrical-inspections-pilot', 'electrical-panel-replacement-pilot', 'home-rewiring-pilot', 'ev-chargers-pilot'];
const otherDirs = SAME_SUBJECT.map(d => path.join(dir, '..', d));
const SERVICE_WORD = /\bSurge\b/; // every heading must name the service (Surge Protection / Surge Protector)
const BRANDS = /\b(Federal Pacific|FPE|Stab-?Lok|Zinsco|Sylvania|Challenger|Pushmatic|Bulldog|Square D|Siemens|Eaton|Cutler-?Hammer|Murray|Leviton|GE|General Electric|Westinghouse|Wadsworth|Generac|Intermatic|APC|Belkin|Tripp Lite|Ditek|Schneider|Panamax|Furman|Tesla|ChargePoint|JuiceBox|Emporia|Wallbox|Grizzl-?E|Enel X|Ford|Chevy|Chevrolet|Rivian|Hyundai|Kia|Nissan|BMW|Toyota|Volkswagen|VW|Lucid|Polestar|Mach-E|Carrier|Trane|Lennox|Rheem)\b/;
// Surge-specific: no device ratings or figures (no facts file or master page
// gives any): no amp, joule, kA, volt or clamping figures, no warranty amounts.
// The master page's own claims are allowed: lower fire risk from power spikes,
// equipment lasting longer, an attractive feature for buyers (all without figures).
// AMP_LETTER is case-sensitive so "a 2 A..." style ratings are caught.
const AMP_LETTER = /\b\d+ ?(A|kA|V)\b/;
const SERVICE_BANNED = /\b\d+[- ]?(amps?|volts?|joules?|kiloamps?)\b|\bamperes?\b|\bjoules?\b|\bkA\b|clamp(ing)? voltage|\bVPR\b|\bMOVs?\b|\b\d+ ?kWh?\b|\bkilowatts?\b|lightning strikes? (per|a|each) (year|month)|\b\d+ (storms?|strikes?)\b/i;
const BANNED = /—|–|!|7-day|seven-day|\(513\)|586-5107|\bcall now\b|\bcall today\b|8 ?am|8 ?pm|24\/7|around the clock|day or night|\$\d|\bACS\b|\btracts?\b|block group|survey data|birth ?year|birthday|any day of the week|7 days a week|every day(?! heights)|\b\d+-point\b|\bpoint inspection\b|\bAFUE\b|\bSEER2?\b|\bMERV\b|\bHEPA \d|radon|\bAQI\b|air quality index|pollen count|\d+ ?%|\d+ ?percent|\bR-?22\b|\bR-?410A?\b|\bR-?454B?\b|\bR-?32\b|\bPuron\b|\bFreon\b|\btons?\b|\btonnage\b|\bBTUs?\b|efficiency rating|\bvoids?\b|warrant(y|ies)|adds? years|extra years|years longer|\d+ to \d+ years|pays? (back|for itself)|lasts? (about |up to |around )?\d+|lower (your )?(energy |utility |cooling |electric )?bills|save(s)? (on )?energy|\d+ ?percent (less|more|savings)|\d+ ?degrees|°|\b\d+[- ]?(to \d+[- ]?)?months?\b|\b\d+[- ]?inch|\b\d+ ?(to \d+ ?)?(minutes?|mins?|hours?)\b|\b(two|three|four|six|eight|ninety|forty|thirty) (minutes|hours)\b|half an hour|\blow rates?\b|\binterest\b|\bAPR\b|0 ?%|no money down|monthly payments?|maintenance plans?|\brebates?\b|tax credits?|\bunlock|\bleverage|seamless|world-class|cutting-edge|game-changer|\belevate|\bempower|\bdelve|\bnavigat|\blandscape\b|\brealm\b|\brobust\b|\bcrucial\b|\bvital\b|\bpivotal\b|\bessential\b|peace of mind|rest assured|look no further|when it comes to|important to note|a wide range of|got you covered/i;
const UNIQUE_MIN = 65; // % of this town's copy (5-word phrases) not found in any other surge protector, Electrical Inspections, Electrical Panel Replacement, Home Rewiring or EV Charger page

// Words allowed straight after the town name. Anything else (a noun such as
// "homes", "calls", "subdivisions", "plumbing") means the town is being used as
// an adjective: write "homes in Hebron", not "Hebron homes".
const AFTER_TOWN = new Set(`and or but nor so yet than then if when while where which that who whose because since as
is are was were be been being has have had does do did can could will would should may might must
sits sit sat lies lie runs run ran gets get got keeps keep stays stay sees see saw means mean needs need tends tend
includes include holds hold rents rent heats heat uses use leans lean has still also itself too alone
at in on of for from to with by near into onto through across around along between under over up down off out
about after before until unless beyond past inside outside within without toward towards against per via`.split(/\s+/).filter(Boolean));

const loadDir = d => {
  const out = {};
  if (!fs.existsSync(d)) return out;
  for (const f of fs.readdirSync(d).filter(f => f.endsWith('.ts') && f !== 'index.ts' && !f.endsWith('.draft.ts'))) {
    const src = fs.readFileSync(path.join(d, f), 'utf8')
      .replace(/^import[^\n]*\n/gm, '')
      .replace(/export const \w+: LocationServiceCopy =/, 'return');
    const c = new Function(src)();
    if (c.localParagraph) out[f.replace(/\.ts$/, '')] = c; // one-format files only
  }
  return out;
};
const words = t => t.trim().split(/\s+/).filter(Boolean).length;
const strings = o => typeof o === 'string' ? [o] : Array.isArray(o) ? o.flatMap(strings) : o && typeof o === 'object' ? Object.values(o).flatMap(strings) : [];
const shingles = t => { const w = t.toLowerCase().replace(/[^a-z0-9'’ ]+/g, ' ').split(/\s+/).filter(Boolean); return w.slice(0, -4).map((_, i) => w.slice(i, i + 5).join(' ')); };
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const towns = loadDir(dir);
const otherShingles = new Set(otherDirs.flatMap(d => Object.values(loadDir(d)).flatMap(x => strings(x).flatMap(shingles))));
const only = process.argv.slice(2);
let failed = 0;
for (const [slug, c] of Object.entries(towns)) {
  if (only.length && !only.includes(slug)) continue;
  const o = c.overrides ?? {}; const errs = [];
  if (c.emergencyParagraph) errs.push('emergencyParagraph should not be set (this service has no urgent section)');
  const range = (label, t, lo, hi) => { const n = words(t ?? ''); if (n < lo || n > hi) errs.push(`${label} ${n}w (want ${lo}-${hi})`); };
  range('localParagraph', c.localParagraph, 70, 120);
  range('whyParagraph', o.whyParagraph, 30, 55);
  if ((o.commonSituations ?? []).length !== 4) errs.push(`commonSituations ${(o.commonSituations ?? []).length} (want 4)`);
  const ps = o.proseSections ?? [];
  if (ps.length !== 3) errs.push(`proseSections ${ps.length} (want 3)`);
  if (ps[0]) range('proseSections[0] (benefits)', ps[0].body, 85, 150);
  if (ps[1]) range('proseSections[1] (whole-home or plug-in)', ps[1].body, 85, 150);
  if (ps[2]) range('proseSections[2] (panel check and permits)', ps[2].body, 60, 110);
  if (ps[0] && !/^Benefits of Whole-Home Surge Protection in .+$/.test(ps[0].title)) errs.push(`proseSections[0] title should be "Benefits of Whole-Home Surge Protection in [Town]"`);
  if (ps[1] && !/^Whole-Home or Plug-In Surge Protection in .+$/.test(ps[1].title)) errs.push(`proseSections[1] title should be "Whole-Home or Plug-In Surge Protection in [Town]"`);
  if (ps[2] && !/^Panel Check and Permits for a Surge Protector in .+$/.test(ps[2].title)) errs.push(`proseSections[2] title should be "Panel Check and Permits for a Surge Protector in [Town]"`);
  const b1 = (o.band1Heading ?? '').match(/^Signs (?:a Home|an Apartment or Home) in (.+) Needs Surge Protection$/);
  if (!b1) errs.push(`band1Heading should be "Signs a Home in [Town] Needs Surge Protection" (or "Signs an Apartment or Home in [Town] Needs Surge Protection")`);
  if (!/^Why .+ in .+ Choose Us for Surge Protection$/.test(o.whyTitle ?? '')) errs.push(`whyTitle should be "Why Homeowners in [Town] Choose Us for Surge Protection" ("Residents", "Landlords" etc. allowed)`);
  if (![2, 3].includes((c.localFaqs ?? []).length)) errs.push(`localFaqs ${(c.localFaqs ?? []).length} (want 2 or 3)`);
  if ((o.sharedFaqs ?? []).length !== 3) errs.push(`sharedFaqs ${(o.sharedFaqs ?? []).length} (want 3)`);
  const faqs = [...(c.localFaqs ?? []), ...(o.sharedFaqs ?? [])];
  faqs.forEach((f, i) => range(`faq[${i}] answer`, f.a, 35, 80));
  for (const h of [o.band1Heading, o.whyTitle, ...ps.map(p => p.title)]) if (h && !SERVICE_WORD.test(h)) errs.push(`heading lacks service: "${h}"`);

  // Questions: only FAQ questions may contain "?", and each must be a full
  // question of 4+ words. Body copy fails on rhetorical-question openers and
  // short fragments such as "AC past saving?".
  faqs.forEach((f, i) => { if (!/\?$/.test(f.q ?? '') || words(f.q ?? '') < 4) errs.push(`faq[${i}] question should be a full question of 4+ words: "${f.q}"`); });
  const faqQs = new Set(faqs.map(f => f.q));
  for (const s of strings(c)) {
    if (faqQs.has(s)) continue;
    const m = s.match(/(?:^|[.!?:;]\s+|\s)([^.!?:;]{0,60}\?)/);
    if (m) errs.push(`question in body copy (no rhetorical questions or fragments): "${m[1].trim()}" in "${s.slice(0, 50)}..."`);
  }

  // Town name used as an adjective before any noun ("Hebron homes", "Norwood
  // calls", "Mason subdivisions"): the town may be followed only by punctuation,
  // a possessive, a capitalized word, or a verb, preposition or conjunction.
  if (b1) {
    const town = b1[1].replace(/^the /, '');
    const re = new RegExp(`\\b${esc(town)} ([a-z][a-z’'-]*)`, 'g');
    for (const s of strings(c)) {
      for (const m of s.matchAll(re)) if (!AFTER_TOWN.has(m[1])) errs.push(`town as adjective: "${town} ${m[1]}" in "${s.slice(0, 50)}..." (write "${m[1]} in ${town}")`);
    }
  }

  // Label-and-colon openers read like a checklist, not a person: "Carbon
  // monoxide alarm: everyone out.", "Gas smell: leave.", "Capacity: sized to the
  // house." A sentence may not start with a short phrase (up to five words)
  // followed by a colon. Write a full sentence instead: "If the carbon monoxide
  // alarm goes off, get everyone out of the house first."
  for (const s of strings(c)) {
    for (const m of s.matchAll(/(?:^|[.;!?]\s+)([A-Z][A-Za-z’']*(?: [A-Za-z0-9’'.%-]+){0,4}):\s/g)) errs.push(`label-and-colon opener (write a full sentence): "${m[1]}:" in "${s.slice(0, 50)}..."`);
  }

  for (const s of strings(c)) {
    for (const re of [BANNED, BRANDS, SERVICE_BANNED, AMP_LETTER]) for (const m of s.matchAll(new RegExp(re.source, re.flags + "g"))) errs.push(`banned text: "${m[0]}" in "${s.slice(0, 50)}..."`);
  }
  const mine = strings(c).flatMap(shingles);
  const rest = new Set(Object.entries(towns).filter(([s]) => s !== slug).flatMap(([, x]) => strings(x).flatMap(shingles)));
  // Unrounded comparison, so a 64.6% page can't pass as "65%".
  const raw = mine.length ? 100 * mine.filter(x => !rest.has(x) && !otherShingles.has(x)).length / mine.length : 0;
  if (raw < UNIQUE_MIN) errs.push(`copy uniqueness ${raw.toFixed(1)}% (want ${UNIQUE_MIN}%+, against surge protector, Electrical Inspections, Electrical Panel Replacement, Home Rewiring and EV Charger pages)`);
  console.log(`${errs.length ? 'FAIL' : 'PASS'}  ${slug.padEnd(20)} unique ${raw.toFixed(1)}%${errs.length ? '\n      ' + errs.join('\n      ') : ''}`);
  if (errs.length) failed++;
}
console.log(`\n${Object.keys(towns).length} one-format towns checked, ${failed} failing`);
process.exit(failed ? 1 : 0);
