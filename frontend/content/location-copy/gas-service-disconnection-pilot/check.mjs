// Checks every one-format town file in this folder against page-format.md and
// the Gas Service Disconnection section of location-writer-pack.md.
// Run from ./frontend:  node content/location-copy/gas-service-disconnection-pilot/check.mjs [slug ...]
// Exit code 1 if any checked town fails. Costs no tokens: run it instead of
// asking an agent to check its own work.
// Uniqueness is measured against every other gas disconnection page AND every
// Gas Line Repair, Electricity Disconnection, Water
// Quality, Sump Pump, Plumbing Installation, Garbage Disposal, Faucet Repair,
// Leak Detection & Repair, Emergency Plumbing, Plumbing Repair, Whole-House
// Repiping, Pipe Repair, Sewer Repair, Sewer Backup Repair, Drain Cleaning,
// Water Heater Repair, Water Heater Installation, Water Heater Maintenance and
// Tankless Water Heater page, including the same town's, with the unrounded
// score (64.6% fails).
// Flow (owner, Dec 3-4, 2026): paragraphs must read as connected prose, so a
// paragraph whose sentences average under 13 words, or that has three short
// sentences (under 10 words) in a row, fails.
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { strings, shingles, loadDir, otherPhrases } from './phrase-cache.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const SAME_SUBJECT = ['gas-line-repair-replacement-pilot', 'electricity-disconnection-pilot', 'water-quality-pilot', 'sump-pumps-pilot', 'plumbing-installation-pilot', 'garbage-disposals-pilot', 'faucet-repair-replacement-pilot', 'leak-detection-repair-pilot', 'emergency-plumbing-pilot', 'plumbing-repair-pilot', 'whole-house-repiping-pilot', 'pipe-repair-replacement-pilot', 'sewer-repair-replacement-pilot', 'sewer-backup-repair-pilot', 'drain-cleaning-pilot', 'water-heater-repair-pilot', 'water-heater-installation-pilot', 'water-heater-maintenance-pilot', 'tankless-water-heater-pilot'];
const SERVICE_WORD = /\bGas\b/; // every heading must name the service (gas)

// City of Cincinnati neighborhoods (_shared.md). The only pages that may name
// the Department of Buildings & Inspections as the permit office.
const CITY = new Set(`sedamsville sayler-park riverside east-price-hill west-price-hill lower-price-hill over-the-rhine downtown west-end
mount-adams mount-auburn clifton corryville northside college-hill walnut-hills east-walnut-hills avondale hyde-park oakley
mount-lookout columbia-tusculum mount-washington madisonville pleasant-ridge westwood pendleton queensgate cuf camp-washington
south-fairmount east-end north-fairmount evanston south-cumminsville english-woods north-avondale millvale paddock-hills
spring-grove-village linwood bond-hill villages-of-roll-hill east-westwood western-hills california carthage winton-hills
roselawn mount-airy hartwell kennedy-heights`.split(/\s+/).filter(Boolean));

