// Checks every one-format town file in this folder against page-format.md and
// the Pipe Repair & Replacement section of location-writer-pack.md.
// Run from ./frontend:  node content/location-copy/pipe-repair-replacement-pilot/check.mjs [slug ...]
// Exit code 1 if any checked town fails. Costs no tokens: run it instead of
// asking an agent to check its own work.
// Uniqueness is measured against every other pipe repair page AND every
// Sewer Repair, Sewer Backup Repair, Drain Cleaning, Water Heater Repair, Water Heater Installation, Water Heater
// Maintenance and Tankless Water Heater page, including the same town's, with
// the unrounded score (64.6% fails).
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { strings, shingles, loadDir, otherPhrases } from './phrase-cache.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const SAME_SUBJECT = ['sewer-repair-replacement-pilot', 'sewer-backup-repair-pilot', 'drain-cleaning-pilot', 'water-heater-repair-pilot', 'water-heater-installation-pilot', 'water-heater-maintenance-pilot', 'tankless-water-heater-pilot'];
const SERVICE_WORD = /\bPipe\b/; // every heading must name the service

// The 52 City of Cincinnati neighborhoods (locations.ts city: 'Cincinnati';
// _shared.md "City of Cincinnati neighborhoods"). Only these get MSD's
// 48-hour backup-report rule and the Department of Buildings & Inspections.
const CITY = new Set(`sedamsville sayler-park riverside east-price-hill west-price-hill lower-price-hill over-the-rhine downtown west-end
mount-adams mount-auburn clifton corryville northside college-hill walnut-hills east-walnut-hills avondale hyde-park oakley
mount-lookout columbia-tusculum mount-washington madisonville pleasant-ridge westwood pendleton queensgate cuf camp-washington
south-fairmount east-end north-fairmount evanston south-cumminsville english-woods north-avondale millvale paddock-hills
spring-grove-village linwood bond-hill villages-of-roll-hill east-westwood western-hills california carthage winton-hills
roselawn mount-airy hartwell kennedy-heights`.split(/\s+/).filter(Boolean));

