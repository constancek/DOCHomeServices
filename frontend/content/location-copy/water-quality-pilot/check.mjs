// Checks every one-format town file in this folder against page-format.md and
// the Water Quality section of location-writer-pack.md.
// Run from ./frontend:  node content/location-copy/water-quality-pilot/check.mjs [slug ...]
// Exit code 1 if any checked town fails. Costs no tokens: run it instead of
// asking an agent to check its own work.
// Uniqueness is measured against every other water quality page AND every Sump
// Pump, Plumbing Installation, Garbage Disposal, Faucet Repair, Leak Detection &
// Repair, Emergency Plumbing, Plumbing Repair, Whole-House Repiping, Pipe Repair,
// Sewer Repair, Sewer Backup Repair, Drain Cleaning, Water Heater Repair, Water
// Heater Installation, Water Heater Maintenance and Tankless Water Heater page,
// including the same town's, with the unrounded score (64.6% fails).
// Flow (owner, Dec 3-4, 2026): paragraphs must read as connected prose, so a
// paragraph whose sentences average under 13 words, or that has three short
// sentences (under 10 words) in a row, fails.
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { strings, shingles, loadDir, otherPhrases } from './phrase-cache.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const SAME_SUBJECT = ['sump-pumps-pilot', 'plumbing-installation-pilot', 'garbage-disposals-pilot', 'faucet-repair-replacement-pilot', 'leak-detection-repair-pilot', 'emergency-plumbing-pilot', 'plumbing-repair-pilot', 'whole-house-repiping-pilot', 'pipe-repair-replacement-pilot', 'sewer-repair-replacement-pilot', 'sewer-backup-repair-pilot', 'drain-cleaning-pilot', 'water-heater-repair-pilot', 'water-heater-installation-pilot', 'water-heater-maintenance-pilot', 'tankless-water-heater-pilot'];
const SERVICE_WORD = /\bWater Quality\b/; // every heading must name the service