// Pipe, fitting, appliance, detector, tool and store brands. Case-sensitive on purpose.
const BRANDS = /\b(TracPipe|Gastite|CounterStrike|WardFlex|Pro-Flex|HOMEFLEX|Dormont|BrassCraft|Mueller|Ward Manufacturing|Kidde|First Alert|Nest|Generac|Kohler|Briggs|Champion|Rheem|A\. ?O\. Smith|Bradford White|Whirlpool|GE Appliances|Frigidaire|Maytag|LG|Samsung|Viking|Wolf|Home Depot|Lowe’?s|Menards|Ace Hardware|Carrier|Trane|Lennox|Benjamin Franklin|Mr\.? Handyman|Roto-?Rooter|Mr\.? Rooter|Moen|Delta|SharkBite|Sharkbite|Watts|RIDGID|Ridgid|Rectorseal|Teflon)\b/;
// Gas lines (location-writer-pack.md): no pressures, sizes, gallons or BTUs;
// no septic, sump, sewer, MSD, mold, hardness, insurance, financing, warranty,
// carbon monoxide, propane, code citations or homeowner leak tests.
// Health symptoms (once), CSST, black iron, permits and the gas utility are
// allowed within the rules below.
const SERVICE_BANNED = /\b\d+[- ]?(foot|feet|ft|inch|inches)\b|\b\d+ ?"|\bpsi\b|pounds per square|\bgallons?\b|\bseptic\b|\bsump\b|\bsewer\b|\bMSD\b|Metropolitan Sewer|\bCIPP\b|trenchless|Public Health|Inspection Bureau|historic (district|designation|review)|\bEnergy Star\b|waterproof|\bmold\b|mildew|state-of-the-art|\binsta(nt|ntly)\b|eco-?friendly|carbon monoxide|\bCO (alarm|detector)s?\b|propane|\b(IPC|UPC|IFGC|NFPA)\b|\bcode section|\bfinanc|warrant(y|ies)|thousands of dollars|\binsur(ance|er|ers)\b|soap(y)? (water|bubbles?|solution)|bubble test|contractor registration|\bhardness\b|hard[- ]water|softener|lead pipe|well water|(?<!Mount )\bhealth|\bunpaid\b|past[- ]due|non-?payment|payment plans?|behind on (the |your )?bills?|\bPUCO\b|Public Utilities Commission|Public Service Commission|next business day/i;
// Shares, not counts: "about seven in ten homes heat with gas", never "4,210 homes".
const COUNT_PAIR = /\b\d[\d,]* (of|out of) (the |every |all )?\d[\d,]*\b/;
const BANNED = /—|–|!|7-day|seven-day|\(513\)|586-5107|\bcall now\b|\bcall today\b|8 ?am|8 ?pm|24\/7|around the clock|day or night|midnight|\$\d|\bACS\b|\btracts?\b|block group|survey data|birth ?year|birthday|\b\d+-point\b|\bpoint inspection\b|\bAFUE\b|\bSEER2?\b|\bMERV\b|radon|\d+ ?%|\d+ ?percent|\bR-?22\b|\bR-?410A?\b|\bFreon\b|\btons?\b|\bBTUs?\b|adds? years|extra years|years longer|\b\d+ to \d+ years|\d+-year|(one|two|three|five|ten|lifetime)[- ]year|pays? (back|for itself)|lasts? (about |up to |around )?\d+|\b\d+ ?degrees|°|\b\d+[- ]?(to \d+[- ]?)?(months?|weeks?|days?(?! a week))\b|\b\d+ ?(to \d+ ?)?(minutes?|mins?|hours?)\b|\b(two|three|four|five|six|seven|eight|ten|ninety|forty|thirty|48|forty-eight) (minutes|hours|days(?! a week)|months|weeks)\b|half an hour|\blow rates?\b|\binterest\b|\bAPR\b|0 ?%|no money down|monthly payments?|maintenance plans?|\brebates?\b|tax credits?|\bunlock|\bleverage|seamless|world-class|cutting-edge|game-changer|\belevate|\bempower|\bdelve|\bnavigat|\blandscape\b|\brealm\b|\brobust\b|\bcrucial\b|\bvital\b|\bpivotal\b|\bessential\b|peace of mind|rest assured|look no further|when it comes to|important to note|a wide range of|got you covered|\binches of rain|\bcrest(s|ed)?\b|flood stage/i;
const NOT_HIRE = /(don’t|don't|do not|won’t|won't|will not|may not|might not|never) (even |really |actually )?need (us|a plumber|a pro|professional|a repair)|probably (don’t|don't|do not) need|no need (for us|to call|for a plumber)|(skip|save) (yourself )?(the|a) (call|visit|trip)|(handle|do|fix|try|tighten|patch|tape) (this|that|it|these|the fitting|the joint) yourself|before (you )?call(ing)? us|not (a job )?for us|nothing (we|a plumber) can do|(reasonable|fair|easy|simple) DIY|\bDIY\b|do it yourself|call (us|someone) when|yours to do|(can|could) (do|fix|handle|install|replace|tighten) (it |this |that )?yourself|without us\b|plenty of (homeowners|people|owners)|handle (it |this |that )?(on their own|themselves)|weekend (job|project)|needs? no plumber|no plumber (needed|required)|(don’t|don't|do not) need one\b|(doesn’t|doesn't|does not) need (us|a plumber|a pro)|some (people|homeowners|owners) (do|handle)|(it|this|that) can wait|(not|isn’t|isn't) (a |really a |really an )?(real |true )?emergency|not a plumbing (call|appointment|job)|(an account|a phone call),? not a plumber|start(ing)? service in your name/i; // the owner wants no "when not to hire us" content on service and location pages
// Plain decades, not presidents (owner voice: "built in the 1950s", never "Eisenhower-era").
const ERA = /\b(Truman|Eisenhower|Kennedy|Johnson|Nixon|Carter|Reagan|Clinton|Obama)\b(?![- ](Heights|Springs|Avenue|Road|Street|Drive|Park|Township|County|Lane|Pike))|\bFord[- ](years|era)\b/;
const UNIQUE_MIN = 65; // % of this town's copy (5-word phrases) not found in any other page counted above

