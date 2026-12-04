// Checks every one-format town file in this folder against page-format.md and
// the Whole-House Repiping section of location-writer-pack.md.
// Run from ./frontend:  node content/location-copy/whole-house-repiping-pilot/check.mjs [slug ...]
// Exit code 1 if any checked town fails. Costs no tokens: run it instead of
// asking an agent to check its own work.
// Uniqueness is measured against every other repiping page AND every Pipe
// Repair, Sewer Repair, Sewer Backup Repair, Drain Cleaning, Water Heater Repair,
// Water Heater Installation, Water Heater Maintenance and Tankless Water Heater
// page, including the same town's, with the unrounded score (64.6% fails).
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { strings, shingles, loadDir, otherPhrases } from './phrase-cache.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const SAME_SUBJECT = ['pipe-repair-replacement-pilot', 'sewer-repair-replacement-pilot', 'sewer-backup-repair-pilot', 'drain-cleaning-pilot', 'water-heater-repair-pilot', 'water-heater-installation-pilot', 'water-heater-maintenance-pilot', 'tankless-water-heater-pilot'];
const SERVICE_WORD = /\bRepip/; // every heading must name the service

// Plumbing, pipe, chemical and store brands. Case-sensitive on purpose.
const BRANDS = /\b(Drano|Liquid[- ]Plumr|Liquid[- ]Plumber|Roto-?Rooter|Mr\.? Rooter|Rooter-?Man|Zep|RIDGID|Ridgid|InSinkErator|Moen|Kohler|American Standard|Charlotte Pipe|Uponor|Wirsbo|Viega|SharkBite|Sharkbite|Mueller|NIBCO|Nibco|Zurn|Apollo|Home Depot|Lowe’?s|Menards|Ace Hardware|Rheem|A\. ?O\. Smith|Bradford White|Carrier|Trane|Lennox|Benjamin Franklin|Mr\.? Handyman)\b/;
// Whole-house repiping (location-writer-pack.md): no pipe sizes, footage,
// pressures or gallons; no trenchless (not a repiping claim); no lead pipe
// claims; no dates for polybutylene; no wall-patching promises; no permit
// office; no historic districts; no water hardness; no sump pumps.
const SERVICE_BANNED = /\b\d+[- ]?(foot|feet|ft|inch|inches)\b|\b\d+ ?"|\b(one|two|three|four|five|six|eight|ten|twelve|fifty|a hundred)[- ](foot|feet|inch|inches)\b|\bpsi\b|\bgpm\b|\bgallons?\b|trenchless|\bCIPP\b|pipe bursting|\blead (pipes?|service lines?|lines?|solder|plumbing)\b|\bleaded\b|\b19\d\d[^.]{0,50}polybutylene|polybutylene[^.]{0,60}\b19\d\d|\b(patch|repair|restor|refinish|replac)\w* (the |your |any |all )?(drywall|plaster|walls?|ceilings?)\b|Public Health|Inspection Bureau|permit (office|desk|counter|fee)|historic (district|designation|review)|\bEnergy Star\b|\bhardness\b|\bhard water\b|mg\/L|mineral (scale|buildup)|\bsump pumps?\b/i;
// Shares, not counts: "nearly nine in ten houses", never "312 of 400 homes".
const COUNT_PAIR = /\b\d[\d,]* (of|out of) (the |every |all )?\d[\d,]*\b/;
const BANNED = /—|–|!|7-day|seven-day|\(513\)|586-5107|\bcall now\b|\bcall today\b|8 ?am|8 ?pm|24\/7|around the clock|day or night|\$\d|\bACS\b|\btracts?\b|block group|survey data|birth ?year|birthday|any day of the week|7 days a week|every day(?! heights)|\b\d+-point\b|\bpoint inspection\b|\bAFUE\b|\bSEER2?\b|\bMERV\b|radon|\d+ ?%|\d+ ?percent|\bR-?22\b|\bR-?410A?\b|\bFreon\b|\btons?\b|\bBTUs?\b|warrant(y|ies)|adds? years|extra years|years longer|\b\d+ to \d+ years|pays? (back|for itself)|lasts? (about |up to |around )?\d+|\b\d+ ?degrees|°|\b\d+[- ]?(to \d+[- ]?)?(months?|weeks?|days?)\b|\b\d+ ?(to \d+ ?)?(minutes?|mins?|hours?)\b|\b(two|three|four|five|six|seven|eight|ten|ninety|forty|thirty|48|forty-eight) (minutes|hours|days)\b|half an hour|\blow rates?\b|\binterest\b|\bAPR\b|0 ?%|no money down|monthly payments?|maintenance plans?|\brebates?\b|tax credits?|\bunlock|\bleverage|seamless|world-class|cutting-edge|game-changer|\belevate|\bempower|\bdelve|\bnavigat|\blandscape\b|\brealm\b|\brobust\b|\bcrucial\b|\bvital\b|\bpivotal\b|\bessential\b|peace of mind|rest assured|look no further|when it comes to|important to note|a wide range of|got you covered/i;
const NOT_HIRE = /(don’t|don't|do not|won’t|won't|will not|may not|might not|never) (even |really |actually )?need (us|a plumber|a pro|professional|a (full |whole-house |whole-home )?repipe|to repipe)|probably (don’t|don't|do not) need|no need (for us|to call|to repipe|for a repipe)|(skip|save) (yourself )?(the|a) (call|visit|trip)|(handle|do|fix|try) (this|that|it|these) yourself|before (you )?call(ing)? us|not (a job )?for us|nothing (we|a plumber) can do|(reasonable|fair|easy|simple) DIY|DIY job|do it yourself|call (us|someone) when|yours to do|(can|could) do (it |this |that )?yourself|without us\b|plenty of (homeowners|people|owners)|handle (it |this |that )?(on their own|themselves)|weekend (job|project)|sell you a (visit|repipe)|needs? no plumber|no plumber (needed|required)|(don’t|don't|do not) need one\b|(doesn’t|doesn't|does not) need (us|a plumber|a pro|a repipe)|some (people|homeowners|owners) (do|handle)/i; // the owner wants no "when not to hire us" content on service and location pages
const INSURANCE = /\binsur(ance|er|ers)\b/i;
const UNIQUE_MIN = 65; // % of this town's copy (5-word phrases) not found in any other page counted above

// Words allowed straight after the town name. Anything else (a noun such as
// "homes", "calls", "subdivisions", "pipes") means the town is being used as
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
const otherShingles = new Set([...otherPhrases(SAME_SUBJECT.map(d => [d, path.join(dir, '..', d)]), 'whole-house-repiping').values()].flatMap(s => [...s]));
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
  if (c.emergencyParagraph !== undefined) errs.push('emergencyParagraph is set (repiping is planned work: leave it out of the file)');
  range('whyParagraph', o.whyParagraph, 30, 55);
  if ((o.commonSituations ?? []).length !== 4) errs.push(`commonSituations ${(o.commonSituations ?? []).length} (want 4)`);
  const ps = o.proseSections ?? [];
  if (ps.length !== 3) errs.push(`proseSections ${ps.length} (want 3)`);
  if (ps[0]) range('proseSections[0] (why repipe)', ps[0].body, 85, 150);
  if (ps[1]) range('proseSections[1] (repiping or targeted repair)', ps[1].body, 85, 150);
  if (ps[2]) range('proseSections[2] (living at home during a repipe)', ps[2].body, 60, 110);
  if (ps[0] && !/^Why Repipe a Home in .+$/.test(ps[0].title)) errs.push(`proseSections[0] title should be "Why Repipe a Home in [Town]"`);
  if (ps[1] && !/^Whole-House Repiping or a Targeted Repair in .+$/.test(ps[1].title)) errs.push(`proseSections[1] title should be "Whole-House Repiping or a Targeted Repair in [Town]"`);
  if (ps[2] && !/^Living at Home During a Repipe in .+$/.test(ps[2].title)) errs.push(`proseSections[2] title should be "Living at Home During a Repipe in [Town]"`);
  const b1 = (o.band1Heading ?? '').match(/^Signs (?:a Home|an Apartment or Home|a Building) in (.+) Needs Repiping$/);
  if (!b1) errs.push(`band1Heading should be "Signs a Home in [Town] Needs Repiping" ("Signs an Apartment or Home in [Town] Needs Repiping" allowed)`);
  if (!/^Why .+ in .+ Choose Us for Repiping$/.test(o.whyTitle ?? '')) errs.push(`whyTitle should be "Why Homeowners in [Town] Choose Us for Repiping" ("Residents", "Homeowners and Landlords" etc. allowed)`);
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
  if (INSURANCE.test(all)) errs.push('insurance comes up (leave it out of repiping pages)');
  if (/\bMSD\b|Metropolitan Sewer/.test(all)) errs.push('MSD comes up (leave it out of repiping pages)');
  if (/Buildings (&|and) Inspections/.test(all)) errs.push('no permit office on repiping pages (write "we pull the permit where code requires one", once at most)');
  const permit = strings(c).filter(s => /\bpermits?\b/i.test(s)).length;
  if (permit > 1) errs.push(`permits come up in ${permit} places (once per page)`);
  if (/\bmold|\bmildew/i.test(all)) errs.push('mold comes up (leave it out of repiping pages)');
  if (/\bfreez|\bfroze|\bfrozen/i.test(all)) errs.push('freezing comes up (not a repiping master-page claim; leave it out)');
  const fin = strings(c).filter(s => /\bfinanc/i.test(s)).length;
  if (fin > 1) errs.push(`financing comes up in ${fin} places (once per page)`);
  const orc = (all.match(/\b5321\b/g) || []).length;
  if (orc > 1) errs.push(`ORC 5321.04 cited ${orc} times (once per page)`);
  if (orc && /\bKY\b|Kentucky|\bIN\b|Indiana/.test(fs.readFileSync(path.join(dir, '..', '..', 'town-facts', `${slug}.md`), 'utf8').split('\n')[0])) errs.push(`ORC 5321.04 cited on a page outside Ohio`);

  const mine = townShingles[slug];
  // Unrounded comparison, so a 64.6% page can't pass as "65%".
  const raw = mine.length ? 100 * mine.filter(x => townCount.get(x) < 2 && !otherShingles.has(x)).length / mine.length : 0;
  if (raw < UNIQUE_MIN) errs.push(`copy uniqueness ${raw.toFixed(1)}% (want ${UNIQUE_MIN}%+, against repiping, Pipe Repair, Sewer Repair, Sewer Backup Repair, Drain Cleaning, Water Heater Repair, Water Heater Installation, Water Heater Maintenance and Tankless Water Heater pages)`);
  console.log(`${errs.length ? 'FAIL' : 'PASS'}  ${slug.padEnd(20)} unique ${raw.toFixed(1)}%${errs.length ? '\n      ' + errs.join('\n      ') : ''}`);
  if (errs.length) failed++;
}
console.log(`\n${Object.keys(towns).length} one-format towns checked, ${failed} failing`);
process.exit(failed ? 1 : 0);