// Drain, plumbing, chemical and store brands. Case-sensitive on purpose.
const BRANDS = /\b(Drano|Liquid[- ]Plumr|Liquid[- ]Plumber|Roto-?Rooter|Mr\.? Rooter|Rooter-?Man|Zep|Green Gobbler|Rid-?X|Roebic|Instant Power|Bio-?Clean|RIDGID|Ridgid|General Wire|Electric Eel|InSinkErator|Waste King|Moen|Kohler|American Standard|Charlotte Pipe|Home Depot|Lowe’?s|Menards|Ace Hardware|Rheem|A\. ?O\. Smith|Bradford White|Carrier|Trane|Lennox|Benjamin Franklin|Mr\.? Handyman)\b/;
// Sewer repair & replacement (location-writer-pack.md): no pipe sizes, depths,
// footage, camera lengths, pressures or gallons; Buildings & Inspections only on
// City of Cincinnati pages (checked below); no historic districts; trenchless
// and lining allowed but no CIPP or pipe bursting jargon and no promise that
// every line can go trenchless; no named chemicals; no water hardness (a Drain
// Cleaning claim); no mold (the water-damage pages).
const SERVICE_BANNED = /\b\d+[- ]?(foot|feet|ft|inch|inches)\b|\b\d+ ?"|\b(one|two|three|four|five|six|eight|ten|twelve|fifty|a hundred)[- ](foot|feet|inch|inches)\b|\bpsi\b|\bgpm\b|\bgallons?\b|\bCIPP\b|trenchless (works|is possible|is an option) (for|on|with|in) (every|any|all)|(always|every line can) (go |be (done |replaced )?)?trenchless|pipe bursting|\blye\b|sulfuric|hydrochloric|muriatic|\bbleach\b|Public Health|Inspection Bureau|permit (office|desk|counter|fee)|historic (district|designation|review)|smoke test|dye test|\bEnergy Star\b|\bhardness\b|\bhard water\b|mg\/L|mineral (scale|buildup)|backflow (valve|preventer)s? (is |are )?(required|mandatory)|\bsump pumps?\b/i;
// Shares, not counts: "nearly nine in ten houses", never "312 of 400 homes".
const COUNT_PAIR = /\b\d[\d,]* (of|out of) (the |every |all )?\d[\d,]*\b/;
const BANNED = /—|–|!|7-day|seven-day|\(513\)|586-5107|\bcall now\b|\bcall today\b|8 ?am|8 ?pm|24\/7|around the clock|day or night|\$\d|\bACS\b|\btracts?\b|block group|survey data|birth ?year|birthday|any day of the week|7 days a week|every day(?! heights)|\b\d+-point\b|\bpoint inspection\b|\bAFUE\b|\bSEER2?\b|\bMERV\b|radon|\d+ ?%|\d+ ?percent|\bR-?22\b|\bR-?410A?\b|\bFreon\b|\btons?\b|\bBTUs?\b|warrant(y|ies)|adds? years|extra years|years longer|\b(?!50 to (60|75|80) years\b)\d+ to \d+ years|pays? (back|for itself)|lasts? (about |up to |around )?(?!50 to (60|75|80) years\b)\d+|\b(?!23 ?degrees)\d+ ?degrees|(?<!\b23 ?)°|\b\d+[- ]?(to \d+[- ]?)?months?\b|\b(?!48 ?hours)\d+ ?(to \d+ ?)?(minutes?|mins?|hours?)\b|\b(two|three|four|six|eight|ninety|forty|thirty) (minutes|hours)\b|half an hour|\blow rates?\b|\binterest\b|\bAPR\b|0 ?%|no money down|monthly payments?|maintenance plans?|\brebates?\b|tax credits?|\bunlock|\bleverage|seamless|world-class|cutting-edge|game-changer|\belevate|\bempower|\bdelve|\bnavigat|\blandscape\b|\brealm\b|\brobust\b|\bcrucial\b|\bvital\b|\bpivotal\b|\bessential\b|peace of mind|rest assured|look no further|when it comes to|important to note|a wide range of|got you covered/i;
const NOT_HIRE = /(don’t|don't|do not|won’t|won't|will not|may not|might not|never) (even )?need (us|a plumber|a pro|professional)|no need (for us|to call)|(skip|save) (yourself )?(the|a) (call|visit|trip)|(handle|do|fix|try|clear|snake|plunge) (this|that|it|these) yourself|before (you )?call(ing)? us|not (a job )?for us|nothing (we|a plumber) can do|(reasonable|fair|easy|simple) DIY|DIY job|do it yourself|call (us|someone) when|yours to do|(can|could) do (it |this |that )?yourself|without us\b|plenty of (homeowners|people|owners)|handle (it |this |that )?(on their own|themselves)|weekend (job|project)|sell you a visit|needs? no plumber|no plumber (needed|required)|(don’t|don't|do not) need one\b|(doesn’t|doesn't|does not) need (us|a plumber|a pro)|(usually |often |normally |typically )?covered (by|under)|insurance (will|should|would) (pay|cover)|(call|contact|phone|try) (your |the )?(sewer district|MSD|SD1|city|village|township)( \w+)? first|(clean|mop|scrub|disinfect|wash)\w*\b[^.]{0,40}\byourself|some (people|homeowners|owners) (do|handle|clean)|(the|its) (city|district)[’']s (problem|job|bill) (and |,)?not yours/i; // the owner wants no "when not to hire us" content on service and location pages
const INSURANCE = /\binsur(ance|er|ers)\b|\bendorsements?\b|\bclaims?\b/i;
const UNIQUE_MIN = 65; // % of this town's copy (5-word phrases) not found in any other sewer backup, drain cleaning or water heater page

// Words allowed straight after the town name. Anything else (a noun such as
// "homes", "calls", "subdivisions", "drains") means the town is being used as
// an adjective: write "homes in Hebron", not "Hebron homes".
const AFTER_TOWN = new Set(`and or but nor so yet than then if when while where which that who whose because since as
is are was were be been being has have had does do did can could will would should may might must
sits sit sat lies lie runs run ran gets get got keeps keep stays stay sees see saw means mean needs need tends tend
includes include holds hold rents rent heats heat uses use leans lean has still also itself too alone
at in on of for from to with by near into onto through across around along between under over up down off out
about after before until unless beyond past inside outside within without toward towards against per via
alike a an date dates feels feel fix fixes usually often take takes call calls`.split(/\s+/).filter(Boolean));

const words = t => t.trim().split(/\s+/).filter(Boolean).length;
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const towns = loadDir(dir);
const otherShingles = new Set([...otherPhrases(SAME_SUBJECT.map(d => [d, path.join(dir, '..', d)]), 'pipe-repair-replacement').values()].flatMap(s => [...s]));
// How many of this folder's towns use each phrase, counted once per town, so a
// phrase is shared with another town when more than one town uses it.
const townShingles = Object.fromEntries(Object.entries(towns).map(([s, x]) => [s, strings(x).flatMap(shingles)]));
const townCount = new Map();
for (const arr of Object.values(townShingles)) for (const x of new Set(arr)) townCount.set(x, (townCount.get(x) || 0) + 1);
const only = process.argv.slice(2);
let failed = 0;
for (const [slug, c] of Object.entries(towns)) {
  if (only.length && !only.includes(slug)) continue;
  const o = c.overrides ?? {}; const errs = [];
  const range = (label, t, lo, hi) => { const n = words(t ?? ''); if (n < lo || n > hi) errs.push(`${label} ${n}w (want ${lo}-${hi})`); };
  range('localParagraph', c.localParagraph, 70, 120);
  range('emergencyParagraph', c.emergencyParagraph, 45, 85);
  range('whyParagraph', o.whyParagraph, 30, 55);
  if ((o.commonSituations ?? []).length !== 4) errs.push(`commonSituations ${(o.commonSituations ?? []).length} (want 4)`);
  const ps = o.proseSections ?? [];
  if (ps.length !== 3) errs.push(`proseSections ${ps.length} (want 3)`);
  if (ps[0]) range('proseSections[0] (causes)', ps[0].body, 85, 150);
  if (ps[1]) range('proseSections[1] (repair or replacement)', ps[1].body, 85, 150);
  if (ps[2]) range('proseSections[2] (leaky pipe repair and leak detection)', ps[2].body, 60, 110);
  if (ps[0] && !/^What Causes Pipe Damage in .+$/.test(ps[0].title)) errs.push(`proseSections[0] title should be "What Causes Pipe Damage in [Town]"`);
  if (ps[1] && !/^Pipe Repair or Replacement in .+$/.test(ps[1].title)) errs.push(`proseSections[1] title should be "Pipe Repair or Replacement in [Town]"`);
  if (ps[2] && !/^Leaky Pipe Repair and Leak Detection in .+$/.test(ps[2].title)) errs.push(`proseSections[2] title should be "Leaky Pipe Repair and Leak Detection in [Town]"`);
  const b1 = (o.band1Heading ?? '').match(/^Signs of a Damaged Pipe in (.+)$/);
  if (!b1) errs.push(`band1Heading should be "Signs of a Damaged Pipe in [Town]"`);
  if (!/^Why .+ in .+ Choose Us for Pipe Repair$/.test(o.whyTitle ?? '')) errs.push(`whyTitle should be "Why Homeowners in [Town] Choose Us for Pipe Repair" ("Residents", "Homeowners and Landlords" etc. allowed)`);
  if (![2, 3].includes((c.localFaqs ?? []).length)) errs.push(`localFaqs ${(c.localFaqs ?? []).length} (want 2 or 3)`);
  if ((o.sharedFaqs ?? []).length !== 3) errs.push(`sharedFaqs ${(o.sharedFaqs ?? []).length} (want 3)`);
  const faqs = [...(c.localFaqs ?? []), ...(o.sharedFaqs ?? [])];
  faqs.forEach((f, i) => range(`faq[${i}] answer`, f.a, 35, 80));
  for (const h of [o.band1Heading, o.whyTitle, ...ps.map(p => p.title)]) if (h && !SERVICE_WORD.test(h)) errs.push(`heading lacks service: "${h}"`);

  // Questions: only FAQ questions may contain "?", and each must be a full
  // question of 4+ words.
  faqs.forEach((f, i) => { if (!/\?$/.test(f.q ?? '') || words(f.q ?? '') < 4) errs.push(`faq[${i}] question should be a full question of 4+ words: "${f.q}"`); });
  const faqQs = new Set(faqs.map(f => f.q));
  for (const s of strings(c)) {
    if (faqQs.has(s)) continue;
    const m = s.match(/(?:^|[.!?:;]\s+|\s)([^.!?:;]{0,60}\?)/);
    if (m) errs.push(`question in body copy (no rhetorical questions or fragments): "${m[1].trim()}" in "${s.slice(0, 50)}..."`);
  }

  // Town name used as an adjective before any noun ("Hebron homes").
  if (b1) {
    const town = b1[1].replace(/^the /, '');
    const re = new RegExp(`\\b${esc(town)} ([a-z][a-z’'-]*)`, 'g');
    for (const s of strings(c)) {
      for (const m of s.matchAll(re)) if (!AFTER_TOWN.has(m[1])) errs.push(`town as adjective: "${town} ${m[1]}" in "${s.slice(0, 50)}..." (write "${m[1]} in ${town}")`);
    }
  }

  // Label-and-colon openers read like a checklist, not a person.
  for (const s of strings(c)) {
    for (const m of s.matchAll(/(?:^|[.;!?]\s+)([A-Z][A-Za-z’']*(?: [A-Za-z0-9’'.%-]+){0,4}):\s/g)) errs.push(`label-and-colon opener (write a full sentence): "${m[1]}:" in "${s.slice(0, 50)}..."`);
  }

  for (const s of strings(c)) {
    for (const re of [BANNED, BRANDS, SERVICE_BANNED, COUNT_PAIR, NOT_HIRE]) for (const m of s.matchAll(new RegExp(re.source, re.flags + 'g'))) errs.push(`banned text: "${m[0]}" in "${s.slice(0, 50)}..."`);
  }

  // Numbers: at most 3 figures in the localParagraph (advice, not a data sheet).
  const figs = (c.localParagraph ?? '').match(/\d[\d,.]*/g) || [];
  if (figs.length > 3) errs.push(`localParagraph has ${figs.length} figures (${figs.join(', ')}); keep it to 3 at most`);

  const all = strings(c).join(' ');
  // Insurance once per page: one FAQ (question + answer) or one sentence.
  const ins = [...new Set(faqs.filter(f => INSURANCE.test(f.q + ' ' + f.a)).map(f => f.q))].length + strings(c).filter(s => !faqs.some(f => f.q === s || f.a === s) && INSURANCE.test(s)).length;
  if (ins > 1) errs.push(`insurance comes up in ${ins} places (once per page)`);
  const msd = (all.match(/\b(48|forty-eight) ?hours\b/gi) || []).length;
  if (msd) errs.push(`MSD's 48-hour backup rule belongs on the sewer pages, not pipe repair (leave it out)`);
  const dbi = (all.match(/Buildings (&|and) Inspections/g) || []).length;
  if (dbi) errs.push(`no permit office on pipe repair pages (write "we pull the permit where code requires one")`);
  const mold = strings(c).filter(s => /\bmold|\bmildew/i.test(s)).length;
  if (mold > 1) errs.push(`mold comes up in ${mold} places (once per page)`);
  const cold = (all.match(/\b23 ?(°F?|degrees)/g) || []).length;
  if (cold > 1) errs.push(`23°F January low used ${cold} times (once per page)`);
  const life = strings(c).filter(s => /\b50 to (60|75|80) years\b/.test(s)).length;
  if (life > 1) errs.push(`lifespan figures appear in ${life} places (once per page)`);
  const orc = (all.match(/\b5321\b/g) || []).length;
  if (orc > 1) errs.push(`ORC 5321.04 cited ${orc} times (once per page)`);
  if (orc && /\bKY\b|Kentucky|\bIN\b|Indiana/.test(fs.readFileSync(path.join(dir, '..', '..', 'town-facts', `${slug}.md`), 'utf8').split('\n')[0])) errs.push(`ORC 5321.04 cited on a page outside Ohio`);

  const mine = townShingles[slug];
  // Unrounded comparison, so a 64.6% page can't pass as "65%".
  const raw = mine.length ? 100 * mine.filter(x => townCount.get(x) < 2 && !otherShingles.has(x)).length / mine.length : 0;
  if (raw < UNIQUE_MIN) errs.push(`copy uniqueness ${raw.toFixed(1)}% (want ${UNIQUE_MIN}%+, against pipe repair, Sewer Repair, Sewer Backup Repair, Drain Cleaning, Water Heater Repair, Water Heater Installation, Water Heater Maintenance and Tankless Water Heater pages)`);
  console.log(`${errs.length ? 'FAIL' : 'PASS'}  ${slug.padEnd(20)} unique ${raw.toFixed(1)}%${errs.length ? '\n      ' + errs.join('\n      ') : ''}`);
  if (errs.length) failed++;
}
console.log(`\n${Object.keys(towns).length} one-format towns checked, ${failed} failing`);
process.exit(failed ? 1 : 0);