// Words allowed straight after the town name. Anything else (a noun such as
// "homes", "lines", "kitchens") means the town is being used as an adjective:
// write "gas lines in Hebron", not "Hebron gas lines".
const AFTER_TOWN = new Set(`and or but nor so yet than then if when while where which that who whose because since as
is are was were be been being has have had does do did can could will would should may might must
sits sit sat lies lie runs run ran gets get got keeps keep stays stay sees see saw means mean needs need tends tend
includes include holds hold rents rent heats heat uses use leans lean has still also itself too alone
at in on of for from to with by near into onto through across around along between under over up down off out
about after before until unless beyond past inside outside within without toward towards against per via
alike a an date dates feels feel fix fixes usually often take takes call calls issues issue runs
start starts started fail fails failed come comes came go goes went begin begins began become becomes became
happen happens happened serve serves served smell smells dating carrying going coming mostly tend trace traces
show shows showed look looks looked turn turns turned involve involves involved range ranges ranged went`.split(/\s+/).filter(Boolean));

// Gas wave (Dec 6, 2026): verbs after the town are fine, so flag only a noun
// after the town name ("Hebron homes", "Hebron gas lines").
const TOWN_NOUNS = new Set(`homes home houses house homeowners homeowner residents resident landlords landlord tenants tenant renters renter
families family neighbors kitchens kitchen basements basement garages garage lines line gas pipes pipe piping plumbers plumber
plumbing apartments apartment buildings building streets street neighborhood neighborhoods properties property owners owner
customers customer jobs job area areas subdivisions subdivision duplexes duplex housing ranges dryers dryer furnaces furnace
water heaters heater appliances appliance meters meter yards yard lots lot blocks block townhomes condos remodel remodels
repairs repair service services crews crew visits visit fireplaces fireplace generators generator shutoff shutoffs
reconnect reconnects utility disconnection disconnections`.split(/\s+/).filter(Boolean));
const words = t => t.trim().split(/\s+/).filter(Boolean).length;
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const towns = loadDir(dir);
const otherShingles = new Set([...otherPhrases(SAME_SUBJECT.map(d => [d, path.join(dir, '..', d)]), 'gas-disc').values()].flatMap(s => [...s]));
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
  if (ps[0]) range('proseSections[0] (getting the gas back on)', ps[0].body, 85, 150);
  if (ps[1]) range('proseSections[1] (red tags and meter locks)', ps[1].body, 85, 150);
  if (ps[2]) range('proseSections[2] (vacant homes)', ps[2].body, 60, 110);
  if (ps[0] && !/^Getting Your Gas Turned Back On in .+$/.test(ps[0].title)) errs.push(`proseSections[0] title should be "Getting Your Gas Turned Back On in [Town]"`);
  if (ps[1] && !/^Red-Tagged Gas Appliances and Meter Locks in .+$/.test(ps[1].title)) errs.push(`proseSections[1] title should be "Red-Tagged Gas Appliances and Meter Locks in [Town]"`);
  if (ps[2] && !/^Vacant Homes and Gas Restoration in .+$/.test(ps[2].title)) errs.push(`proseSections[2] title should be "Vacant Homes and Gas Restoration in [Town]"`);
  const b1 = (o.band1Heading ?? '').match(/^Why Gas Service Gets Shut Off in (.+)$/);
  if (!b1) errs.push(`band1Heading should be "Why Gas Service Gets Shut Off in [Town]"`);
  if (!/^Why .+ in .+ Call Us After a Gas Shutoff$/.test(o.whyTitle ?? '')) errs.push(`whyTitle should be "Why Homeowners in [Town] Call Us After a Gas Shutoff" ("Residents", "Homeowners and Landlords" etc. allowed)`);
  if (![2, 3].includes((c.localFaqs ?? []).length)) errs.push(`localFaqs ${(c.localFaqs ?? []).length} (want 2 or 3)`);
  if ((o.sharedFaqs ?? []).length !== 3) errs.push(`sharedFaqs ${(o.sharedFaqs ?? []).length} (want 3)`);
  const faqs = [...(c.localFaqs ?? []), ...(o.sharedFaqs ?? [])];
  faqs.forEach((f, i) => range(`faq[${i}] answer`, f.a, 35, 80));
  for (const h of [o.band1Heading, o.whyTitle, ...ps.map(p => p.title)]) if (h && !SERVICE_WORD.test(h)) errs.push(`heading lacks service: "${h}"`);
  if (c.emergencyParagraph && !/\b(outside|leave|leaving|get out)\b/i.test(c.emergencyParagraph)) errs.push('emergencyParagraph lacks the gas-smell step (leave the house and call from outside)');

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
  // Town name used as an adjective before any noun ("Hebron gas lines").
  if (town) {
    const re = new RegExp(`\\b${esc(town)} ([a-z][a-z’'-]*)`, 'g');
    for (const s of strings(c)) {
      for (const m of s.matchAll(re)) if (TOWN_NOUNS.has(m[1]) && !AFTER_TOWN.has(m[1])) errs.push(`town as adjective: "${town} ${m[1]}" in "${s.slice(0, 50)}..." (write "${m[1]} in ${town}")`);
    }
  }

  // Label-and-colon openers read like a checklist, not a person.
  for (const s of strings(c)) {
    for (const m of s.matchAll(/(?:^|[.;!?]\s+)([A-Z][A-Za-z’']*(?: [A-Za-z0-9’'.%-]+){0,4}):\s/g)) errs.push(`label-and-colon opener (write a full sentence): "${m[1]}:" in "${s.slice(0, 50)}..."`);
  }

  for (const s of strings(c)) {
    for (const re of [BANNED, BRANDS, SERVICE_BANNED, COUNT_PAIR, NOT_HIRE, ERA]) for (const m of s.matchAll(new RegExp(re.source, re.flags + 'g'))) errs.push(`banned text: "${m[0]}" in "${s.slice(0, 50)}..."`);
  }

  const all = strings(c).join(' ');
  const facts = fs.readFileSync(path.join(dir, '..', '..', 'town-facts', `${slug}.md`), 'utf8');
  const kyIn = /\bKY\b|Kentucky|\bIN\b|Indiana/.test(facts.split('\n')[0]);
  const ky = /\bKY\b|Kentucky/.test(facts.split('\n')[0]);
  // Gas utility: Duke only where the facts file confirms Duke supplies gas; Hamilton runs its own.
  const dukeGas = facts.split('\n').some(l => /Duke/.test(l) && /\bgas\b/i.test(l) && !/unverified/i.test(l));
  if (/\bDuke\b/.test(all) && (slug === 'hamilton' || !dukeGas)) errs.push(slug === 'hamilton' ? 'Duke named on the Hamilton page (the City of Hamilton runs its own gas utility)' : 'Duke named as the gas utility, but the facts file doesn\'t confirm Duke supplies gas here (write "the gas utility")');
  const duke = (all.match(/\bDuke\b/g) || []).length;
  if (duke > 1) errs.push(`Duke named ${duke} times (once per page)`);
  // Permit offices.
  if (/Buildings (&|and) Inspections/.test(all) && !CITY.has(slug)) errs.push('Buildings & Inspections named outside the City of Cincinnati (name no office here)');
  if (/\bstate(’s|'s)? (plumbing|inspect)|\bKentucky(’s|'s)? (state )?plumbing|\bstate plumbing\b/i.test(all) && !ky) errs.push('state plumbing inspection mentioned on a page outside Kentucky');
  // Meter-lock law: a criminal offense in Ohio and Kentucky (master page); Indiana pages say only that the lock is the utility's to remove.
  const indiana = /\bIN\b|Indiana/.test(facts.split('\n')[0]);
  if (indiana && /\b(criminal|illegal|against the law|offen[cs]e)\b/i.test(all)) errs.push('meter-lock law stated on an Indiana page (say only that the lock is the utility\'s to remove)');
  if (/\boffence\b/i.test(all)) errs.push('British spelling "offence" (write "offense")');
  // Health symptoms once per page.
  const sick = strings(c).filter(x => /dizz|headache|nausea/i.test(x)).length;
  if (sick > 1) errs.push(`dizziness/headache/nausea comes up in ${sick} places (once per page)`);
  const floods = strings(c).flatMap(x => x.split(/(?<=[.!?])\s+/)).filter(x => /\bflood/i.test(x)).length;
  if (floods > 1) errs.push(`floods come up in ${floods} sentences (once per page at most)`);
  const value = strings(c).filter(x => /property value|resale|buyers?\b/i.test(x)).length;
  if (value > 1) errs.push(`property value comes up in ${value} places (once per page)`);

  // Basements and crawl spaces: never stated as a fact about this town unless
  // the facts file mentions them; general lines are fine.
  const sentences = strings(c).flatMap(x => x.split(/(?<=[.!?])\s+/));
  const townRef = new RegExp(`\\b(${town ? esc(town) + '|' : ''}here|local|this (town|neighborhood|city|village|suburb|township|area))\\b`, 'i');
  const COND = /\b(if|with a basement|has a basement|have a basement|any basement|with a crawl ?space|has a crawl ?space|have a crawl ?space|houses with|homes with|a house with|a home with)\b/i;
  for (const [word, re] of [['basements', /basement/i], ['crawl spaces', /crawl ?space/i]]) {
    if (re.test(facts)) continue;
    for (const s of sentences) if (re.test(s) && townRef.test(s) && !COND.test(s)) errs.push(`${word} stated as fact about the town, but the facts file never mentions them (write it conditionally, "if your house in ${town ?? 'town'} has a basement"): "${s.slice(0, 70)}..."`);
  }

  if (/\b(bungalow|ranch|split-level|cottage|victorian|shotgun|cape cod|craftsman)s?\b/i.test(all) && !/\b(bungalow|ranch|split-level|cottage|victorian|shotgun|cape cod|craftsman)/i.test(facts)) errs.push('house style named (bungalow, ranch, cottage...) that the facts file never mentions');
  // Numbers: at most 3 figures in the localParagraph (advice, not a data sheet),
  // counting digits, years and word shares ("nine in ten", "a third").
  const wordFigs = ((c.localParagraph ?? '').match(/\b(one|two|three|four|five|six|seven|eight|nine) in (ten|four|five|three)\b|\b(a|one|two) (third|quarter|half)s?\b|\bhalf\b/gi) || []).length;
  const digitFigs = ((c.localParagraph ?? '').match(/\d[\d,.]*/g) || []).length;
  if (wordFigs + digitFigs > 3) errs.push(`localParagraph has ${wordFigs + digitFigs} figures counting word shares ("nine in ten", "a third") and years; keep it to 3 at most`);

  // Flow: paragraphs read as connected prose, not clipped sentences that jump point to point.
  const flowBlocks = [['localParagraph', c.localParagraph], ['emergencyParagraph', c.emergencyParagraph], ['whyParagraph', o.whyParagraph], ...ps.map((p, i) => [`proseSections[${i}]`, p.body]), ...faqs.map((f, i) => [`faq[${i}] answer`, f.a])].filter(([, t]) => t);
  for (const [label, t] of flowBlocks) {
    const sents = t.trim().split(/(?<=[.!?])\s+/).map(x => words(x));
    const avg = sents.reduce((a, n) => a + n, 0) / sents.length;
    if (avg < 13) errs.push(`choppy: ${label} sentences average ${avg.toFixed(1)} words (want 13+; join and connect them so the paragraph reads as one explanation)`);
    let run = 0;
    for (const n of sents) { run = n < 10 ? run + 1 : 0; if (run === 3) { errs.push(`choppy: ${label} has three short sentences in a row (connect them)`); break; } }
  }
  const orc = (all.match(/\b5321\b/g) || []).length;
  if (orc > 1) errs.push(`ORC 5321.04 cited ${orc} times (once per page)`);
  if (orc && kyIn) errs.push(`ORC 5321.04 cited on a page outside Ohio`);
  const mine = townShingles[slug];
  // Unrounded comparison, so a 64.6% page can't pass as "65%".
  const raw = mine.length ? 100 * mine.filter(x => townCount.get(x) < 2 && !otherShingles.has(x)).length / mine.length : 0;
  if (raw < UNIQUE_MIN) errs.push(`copy uniqueness ${raw.toFixed(1)}% (want ${UNIQUE_MIN}%+, against gas disconnection, Gas Line Repair, Electricity Disconnection, Water Quality, Sump Pump, Plumbing Installation, Garbage Disposal, Faucet, Leak Detection and Repair, Emergency Plumbing, Plumbing Repair, Repiping, Pipe Repair, Sewer Repair, Sewer Backup Repair, Drain Cleaning and the four water heater services' pages)`);
  console.log(`${errs.length ? 'FAIL' : 'PASS'}  ${slug.padEnd(20)} unique ${raw.toFixed(1)}%${errs.length ? '\n      ' + errs.join('\n      ') : ''}`);
  if (errs.length) failed++;
}
console.log(`\n${Object.keys(towns).length} one-format towns checked, ${failed} failing`);
process.exit(failed ? 1 : 0);
