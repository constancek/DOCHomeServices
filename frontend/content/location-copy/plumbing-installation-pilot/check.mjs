// Checks every one-format town file in this folder against page-format.md and
// the Plumbing Installation section of location-writer-pack.md.
// Run from ./frontend:  node content/location-copy/plumbing-installation-pilot/check.mjs [slug ...]
// Exit code 1 if any checked town fails. Costs no tokens: run it instead of
// asking an agent to check its own work.
// Uniqueness is measured against every other plumbing installation page AND
// every Garbage Disposal, Faucet Repair, Leak Detection & Repair, Emergency
// Plumbing, Plumbing Repair, Whole-House Repiping, Pipe Repair, Sewer Repair,
// Sewer Backup Repair, Drain Cleaning, Water Heater Repair, Water Heater
// Installation, Water Heater Maintenance and Tankless Water Heater page,
// including the same town's, with the unrounded score (64.6% fails).
// Flow (owner, Dec 3-4, 2026): paragraphs must read as connected prose, so a
// paragraph whose sentences average under 13 words, or that has three short
// sentences (under 10 words) in a row, fails.
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { strings, shingles, loadDir, otherPhrases } from './phrase-cache.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const SAME_SUBJECT = ['garbage-disposals-pilot', 'faucet-repair-replacement-pilot', 'leak-detection-repair-pilot', 'emergency-plumbing-pilot', 'plumbing-repair-pilot', 'whole-house-repiping-pilot', 'pipe-repair-replacement-pilot', 'sewer-repair-replacement-pilot', 'sewer-backup-repair-pilot', 'drain-cleaning-pilot', 'water-heater-repair-pilot', 'water-heater-installation-pilot', 'water-heater-maintenance-pilot', 'tankless-water-heater-pilot'];
const SERVICE_WORD = /\bPlumbing\b/; // every heading must name the service

// City of Cincinnati neighborhoods (_shared.md). With Montgomery (its facts
// file), the only towns where Greater Cincinnati Water Works is confirmed, so
// the only pages that may use the master page's hardness figure.
const CITY = new Set(`sedamsville sayler-park riverside east-price-hill west-price-hill lower-price-hill over-the-rhine downtown west-end
mount-adams mount-auburn clifton corryville northside college-hill walnut-hills east-walnut-hills avondale hyde-park oakley
mount-lookout columbia-tusculum mount-washington madisonville pleasant-ridge westwood pendleton queensgate cuf camp-washington
south-fairmount east-end north-fairmount evanston south-cumminsville english-woods north-avondale millvale paddock-hills
spring-grove-village linwood bond-hill villages-of-roll-hill east-westwood western-hills california carthage winton-hills
roselawn mount-airy hartwell kennedy-heights`.split(/\s+/).filter(Boolean));
const HARDNESS_OK = new Set([...CITY, 'montgomery']);
const HARDNESS = /\bhardness\b|\bhard[- ]water\b|mg\/L|mineral (scale|buildup)/gi;