// City of Cincinnati neighborhoods (_shared.md) plus Montgomery: Greater
// Cincinnati Water Works is confirmed there, so only these pages may give the
// master page's hardness figure or say the town's water is hard.
const CITY = new Set(`sedamsville sayler-park riverside east-price-hill west-price-hill lower-price-hill over-the-rhine downtown west-end
mount-adams mount-auburn clifton corryville northside college-hill walnut-hills east-walnut-hills avondale hyde-park oakley
mount-lookout columbia-tusculum mount-washington madisonville pleasant-ridge westwood pendleton queensgate cuf camp-washington
south-fairmount east-end north-fairmount evanston south-cumminsville english-woods north-avondale millvale paddock-hills
spring-grove-village linwood bond-hill villages-of-roll-hill east-westwood western-hills california carthage winton-hills
roselawn mount-airy hartwell kennedy-heights`.split(/\s+/).filter(Boolean));
const HARDNESS_OK = new Set([...CITY, 'montgomery']);
const HARD_FIGURE = /\b126\b|\b140\b|mg\/L|milligrams|grains?( per gallon)?\b|\bgpg\b/gi;
const HARD_WORDS = /\bhardness\b|\bhard[- ]water\b|\bwater (here |in [A-Z][\w’' .-]+ )?(is|runs|tends to be|comes out) (hard|very hard|fairly hard)\b/i;
// Hardness tied to the town must be conditional off the hardness pages.
const HARD_COND = /\b(if|whether|when|test|tests|tested|testing|depends|may|might|could)\b/i;

// Filter, softener, plumbing, appliance, tool and store brands. Case-sensitive on purpose.
const BRANDS = /\b(Culligan|Kinetico|EcoWater|RainSoft|Rainsoft|Pelican|SpringWell|Aquasana|Brita|PUR|ZeroWater|Pentair|Fleck|WaterBoss|Morton|Diamond Crystal|Whirlpool|GE Appliances|3M|Aquaboon|iSpring|APEC|Waterdrop|Home Depot|Lowe’?s|Menards|Ace Hardware|Rheem|A\. ?O\. Smith|Bradford White|Carrier|Trane|Lennox|Benjamin Franklin|Mr\.? Handyman|Roto-?Rooter|Mr\.? Rooter|Moen|Kohler|Delta|SharkBite|Sharkbite|Watts|RIDGID|Ridgid)\b/;
// Water quality (location-writer-pack.md): no sizes, flow or gallons figures;
// no septic, permit, sump, sewer, gas line, mold or code citations; no
// contaminants the master page doesn't name; no wells or lead pipes claimed.
// Health, bacteria, chlorine, lead (once) and financing (once) are allowed.
const SERVICE_BANNED = /\b\d+[- ]?(foot|feet|ft|inch|inches|micron|microns)\b|\b\d+ ?"|\bpsi\b|\bgpm\b|\bgph\b|\bgallons?\b|\bppm\b|\bppb\b|parts per (million|billion)|\bseptic\b|\bsump\b|\bsewer\b|\bMSD\b|Metropolitan Sewer|Public Health|Inspection Bureau|Buildings (&|and) Inspections|permit|historic (district|designation|review)|\bEnergy Star\b|gas line|\bmold\b|mildew|state-of-the-art|\binsta(nt|ntly)\b|eco-?friendly|\bPFAS\b|PFOA|forever chemicals|arsenic|nitrates?\b|fluorid|E\.? ?coli|legionell|\bcancer|disease|\bcure|lead (pipe|pipes|service|services|line|lines|solder|plumbing)|well water|private wells?|\bwellfield|\b(IPC|UPC)\b|plumbing code|\bcode section|warrant(y|ies)|trusted brands|thousands of dollars|\bemergenc(y|ies)\b|burst|backups?\b/i;
// Shares, not counts: "nearly nine in ten houses", never "312 of 400 homes".
const COUNT_PAIR = /\b\d[\d,]* (of|out of) (the |every |all )?\d[\d,]*\b/;
const BANNED = /—|–|!|7-day|seven-day|\(513\)|586-5107|\bcall now\b|\bcall today\b|8 ?am|8 ?pm|24\/7|around the clock|day or night|midnight|\$\d|\bACS\b|\btracts?\b|block group|survey data|birth ?year|birthday|\b\d+-point\b|\bpoint inspection\b|\bAFUE\b|\bSEER2?\b|\bMERV\b|radon|\d+ ?%|\d+ ?percent|\bR-?22\b|\bR-?410A?\b|\bFreon\b|\btons?\b|\bBTUs?\b|adds? years|extra years|years longer|\b\d+ to \d+ years|\d+-year|(one|two|three|five|ten|lifetime)[- ]year|pays? (back|for itself)|lasts? (about |up to |around )?\d+|\b\d+ ?degrees|°|\b\d+[- ]?(to \d+[- ]?)?(months?|weeks?|days?(?! a week))\b|\b\d+ ?(to \d+ ?)?(minutes?|mins?|hours?)\b|\b(two|three|four|five|six|seven|eight|ten|ninety|forty|thirty|48|forty-eight) (minutes|hours|days(?! a week)|months|weeks)\b|half an hour|\blow rates?\b|\binterest\b|\bAPR\b|0 ?%|no money down|monthly payments?|maintenance plans?|\brebates?\b|tax credits?|\bunlock|\bleverage|seamless|world-class|cutting-edge|game-changer|\belevate|\bempower|\bdelve|\bnavigat|\blandscape\b|\brealm\b|\brobust\b|\bcrucial\b|\bvital\b|\bpivotal\b|\bessential\b|peace of mind|rest assured|look no further|when it comes to|important to note|a wide range of|got you covered/i;
// The hardness figure, removed before the banned-text scan and checked separately.
const ALLOWED_SPANS = /\b126 to 140 mg\/L\b|\b(about )?7 to 8 grains per gallon\b/gi;
const NOT_HIRE = /(don’t|don't|do not|won’t|won't|will not|may not|might not|never) (even |really |actually )?need (us|a plumber|a pro|professional|a system|a softener|a filter|treatment)|probably (don’t|don't|do not) need|no need (for us|to call|for a plumber)|(skip|save) (yourself )?(the|a) (call|visit|trip)|(handle|do|fix|try) (this|that|it|these) yourself|before (you )?call(ing)? us|not (a job )?for us|nothing (we|a plumber) can do|(reasonable|fair|easy|simple) DIY|\bDIY\b|do it yourself|call (us|someone) when|yours to do|(can|could) (do|fix|handle|install|replace) (it |this |that )?yourself|without us\b|plenty of (homeowners|people|owners)|handle (it |this |that )?(on their own|themselves)|weekend (job|project)|needs? no plumber|no plumber (needed|required)|(don’t|don't|do not) need one\b|(doesn’t|doesn't|does not) need (us|a plumber|a pro|a system|treatment)|some (people|homeowners|owners) (do|handle)|(it|this|that) can wait/i; // the owner wants no "when not to hire us" content on service and location pages
// Plain decades, not presidents (owner voice: "built in the 1950s", never "Eisenhower-era").
const ERA = /\b(Truman|Eisenhower|Kennedy|Johnson|Nixon|Carter|Reagan|Clinton|Obama)\b(?![- ](Heights|Springs|Avenue|Road|Street|Drive|Park|Township|County|Lane|Pike))|\bFord[- ](years|era)\b/;
const INSURANCE = /\binsur(ance|er|ers)\b/i;
const UNIQUE_MIN = 65; // % of this town's copy (5-word phrases) not found in any other page counted above

// Words allowed straight after the town name. Anything else (a noun such as
// "homes", "water", "taps") means the town is being used as an adjective:
// write "water in Hebron", not "Hebron water".
const AFTER_TOWN = new Set(`and or but nor so yet than then if when while where which that who whose because since as
is are was were be been being has have had does do did can could will would should may might must
sits sit sat lies lie runs run ran gets get got keeps keep stays stay sees see saw means mean needs need tends tend
includes include holds hold rents rent heats heat uses use leans lean has still also itself too alone
at in on of for from to with by near into onto through across around along between under over up down off out
about after before until unless beyond past inside outside within without toward towards against per via
alike a an date dates feels feel usually often take takes call calls draws draw buys buy`.split(/\s+/).filter(Boolean));

const words = t => t.trim().split(/\s+/).filter(Boolean).length;
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const towns = loadDir(dir);
const otherShingles = new Set([...otherPhrases(SAME_SUBJECT.map(d => [d, path.join(dir, '..', d)]), 'water-quality').values()].flatMap(s => [...s]));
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
  if (c.emergencyParagraph) errs.push('emergencyParagraph set (water quality pages have no urgent section; leave it out)');
  range('whyParagraph', o.whyParagraph, 30, 55);
  if ((o.commonSituations ?? []).length !== 4) errs.push(`commonSituations ${(o.commonSituations ?? []).length} (want 4)`);
  const ps = o.proseSections ?? [];
  if (ps.length !== 3) errs.push(`proseSections ${ps.length} (want 3)`);
  if (ps[0]) range('proseSections[0] (testing and treatment)', ps[0].body, 85, 150);
  if (ps[1]) range('proseSections[1] (systems we install)', ps[1].body, 85, 150);
  if (ps[2]) range('proseSections[2] (why water quality matters)', ps[2].body, 60, 110);
  if (ps[0] && !/^Water Quality Testing and Treatment in .+$/.test(ps[0].title)) errs.push(`proseSections[0] title should be "Water Quality Testing and Treatment in [Town]"`);
  if (ps[1] && !/^Water Quality Systems We Install in .+$/.test(ps[1].title)) errs.push(`proseSections[1] title should be "Water Quality Systems We Install in [Town]"`);
  if (ps[2] && !/^Why Water Quality Matters for Homes in .+$/.test(ps[2].title)) errs.push(`proseSections[2] title should be "Why Water Quality Matters for Homes in [Town]"`);
  const b1 = (o.band1Heading ?? '').match(/^Signs of Poor Water Quality in (.+)$/);
  if (!b1) errs.push(`band1Heading should be "Signs of Poor Water Quality in [Town]"`);
  if (!/^Why .+ in .+ Call Us for Water Quality$/.test(o.whyTitle ?? '')) errs.push(`whyTitle should be "Why Homeowners in [Town] Call Us for Water Quality" ("Residents", "Homeowners and Landlords" etc. allowed)`);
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

  const town = b1 ? b1[1].replace(/^the /, '') : null;
  // Town name used as an adjective before any noun ("Hebron water").
  if (town) {
    const re = new RegExp(`\\b${esc(town)} ([a-z][a-z’'-]*)`, 'g');
    for (const s of strings(c)) {
      for (const m of s.matchAll(re)) if (!AFTER_TOWN.has(m[1])) errs.push(`town as adjective: "${town} ${m[1]}" in "${s.slice(0, 50)}..." (write "${m[1]} in ${town}")`);
    }
  }

  // Label-and-colon openers read like a checklist, not a person.
  for (const s of strings(c)) {
    for (const m of s.matchAll(/(?:^|[.;!?]\s+)([A-Z][A-Za-z’']*(?: [A-Za-z0-9’'.%-]+){0,4}):\s/g)) errs.push(`label-and-colon opener (write a full sentence): "${m[1]}:" in "${s.slice(0, 50)}..."`);
  }

  for (const raw of strings(c)) {
    const s = raw.replace(ALLOWED_SPANS, '');
    for (const re of [BANNED, BRANDS, SERVICE_BANNED, COUNT_PAIR, NOT_HIRE, ERA]) for (const m of s.matchAll(new RegExp(re.source, re.flags + 'g'))) {
      if (re === SERVICE_BANNED && slug === 'indian-hill' && /wellfield/i.test(m[0])) continue;
      errs.push(`banned text: "${m[0]}" in "${raw.slice(0, 50)}..."`);
    }
  }

  const all = strings(c).join(' ');
  const facts = fs.readFileSync(path.join(dir, '..', '..', 'town-facts', `${slug}.md`), 'utf8');
  const sentences = strings(c).flatMap(x => x.split(/(?<=[.!?])\s+/));
  const townRef = new RegExp(`\\b(${town ? esc(town) + '|' : ''}here|local|this (town|neighborhood|city|village|suburb|township|area))\\b`, 'i');

  // Hardness: the figure only on hardness pages, once; elsewhere hardness stays
  // general or conditional and is never claimed for the town.
  const figs = all.match(HARD_FIGURE) || [];
  if (figs.length && !HARDNESS_OK.has(slug)) errs.push(`hardness figure ("${figs[0]}") used outside the City of Cincinnati and Montgomery (Greater Cincinnati Water Works isn't confirmed here; leave the figure out)`);
  const figUses = (all.match(/\b126 to 140 mg\/L\b/gi) || []).length;
  if (figUses > 1) errs.push(`hardness figure used ${figUses} times (once per page)`);
  if (!HARDNESS_OK.has(slug)) for (const s of sentences) if (HARD_WORDS.test(s) && townRef.test(s) && !HARD_COND.test(s)) errs.push(`hard water claimed for the town, but only City of Cincinnati and Montgomery pages may say so (write it conditionally, "if the test shows hard water"): "${s.slice(0, 70)}..."`);
  if (slug === 'indian-hill' && /\b(water (here |in Indian Hill )?(is|runs) hard)\b/i.test(all)) errs.push('Indian Hill Water Works softens the water at the plant; don\'t call it hard');

  // Lead: the master page's "heavy metals like lead or mercury", once.
  const lead = (all.match(/\blead\b(?! to| the| it| a| up| into| back| away| out| with| each| every| any| in| on| off| from| our| your| their| straight| right| more)/gi) || []).length;
  if (lead > 1) errs.push(`lead comes up ${lead} times (once per page, as what a filter catches)`);
  const finance = strings(c).filter(x => /\bfinanc/i.test(x)).length;
  if (finance > 1) errs.push(`financing comes up in ${finance} places (once per page)`);
  if (/\bfinanc/i.test(c.localParagraph ?? '')) errs.push('financing in the localParagraph (put it in a prose section or FAQ, once)');
  const energy = (all.match(/energy sav/gi) || []).length;
  if (energy > 1) errs.push(`energy savings comes up ${energy} times (once per page)`);
  if (INSURANCE.test(all)) errs.push('insurance comes up (leave it out of water quality pages)');

  // Basements: never stated as a fact about this town unless the facts file mentions them.
  if (!/basement/i.test(facts)) for (const s of sentences) if (/basement/i.test(s) && townRef.test(s) && !/\b(if|with a basement|has a basement)\b/i.test(s)) errs.push(`basements stated as fact about the town, but the facts file never mentions them: "${s.slice(0, 70)}..."`);
  // Water utility: named only where the facts file names it.
  for (const [name, re] of [['Greater Cincinnati Water Works', /Greater Cincinnati Water Works|\bGCWW\b/], ['Northern Kentucky Water District', /Northern Kentucky Water|\bNKWD\b/], ['Indian Hill Water Works', /Indian Hill Water Works/]]) {
    if (re.test(all) && !re.test(facts) && !(name === 'Greater Cincinnati Water Works' && HARDNESS_OK.has(slug))) errs.push(`${name} named, but this town's facts file doesn't name it as the water supplier`);
  }

  if (/\b(bungalow|ranch|split-level|cottage|victorian|shotgun|cape cod|craftsman)s?\b/i.test(all) && !/\b(bungalow|ranch|split-level|cottage|victorian|shotgun|cape cod|craftsman)/i.test(facts)) errs.push('house style named (bungalow, ranch, cottage...) that the facts file never mentions');
  // Numbers: at most 3 figures in the localParagraph (advice, not a data sheet),
  // counting digits, years and word shares ("nine in ten", "a third").
  const wordFigs = ((c.localParagraph ?? '').match(/\b(one|two|three|four|five|six|seven|eight|nine) in (ten|four|five|three)\b|\b(a|one|two) (third|quarter|half)s?\b|\bhalf\b/gi) || []).length;
  const digitFigs = ((c.localParagraph ?? '').replace(ALLOWED_SPANS, 'X').match(/\d[\d,.]*/g) || []).length;
  if (wordFigs + digitFigs > 3) errs.push(`localParagraph has ${wordFigs + digitFigs} figures counting word shares ("nine in ten", "a third") and years; keep it to 3 at most`);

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
  if (orc && /\bKY\b|Kentucky|\bIN\b|Indiana/.test(facts.split('\n')[0])) errs.push(`ORC 5321.04 cited on a page outside Ohio`);
  const mine = townShingles[slug];
  // Unrounded comparison, so a 64.6% page can't pass as "65%".
  const raw = mine.length ? 100 * mine.filter(x => townCount.get(x) < 2 && !otherShingles.has(x)).length / mine.length : 0;
  if (raw < UNIQUE_MIN) errs.push(`copy uniqueness ${raw.toFixed(1)}% (want ${UNIQUE_MIN}%+, against water quality, Sump Pump, Plumbing Installation, Garbage Disposal, Faucet, Leak Detection and Repair, Emergency Plumbing, Plumbing Repair, Repiping, Pipe Repair, Sewer Repair, Sewer Backup Repair, Drain Cleaning and the four water heater services' pages)`);
  console.log(`${errs.length ? 'FAIL' : 'PASS'}  ${slug.padEnd(20)} unique ${raw.toFixed(1)}%${errs.length ? '\n      ' + errs.join('\n      ') : ''}`);
  if (errs.length) failed++;
}
console.log(`\n${Object.keys(towns).length} one-format towns checked, ${failed} failing`);
process.exit(failed ? 1 : 0);
