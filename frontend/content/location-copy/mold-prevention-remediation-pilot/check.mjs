// Checks every one-format town file in this folder against page-format.md and
// the Mold Prevention & Remediation section of location-writer-pack.md.
// Run from ./frontend:  node content/location-copy/mold-prevention-remediation-pilot/check.mjs [slug ...]
// Uniqueness is also measured against every Structural Drying and Indoor Air Quality page.
// Exit code 1 if any checked town fails. Costs no tokens: run it instead of
// asking an agent to check its own work.
// Uniqueness is measured against every other structural-drying page AND every
// Emergency Water Extraction, Water Damage Restoration, Basement Flood Plumbing, After-Flood Plumbing, Gas
// Service Disconnection, Gas Line Repair, Electricity Disconnection, Water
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
const SAME_SUBJECT = ['structural-drying-pilot', 'indoor-air-quality-pilot', 'emergency-water-extraction-pilot', 'water-damage-restoration-pilot', 'basement-flood-plumbing-pilot', 'after-flood-plumbing-pilot','gas-service-disconnection-pilot', 'gas-line-repair-replacement-pilot', 'electricity-disconnection-pilot', 'water-quality-pilot', 'sump-pumps-pilot', 'plumbing-installation-pilot', 'garbage-disposals-pilot', 'faucet-repair-replacement-pilot', 'leak-detection-repair-pilot', 'emergency-plumbing-pilot', 'plumbing-repair-pilot', 'whole-house-repiping-pilot', 'pipe-repair-replacement-pilot', 'sewer-repair-replacement-pilot', 'sewer-backup-repair-pilot', 'drain-cleaning-pilot', 'water-heater-repair-pilot', 'water-heater-installation-pilot', 'water-heater-maintenance-pilot', 'tankless-water-heater-pilot'];
const SERVICE_WORD = /\bMold\b/; // every heading must name the service (mold)

// The master page's one time figure, allowed once, never in the localParagraph:
// mold can begin establishing in damp material within roughly 24 to 48 hours.
const ALLOWED_FIGS = [/\b24 to 48 hours\b/gi];