// Plumbing, fixture, water heater, appliance, chemical and store brands. Case-sensitive on purpose.
const BRANDS = /\b(Drano|Liquid[- ]Plumr|Liquid[- ]Plumber|Roto-?Rooter|Mr\.? Rooter|Rooter-?Man|Zep|RIDGID|Ridgid|InSinkErator|Insinkerator|Waste King|KitchenAid|Whirlpool|Frigidaire|Bosch|Moen|Kohler|Delta|Pfister|Gerber|Fluidmaster|Toto|TOTO|American Standard|Charlotte Pipe|Uponor|Viega|SharkBite|Sharkbite|Mueller|NIBCO|Nibco|Zurn|Watts|Zoeller|Wayne|Liberty Pumps|Culligan|Kinetico|EcoWater|Pentair|Aquasana|Brita|Navien|Rinnai|Noritz|Takagi|Home Depot|Lowe’?s|Menards|Ace Hardware|Rheem|A\. ?O\. Smith|Bradford White|State Water Heaters|Carrier|Trane|Lennox|Benjamin Franklin|Mr\.? Handyman|Grohe|Hansgrohe|Glacier Bay|Danze)\b/;
// Plumbing installation (location-writer-pack.md): no sizes, pressure, flow or
// gallons; no septic, permit, mold, gas line, freezing, emergency or code
// citations; "lead" only in the filtration line ("chlorine, lead and other
// contaminants") and "health" only as "healthier water".
const SERVICE_BANNED = /\b\d+[- ]?(foot|feet|ft|inch|inches)\b|\b\d+ ?"|\bpsi\b|\bgpm\b|\bgallons?\b|\bgrains?\b|horsepower|\bhp\b|\bseptic\b|\bCIPP\b|pipe (bursting|lining)|(?<!chlorine, )\blead\b(?! to| the| it| a| up)|\bleaded\b|lead-free|Public Health|Inspection Bureau|Buildings (&|and) Inspections|permit|historic (district|designation|review)|\bEnergy Star\b|\bmold|\bmildew|gas line|\bfreez|\bfroze|state-of-the-art|\binsta(nt|ntly)\b|\bemergenc|\bburst|eco-?friendly|environment|(?<!Mount )\bhealth(?!ier water)|bacteria|germs?\b|sanit(ize|izing|ary)|\b(IPC|UPC)\b|plumbing code|\bcode section/i;
// Shares, not counts: "nearly nine in ten houses", never "312 of 400 homes".
const COUNT_PAIR = /\b\d[\d,]* (of|out of) (the |every |all )?\d[\d,]*\b/;
const BANNED = /—|–|!|7-day|seven-day|\(513\)|586-5107|\bcall now\b|\bcall today\b|8 ?am|8 ?pm|24\/7|around the clock|day or night|midnight|\$\d|\bACS\b|\btracts?\b|block group|survey data|birth ?year|birthday|\b\d+-point\b|\bpoint inspection\b|\bAFUE\b|\bSEER2?\b|\bMERV\b|radon|\d+ ?%|\d+ ?percent|\bR-?22\b|\bR-?410A?\b|\bFreon\b|\btons?\b|\bBTUs?\b|adds? years|extra years|years longer|\b\d+ to \d+ years|\d+-year|(one|two|three|five|ten|lifetime)[- ]year|pays? (back|for itself)|lasts? (about |up to |around )?\d+|\b\d+ ?degrees|°|\b\d+[- ]?(to \d+[- ]?)?(months?|weeks?|days?(?! a week))\b|\b\d+ ?(to \d+ ?)?(minutes?|mins?|hours?)\b|\b(two|three|four|five|six|seven|eight|ten|ninety|forty|thirty|48|forty-eight) (minutes|hours|days(?! a week))\b|half an hour|\blow rates?\b|\binterest\b|\bAPR\b|0 ?%|no money down|monthly payments?|maintenance plans?|\brebates?\b|tax credits?|\bunlock|\bleverage|seamless|world-class|cutting-edge|game-changer|\belevate|\bempower|\bdelve|\bnavigat|\blandscape\b|\brealm\b|\brobust\b|\bcrucial\b|\bvital\b|\bpivotal\b|\bessential\b|peace of mind|rest assured|look no further|when it comes to|important to note|a wide range of|got you covered/i;
const NOT_HIRE = /(don’t|don't|do not|won’t|won't|will not|may not|might not|never) (even |really |actually )?need (us|a plumber|a pro|professional|a repair)|probably (don’t|don't|do not) need|no need (for us|to call|for a plumber)|(skip|save) (yourself )?(the|a) (call|visit|trip)|(handle|do|fix|try) (this|that|it|these) yourself|before (you )?call(ing)? us|not (a job )?for us|nothing (we|a plumber) can do|(reasonable|fair|easy|simple) DIY|\bDIY\b|do it yourself|call (us|someone) when|yours to do|(can|could) (do|fix|handle|install) (it |this |that )?yourself|without us\b|plenty of (homeowners|people|owners)|handle (it |this |that )?(on their own|themselves)|weekend (job|project)|needs? no plumber|no plumber (needed|required)|(don’t|don't|do not) need one\b|(doesn’t|doesn't|does not) need (us|a plumber|a pro)|some (people|homeowners|owners) (do|handle)|(it|this|that) can wait/i; // the owner wants no "when not to hire us" content on service and location pages
const INSURANCE = /\binsur(ance|er|ers)\b/i;
const UNIQUE_MIN = 65; // % of this town's copy (5-word phrases) not found in any other page counted above

// Words allowed straight after the town name. Anything else (a noun such as
// "homes", "calls", "subdivisions", "kitchens") means the town is being used as
// an adjective: write "kitchens in Hebron", not "Hebron kitchens".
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
const otherShingles = new Set([...otherPhrases(SAME_SUBJECT.map(d => [d, path.join(dir, '..', d)]), 'plumbing-installation').values()].flatMap(s => [...s]));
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
  if (c.emergencyParagraph !== undefined) errs.push('emergencyParagraph is set (installation is planned work: leave it out of the file)');
  range('whyParagraph', o.whyParagraph, 30, 55);
  if ((o.commonSituations ?? []).length !== 4) errs.push(`commonSituations ${(o.commonSituations ?? []).length} (want 4)`);
  const ps = o.proseSections ?? [];
  if (ps.length !== 3) errs.push(`proseSections ${ps.length} (want 3)`);
  if (ps[0]) range('proseSections[0] (installation or repair)', ps[0].body, 85, 150);
  if (ps[1]) range('proseSections[1] (fixtures and systems)', ps[1].body, 85, 150);
  if (ps[2]) range('proseSections[2] (how it works)', ps[2].body, 60, 110);
  if (ps[0] && !/^Plumbing Installation or Repair in .+$/.test(ps[0].title)) errs.push(`proseSections[0] title should be "Plumbing Installation or Repair in [Town]"`);
  if (ps[1] && !/^Plumbing Fixtures and Systems We Install in .+$/.test(ps[1].title)) errs.push(`proseSections[1] title should be "Plumbing Fixtures and Systems We Install in [Town]"`);
  if (ps[2] && !/^How a Plumbing Installation Works in .+$/.test(ps[2].title)) errs.push(`proseSections[2] title should be "How a Plumbing Installation Works in [Town]"`);
  const b1 = (o.band1Heading ?? '').match(/^Signs You Need a Plumbing Installation in (.+)$/);
  if (!b1) errs.push(`band1Heading should be "Signs You Need a Plumbing Installation in [Town]"`);
  if (!/^Why .+ in .+ Call Us for Plumbing Installation$/.test(o.whyTitle ?? '')) errs.push(`whyTitle should be "Why Homeowners in [Town] Call Us for Plumbing Installation" ("Residents", "Homeowners and Landlords" etc. allowed)`);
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

  // Town name used as an adjective before any noun ("Hebron kitchens").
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

  const all = strings(c).join(' ');
  const facts = fs.readFileSync(path.join(dir, '..', '..', 'town-facts', `${slug}.md`), 'utf8');
  const hard = all.match(HARDNESS) || [];
  if (hard.length && !HARDNESS_OK.has(slug)) errs.push(`water hardness mentioned ("${hard[0]}"); allowed only where Greater Cincinnati Water Works is confirmed (City of Cincinnati neighborhoods, Montgomery). A softener can still be named as something we install, without saying the water is hard`);
  const mgl = (all.match(/mg\/L/g) || []).length;
  if (mgl > 1) errs.push(`hardness figure used ${mgl} times (once per page)`);
  const fin = strings(c).filter(x => /\bfinanc/i.test(x)).length;
  if (fin > 1) errs.push(`financing comes up in ${fin} places (once per page)`);
  if (/\bfinanc/i.test(c.localParagraph ?? '')) errs.push('financing in the localParagraph (put it in a section or FAQ, once)');
  const war = strings(c).filter(x => /warrant(y|ies)/i.test(x)).length;
  if (war > 1) errs.push(`warranty comes up in ${war} places (once per page)`);
  const leadLine = (all.match(/chlorine, lead/gi) || []).length;
  if (leadLine > 1) errs.push(`filtration line (chlorine, lead and other contaminants) used ${leadLine} times (once per page)`);
  // Basements: only where the facts file mentions them; elsewhere conditional ("a house with a basement").
  if (!/basement/i.test(facts)) {
    for (const s of strings(c).flatMap(x => x.split(/(?<=[.!?])\s+/))) {
      if (/basement/i.test(s) && !/\b(if|where|whenever|with a basement|has a basement|have a basement|any basement)\b/i.test(s)) errs.push(`basement stated as fact, but the facts file never mentions basements (write it conditionally, "for a house with a basement"): "${s.slice(0, 70)}..."`);
    }
  }
  if (INSURANCE.test(all)) errs.push('insurance comes up (leave it out of plumbing installation pages)');
  if (/\bMSD\b|Metropolitan Sewer/.test(all)) errs.push('MSD comes up (leave it out of plumbing installation pages)');
  if (/\b(bungalow|ranch|split-level|cottage|victorian|shotgun|cape cod|craftsman)s?\b/i.test(all) && !/\b(bungalow|ranch|split-level|cottage|victorian|shotgun|cape cod|craftsman)/i.test(fs.readFileSync(path.join(dir, '..', '..', 'town-facts', `${slug}.md`), 'utf8'))) errs.push('house style named (bungalow, ranch, cottage...) that the facts file never mentions');
  // Numbers: at most 3 figures in the localParagraph (advice, not a data sheet),
  // counting digits, years and word shares ("nine in ten", "a third").
  const wordFigs = ((c.localParagraph ?? '').match(/\b(one|two|three|four|five|six|seven|eight|nine) in (ten|four|five|three)\b|\b(a|one|two) (third|quarter|half)s?\b|\bhalf\b/gi) || []).length;
  const digitFigs = ((c.localParagraph ?? '').match(/\d[\d,.]*/g) || []).length;
  if (wordFigs + digitFigs > 3) errs.push(`localParagraph has ${wordFigs + digitFigs} figures counting word shares ("nine in ten", "a third") and years; keep it to 3 at most`);
  const dollars = (all.match(/thousands of dollars/gi) || []).length;
  if (dollars) errs.push('no money figures on plumbing installation pages ("thousands of dollars" included)');

  // Flow: paragraphs read as connected prose, not clipped sentences that jump point to point.
  const flowBlocks = [['localParagraph', c.localParagraph], ['whyParagraph', o.whyParagraph], ...ps.map((p, i) => [`proseSections[${i}]`, p.body]), ...faqs.map((f, i) => [`faq[${i}] answer`, f.a])].filter(([, t]) => t);
  for (const [label, t] of flowBlocks) {
    const sents = t.trim().split(/(?<=[.!?])\s+/).map(x => words(x));
    const avg = sents.reduce((a, n) => a + n, 0) / sents.length;
    if (avg < 13) errs.push(`choppy: ${label} sentences average ${avg.toFixed(1)} words (want 13+; join and connect them so the paragraph reads as one explanation)`);
    let run = 0;
    for (const n of sents) { run = n < 10 ? run + 1 : 0; if (run === 3) { errs.push(`choppy: ${label} has three short sentences in a row (connect them)`); break; } }
  }
  const orc = (all.match(/\b5321\b/g) || []).length;
  if (orc > 1) errs.push(`ORC 5321.04 cited ${orc} times (once per page)`);
  if (orc && /\bKY\b|Kentucky|\bIN\b|Indiana/.test(fs.readFileSync(path.join(dir, '..', '..', 'town-facts', `${slug}.md`), 'utf8').split('\n')[0])) errs.push(`ORC 5321.04 cited on a page outside Ohio`);
  const mine = townShingles[slug];
  // Unrounded comparison, so a 64.6% page can't pass as "65%".
  const raw = mine.length ? 100 * mine.filter(x => townCount.get(x) < 2 && !otherShingles.has(x)).length / mine.length : 0;
  if (raw < UNIQUE_MIN) errs.push(`copy uniqueness ${raw.toFixed(1)}% (want ${UNIQUE_MIN}%+, against plumbing installation, Garbage Disposal, Faucet, Leak Detection and Repair, Emergency Plumbing, Plumbing Repair, Repiping, Pipe Repair, Sewer Repair, Sewer Backup Repair, Drain Cleaning and the four water heater services' pages)`);
  console.log(`${errs.length ? 'FAIL' : 'PASS'}  ${slug.padEnd(20)} unique ${raw.toFixed(1)}%${errs.length ? '\n      ' + errs.join('\n      ') : ''}`);
  if (errs.length) failed++;
}
console.log(`\n${Object.keys(towns).length} one-format towns checked, ${failed} failing`);
process.exit(failed ? 1 : 0);