// Pipe, fitting, appliance, pump, camera, tool and store brands. Case-sensitive on purpose.
const BRANDS = /\b(Kidde|First Alert|Nest|Generac|Kohler|Briggs|Champion|Rheem|A\. ?O\. Smith|Bradford White|Whirlpool|GE Appliances|Frigidaire|Maytag|LG|Samsung|Viking|Wolf|Home Depot|Lowe’?s|Menards|Ace Hardware|Carrier|Trane|Lennox|Benjamin Franklin|Mr\.? Handyman|Roto-?Rooter|Mr\.? Rooter|Moen|Delta|SharkBite|Sharkbite|Watts|RIDGID|Ridgid|Zoeller|Little Giant|Basement Watchdog|Teflon|SERVPRO|Servpro|ServiceMaster|Paul Davis|Concrobium|Clorox|Lysol|Kilz|KILZ|Zinsser|Mold Armor|Benefect|RMR)\b/;
// Water damage restoration (location-writer-pack.md): no sizes, pressures, gallons;
// no septic, carbon monoxide, propane, permits, financing, warranties, code
// citations, named utilities, flood-zone claims, waterproofing, battery
// backups, MSD (not on this master page), certifications, "toxic"/"black mold"
// scare lines, remediation claims (beyond naming our Mold Prevention &
// Remediation service once), shop vacs or box fans. Mold, insurance
// documentation, air movers and dehumidifiers are allowed within the rules below.
const SERVICE_BANNED = /\b\d+[- ]?(foot|feet|ft|inch|inches)\b|\b\d+ ?"|\bpsi\b|pounds per square|\bgallons?\b|\bseptic\b|\bCIPP\b|trenchless|Public Health|historic (district|designation|review)|\bEnergy Star\b|waterproof|\bmould\b|black mold|toxic|deadly|encapsulat|duct cleaning|state-of-the-art|\binsta(nt|ntly)\b|eco-?friendly|carbon monoxide|\bCO (alarm|detector)s?\b|propane|\b(IPC|UPC|IFGC|NFPA|IICRC)\b|\bcertified\b|\bcode section|\bfinanc|warrant(y|ies)|thousands of dollars|\bpermits?\b|contractor registration|\bhardness\b|hard[- ]water|softener|lead pipe|\bDuke\b|Water Works|\bGCWW\b|\bSD1\b|Sanitation District|\bMSD\b|Metropolitan Sewer|\bFEMA\b|flood ?zones?|flood ?plains?|flood ?ways?|\bdeductible|\bclaim (amount|payout)|French drain|drain tile|battery[- ]backup|\bbattery\b|horsepower|shop ?vac|box fans?|mop and a fan|equipment you (do not|don’t|don't) need|\bsealant|\bsealer|will (be )?(fully )?covered|fully covered|(?<!more )\b(usually|commonly|typically|normally|generally|often) (is |are )?covered\b|testing (company|companies|firm|firms|lab|labs|service)|\blab(s|oratory|oratories)?\b|independent (company|firm|inspector|contractor)|\boften not\b|(usually|probably|often) (not )?(unnecessary|not needed)|what you already know|maintenance (job|issue for you)|not a remediation job|money wasted|wasted money|waste of money|we(’ll|'ll| will) (say|tell you) so|clean it,? (and )?run|insurance (will|always) (pay|cover)|guarantee(d|s)? (that )?(the )?(claim|coverage)|open a window and move on|nothing (porous )?left to dry|not a drying job|runs? (up )?your meter|needs? nothing\b|drying (is )?(normally|usually|generally|typically) (is )?(covered|too)|(normally|usually) (covered|paid) too|if (it|the source) (is|isn’t|isn't) (not )?plumbing/i;
// Shares, not counts: "about seven in ten homes", never "4,210 homes".
const COUNT_PAIR = /\b\d[\d,]* (of|out of) (the |every |all )?\d[\d,]*\b/;
const BANNED = /—|–|!|7-day|seven-day|\(513\)|586-5107|\bcall now\b|\bcall today\b|8 ?am|8 ?pm|24\/7|around the clock|day or night|midnight|\$\d|\bACS\b|\btracts?\b|block group|survey data|birth ?year|birthday|\b\d+-point\b|\bpoint inspection\b|\bAFUE\b|\bSEER2?\b|\bMERV\b|radon|\d+ ?%|\d+ ?percent|\bR-?22\b|\bR-?410A?\b|\bFreon\b|\btons?\b|\bBTUs?\b|adds? years|extra years|years longer|\b\d+ to \d+ years|\d+-year|(one|two|three|five|ten|lifetime)[- ]year|pays? (back|for itself)|lasts? (about |up to |around )?\d+|\b\d+ ?degrees|°|\b\d+[- ]?(to \d+[- ]?)?(months?|weeks?|days?(?! a week))\b|\b\d+ ?(to \d+ ?)?(minutes?|mins?|hours?)\b|\b(two|three|four|five|six|seven|eight|ten|ninety|forty|thirty|48|forty-eight) (minutes|hours|days(?! a week)|months|weeks)\b|half an hour|\blow rates?\b|\binterest\b|\bAPR\b|0 ?%|no money down|monthly payments?|maintenance plans?|\brebates?\b|tax credits?|\bunlock|\bleverage|seamless|world-class|cutting-edge|game-changer|\belevate|\bempower|\bdelve|\bnavigat|\blandscape\b|\brealm\b|\brobust\b|\bcrucial\b|\bvital\b|\bpivotal\b|\bessential\b|peace of mind|rest assured|look no further|when it comes to|important to note|a wide range of|got you covered|\binches of rain|\bcrest(s|ed)?\b|flood stage/i;
const NOT_HIRE = /(don’t|don't|do not|won’t|won't|will not|may not|might not|never) (even |really |actually )?need (us|this|a plumber|a pro|professional|a repair|an inspection|a check)|probably (don’t|don't|do not) need|probably not\b|no need (for us|to call|for a plumber)|(skip|save) (yourself )?(the|a) (call|visit|trip|truck)|(handle|do|fix|try|tighten|patch|tape) (this|that|it|these|the fitting|the joint) yourself|before (you )?call(ing)? us|not (a job )?for us|nothing (we|a plumber) can do|nothing (here )?(worth|to fix)|worth paying us|send(ing)? a truck|(reasonable|fair|easy|simple) DIY|\bDIY\b|do it yourself|call (us|someone) when|yours to do|(can|could) (do|fix|handle|install|replace|tighten) (it |this |that )?yourself|without us\b|plenty of (homeowners|people|owners)|handle (it |this |that )?(on their own|themselves)|weekend (job|project)|needs? no plumber|no plumber (needed|required)|(don’t|don't|do not) need one\b|(doesn’t|doesn't|does not) need (us|a plumber|a pro)|some (people|homeowners|owners) (do|handle)|(it|this|that) can wait|(not|isn’t|isn't) (a |really a |really an )?(real |true )?emergency|not a plumbing (call|appointment|job)|a different job|someone else|another (company|contractor)|(call|get|hire) an electrician|right call,? not us|than take the job|(isn’t|isn't|is not|not) (a )?plumbing (at all|problem|failure)/i; // the owner wants no "when not to hire us" content on service and location pages
// Plain decades, not presidents (owner voice: "built in the 1950s", never "Eisenhower-era").
const ERA = /\b(Truman|Eisenhower|Kennedy|Johnson|Nixon|Carter|Reagan|Clinton|Obama)\b(?![- ](Heights|Springs|Avenue|Road|Street|Drive|Park|Township|County|Lane|Pike))|\bFord[- ](years|era)\b/;
// American spelling only. "Union Centre" is a place name.
const BRITISH = /\b(neighbour\w*|colour\w*|odour\w*|judgement|offence|metre|programme|favour\w*|labour|organis\w+|realis\w+|recognis\w+|travelled|travelling|(?<!Union )centre|storey|storeys|grey)\b/i;
const UNIQUE_MIN = 65; // % of this town's copy (5-word phrases) not found in any other page counted above

// Words allowed straight after the town name.
const AFTER_TOWN = new Set(`and or but nor so yet than then if when while where which that who whose because since as
is are was were be been being has have had does do did can could will would should may might must
sits sit sat lies lie runs run ran gets get got keeps keep stays stay sees see saw means mean needs need tends tend
includes include holds hold rents rent heats heat uses use leans lean has still also itself too alone
at in on of for from to with by near into onto through across around along between under over up down off out
about after before until unless beyond past inside outside within without toward towards against per via
alike a an date dates feels feel fix fixes usually often take takes call calls issues issue runs
start starts started fail fails failed come comes came go goes went begin begins began become becomes became
happen happens happened serve serves served smell smells dating carrying going coming mostly tend trace traces
show shows showed look looks looked turn turns turned involve involves involved range ranges ranged went
flood flooding floods flooded`.split(/\s+/).filter(Boolean));

// Flag only a noun after the town name ("Hebron homes", "Hebron basements").
const TOWN_NOUNS = new Set(`homes home houses house homeowners homeowner residents resident landlords landlord tenants tenant renters renter
families family neighbors kitchens kitchen basements basement garages garage lines line gas pipes pipe piping plumbers plumber
plumbing apartments apartment buildings building streets street neighborhood neighborhoods properties property owners owner
customers customer jobs job area areas subdivisions subdivision duplexes duplex housing furnaces furnace
water heaters heater appliances appliance meters meter yards yard lots lot blocks block townhomes condos
repairs repair service services crews crew visits visit drains drain sewer sewers mains main flood floods flooding storm storms
cleanup recovery sump pumps pump valves valve shutoffs shutoff inspection inspections
walls wall ceilings ceiling floors floor drywall carpet carpets subfloor subfloors restoration drying damage leaks leak extraction pumping
moisture readings equipment framing joists hardwood plaster insulation mold growth remediation bathrooms bathroom attics attic`.split(/\s+/).filter(Boolean));
// Rivers and creeks: named only where the facts file names them.
const WATERS = ['Ohio River', 'Licking River', 'Little Miami', 'Great Miami', 'Mill Creek', 'Muddy Creek', 'Duck Creek', 'Banklick', 'Gunpowder Creek', 'Whitewater', 'East Fork', 'Dry Fork', 'Taylor Creek', 'Sycamore Creek', 'Twelvemile', 'Four Mile', 'Indian Creek', 'Stonelick'];
const words = t => t.trim().split(/\s+/).filter(Boolean).length;
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const towns = loadDir(dir);
const otherShingles = new Set([...otherPhrases(SAME_SUBJECT.map(d => [d, path.join(dir, '..', d)]), 'mold-prevention-remediation').values()].flatMap(s => [...s]));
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
  if (c.emergencyParagraph) errs.push('emergencyParagraph is set (Mold pages have no urgent section; leave the field out)');
  range('whyParagraph', o.whyParagraph, 30, 55);
  if ((o.commonSituations ?? []).length !== 4) errs.push(`commonSituations ${(o.commonSituations ?? []).length} (want 4)`);
  const ps = o.proseSections ?? [];
  if (ps.length !== 3) errs.push(`proseSections ${ps.length} (want 3)`);
  if (ps[0]) range('proseSections[0] (how mold remediation works)', ps[0].body, 85, 150);
  if (ps[1]) range('proseSections[1] (what it removes)', ps[1].body, 75, 140);
  if (ps[2]) range('proseSections[2] (keeping it from coming back)', ps[2].body, 60, 120);
  if (ps[0] && !/^How Mold Remediation Works in .+$/.test(ps[0].title)) errs.push(`proseSections[0] title should be "How Mold Remediation Works in [Town]"`);
  if (ps[1] && !/^What Mold Remediation Removes in .+$/.test(ps[1].title)) errs.push(`proseSections[1] title should be "What Mold Remediation Removes in [Town]"`);
  if (ps[2] && !/^Keeping Mold From Coming Back in .+$/.test(ps[2].title)) errs.push(`proseSections[2] title should be "Keeping Mold From Coming Back in [Town]"`);
  const b1 = (o.band1Heading ?? '').match(/^Signs of a Mold Problem in (?:Homes|Houses|Apartments|Homes and Apartments|Houses and Apartments|Buildings) in (.+)$/);
  if (!b1) errs.push(`band1Heading should be "Signs of a Mold Problem in Homes in [Town]" ("Houses", "Apartments", "Homes and Apartments", "Buildings" allowed)`);
  if (!/^Why .+ in .+ Call Us for Mold Remediation$/.test(o.whyTitle ?? '')) errs.push(`whyTitle should be "Why Homeowners in [Town] Call Us for Mold Remediation" ("Residents", "Homeowners and Landlords" etc. allowed)`);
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

  // The master page's time figure: once per page.
  const all = strings(c).join(' ');
  for (const re of ALLOWED_FIGS) { const n = (all.match(re) || []).length; if (n > 1) errs.push(`"${re.source.replace(/\\b/g, '')}" comes up ${n} times (once per page)`); }
  const allowFigs = s => ALLOWED_FIGS.reduce((t, re) => t.replace(re, 'X'), s);
  const fields = [c.localParagraph, c.emergencyParagraph, c.commonIntro, o.ctaLine, o.whyParagraph, (o.commonSituations ?? []).join(' '), ...ps.map(p => p.body), ...faqs.map(f => `${f.q} ${f.a}`)].filter(Boolean);
  // The master's 24-48 hours line: never in the localParagraph.
  if (/\b24 to 48 hours\b/i.test(c.localParagraph ?? '')) errs.push('"24 to 48 hours" is in the localParagraph (put it in a prose section or FAQ)');
  // Insurance: the documentation line, at most two fields (an FAQ's question and answer count as one); never amounts or promises.
  const insN = fields.filter(x => /\binsur|adjuster|\bclaims?\b/i.test(x)).length;
  if (insN > 2) errs.push(`insurance comes up in ${insN} fields (two per page at most; an FAQ counts once)`);

  for (const s of strings(c)) {
    const t = allowFigs(s);
    for (const re of [BANNED, BRANDS, SERVICE_BANNED, COUNT_PAIR, NOT_HIRE, ERA, BRITISH]) for (const m of t.matchAll(new RegExp(re.source, re.flags + 'g'))) errs.push(`banned text: "${m[0]}" in "${s.slice(0, 50)}..."`);
  }
  if (/Union Center\b/.test(all)) errs.push('"Union Centre" is the place name; keep its spelling');

  const facts = fs.readFileSync(path.join(dir, '..', '..', 'town-facts', `${slug}.md`), 'utf8');
  const kyIn = /\bKY\b|Kentucky|\bIN\b|Indiana/.test(facts.split('\n')[0]);
  const sentences = strings(c).flatMap(x => x.split(/(?<=[.!?])\s+/));
  const townRef = new RegExp(`\\b(${town ? esc(town) + '|' : ''}here|local|this (town|neighborhood|city|village|suburb|township|area))\\b`, 'i');

  // Floods: a sentence that ties flooding to this town must be conditional
  // ("if water gets into your basement in Hebron", "after a flood in Hebron")
  // unless the facts file records flooding there without marking it unverified.
  const floodFact = facts.split('\n').some(l => /flood/i.test(l) && !/unverified|not checked|unlikely|no (\w+ )?flood|found no|none found|not (a )?factor|did not find/i.test(l));
  const FLOOD_COND = /\b(if|when|after|once|whenever|should|any|whatever|unless)\b/i;
  // Only sentences that claim the town itself floods ("Lockland floods often",
  // "high water reaches Bethel"); "a flooded water heater in Bethel" is fine.
  // "again" is left out on purpose: "so it doesn't flood again" is the service.
  const FLOOD_CLAIM = /\b(floods|flooded|flooding|flood)\b.*\b(often|regular|frequent|prone|every|history|known for|low[- ]lying|high water|river|creek|tends? to)\b|\b(often|regular|frequent|prone|every|history|known for|low[- ]lying|high water|river|creek|tends? to)\b.*\b(floods|flooded|flooding|flood)\b|flood-prone|\b(floods|flooded) (here|regularly|often|every)/i;
  if (!floodFact) for (const s of sentences) if (/\bflood/i.test(s) && townRef.test(s) && FLOOD_CLAIM.test(s) && !FLOOD_COND.test(s)) errs.push(`flooding stated as fact about the town, but the facts file doesn't record it (write it conditionally, "if water gets in" or "after a flood in ${town ?? 'town'}"): "${s.slice(0, 70)}..."`);
  for (const w of WATERS) if (all.includes(w) && !facts.includes(w)) errs.push(`"${w}" named, but the facts file never names it`);
  const riverFloods = sentences.filter(s => /\b(river|creek)\b/i.test(s) && /\bflood/i.test(s)).length;
  if (riverFloods > 2) errs.push(`river or creek flooding comes up in ${riverFloods} sentences (twice per page at most)`);

  // Wells: unverified in every facts file, so only conditional and general.
  for (const s of sentences) if (/\b(private|flooded|a|your|the) wells?\b(?![-\w])|\bwell water\b|\bwells\b/i.test(s.replace(/\bas well\b|\bwells? up\b|\bwelling\b/gi, '')) && !/\bif\b/i.test(s)) errs.push(`well water must be conditional ("if your house is on a private well"): "${s.slice(0, 70)}..."`);

  const value = strings(c).filter(x => /property value|resale|buyers?\b/i.test(x)).length;
  if (value > 1) errs.push(`property value comes up in ${value} places (once per page)`);

  // Basements and crawl spaces: never claimed as typical of this town's houses
  // unless the facts file mentions them. On this service the reader's own
  // basement is the subject, so "your basement in Hebron" and the headings are
  // fine; generalizing about the town's basements ("basements in Hebron",
  // "most houses here have basements") is not.
  const COND = /\b(if|with a basement|has a basement|have a basement|any basement|with a crawl ?space|has a crawl ?space|have a crawl ?space|houses with|homes with|a house with|a home with)\b/i;
  if (!/basement/i.test(facts)) {
    const TOWN_BASEMENTS = new RegExp(`\\b(most|many|nearly all|almost all|plenty of|older|newer|the|these|typical|lots of)\\b[^.]{0,25}\\b(houses|homes|buildings)\\b[^.]{0,40}\\b(here|in ${town ? esc(town) : 'XX'})\\b[^.]{0,40}\\bbasements?\\b|\\b(here|in ${town ? esc(town) : 'XX'})\\b[^.]{0,30}\\b(have|has|built with|come with)\\s+(full |deep |old |older )?basements\\b`, 'i');
    const T = town ? esc(town) : 'XX';
    const PLURAL = new RegExp(`\\bbasements\\s+(here|in ${T}|around ${T}|across ${T})\\b|\\b(here|${T})[’']s basements\\b|\\b(in|across|around) ${T}[^.]{0,30}\\bbasements\\b|\\bbasements\\b[^.]{0,30}\\b(are|tend|sit|run|were) [^.]{0,30}\\b(here|in ${T})\\b`, 'i');
    // Conditional clauses ("if your house in Hebron has a basement") are removed before testing.
    for (const s of sentences) { const u = s.replace(/\b(if|whether|houses with|homes with)\b[^.,;]{0,60}?\bbasements?\b|\b(flooded|wet|leaking) basements\b/gi, 'X'); if (PLURAL.test(u) || TOWN_BASEMENTS.test(u)) errs.push(`basements stated as typical of the town, but the facts file never mentions them (talk about "your basement", or write it conditionally): "${s.slice(0, 70)}..."`); }
  }
  if (!/crawl ?space/i.test(facts)) for (const s of sentences) if (/crawl ?space/i.test(s) && townRef.test(s) && !COND.test(s)) errs.push(`crawl spaces stated as fact about the town, but the facts file never mentions them (write it conditionally): "${s.slice(0, 70)}..."`);
  if (/\bslabs?\b/i.test(all) && !/\bslab/i.test(facts)) errs.push('slab named, but the facts file never mentions slabs (say "under the floor")');
  // Plaster and hardwood: fine as general lines ("in older houses with plaster walls") or
  // conditionally, never stated as fact about this town's houses unless the facts file says so.
  for (const mat of ['plaster', 'hardwood', 'lath']) {
    if (new RegExp(`\\b${mat}`, 'i').test(facts)) continue;
    for (const s of sentences) if (new RegExp(`\\b${mat}`, 'i').test(s) && townRef.test(s) && !/\b(if|whether|any|where|with|houses that|homes that)\b/i.test(s)) errs.push(`"${mat}" stated as fact about the town, but the facts file never names it (write it as a general line or conditionally, "if the walls are ${mat}"): "${s.slice(0, 70)}..."`);
  }
  // Pipe materials: only conditional ("if the drains are still cast iron") unless the facts file names them.
  for (const mat of ['cast iron', 'galvanized', 'clay', 'copper', 'terra cotta', 'Orangeburg', 'PVC']) {
    if (new RegExp(`\\b${mat}\\b`, 'i').test(facts)) continue;
    for (const s of sentences) if (new RegExp(`\\b${mat}\\b`, 'i').test(s) && !/\b(if|whether|any)\b/i.test(s)) errs.push(`"${mat}" stated as fact, but the facts file never names it (write "older drain lines", or conditionally "if the drains are still ${mat}"): "${s.slice(0, 70)}..."`);
  }

  if (/\b(bungalow|ranch|split-level|cottage|victorian|shotgun|cape cod|craftsman)(e?s)?\b/i.test(all) && !/\b(bungalow|ranch|split-level|cottage|victorian|shotgun|cape cod|craftsman)/i.test(facts)) errs.push('house style named (bungalow, ranch, cottage...) that the facts file never mentions');
  // Numbers: at most 3 figures in the localParagraph (advice, not a data sheet),
  // counting digits, years and word shares; no digits anywhere else except the
  // master page's "three to five days" drying line, 911 and the ORC citation.
  const wordFigs = ((c.localParagraph ?? '').match(/\b(one|two|three|four|five|six|seven|eight|nine) in (ten|four|five|three)\b|\b(a|one|two) (third|quarter|half)s?\b|\bhalf\b/gi) || []).length;
  const digitFigs = ((c.localParagraph ?? '').match(/\d[\d,.]*/g) || []).length;
  if (wordFigs + digitFigs > 3) errs.push(`localParagraph has ${wordFigs + digitFigs} figures counting word shares ("nine in ten", "a third") and years; keep it to 3 at most`);
  for (const s of strings(c)) {
    if (s === c.localParagraph) continue;
    const d = allowFigs(s).replace(/\b911\b/g, '').replace(/\b5321\.04\b|\(A\)\((2|4)\)/g, '').match(/\d[\d,.]*/);
    if (d) errs.push(`figure "${d[0]}" outside the localParagraph (no dates, depths or counts elsewhere): "${s.slice(0, 50)}..."`);
  }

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
  if (orc && kyIn) errs.push(`ORC 5321.04 cited on a page outside Ohio`);
  const mine = townShingles[slug];
  // Unrounded comparison, so a 64.6% page can't pass as "65%".
  const raw = mine.length ? 100 * mine.filter(x => townCount.get(x) < 2 && !otherShingles.has(x)).length / mine.length : 0;
  if (raw < UNIQUE_MIN) errs.push(`copy uniqueness ${raw.toFixed(1)}% (want ${UNIQUE_MIN}%+, against mold, Structural Drying, Indoor Air Quality, Emergency Water Extraction, Water Damage Restoration, Basement Flood Plumbing, After-Flood Plumbing, Gas Service Disconnection, Gas Line Repair, Electricity Disconnection, Water Quality, Sump Pump, Plumbing Installation, Garbage Disposal, Faucet, Leak Detection and Repair, Emergency Plumbing, Plumbing Repair, Repiping, Pipe Repair, Sewer Repair, Sewer Backup Repair, Drain Cleaning and the four water heater services' pages)`);
  console.log(`${errs.length ? 'FAIL' : 'PASS'}  ${slug.padEnd(20)} unique ${raw.toFixed(1)}%${errs.length ? '\n      ' + errs.join('\n      ') : ''}`);
  if (errs.length) failed++;
}
console.log(`\n${Object.keys(towns).length} one-format towns checked, ${failed} failing`);
process.exit(failed ? 1 : 0);
