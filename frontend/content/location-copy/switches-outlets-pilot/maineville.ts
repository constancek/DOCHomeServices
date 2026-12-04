import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const maineville: LocationServiceCopy = {
  localParagraph:
    'Maineville is a young village. By Census count, the median house went up in 2004 and more than half arrived after 2000, so missing grounds are rare here. What owners want is more from the outlets they have, like USB charging in the kitchen, a patio outlet for string lights, a freezer circuit in the garage, or GFCI cover for a basement finished later. An electrician checks the device, its circuit and your breaker box before anything else. If a reset fixes it we say so, and price before work.',
  emergencyParagraph:
    'A new house can still have an outlet that sparks, smokes or smells of burning, a switch hot to touch, or a breaker that won’t hold after one reset, and those get a same-day visit on most calls, weekends included. While you wait, kill the circuit at the panel, but only with dry hands. If there is smoke or fire, get out and call 911.',
  commonIntro: 'Most outlet and switch calls in Maineville are about upgrades rather than old wiring, and these four lead:',
  localFaqs: [
    {
      q: 'Can you add an outdoor outlet to a newer house in Maineville?',
      a: 'Yes. We find a circuit that can carry it, or run a new one from the breaker box, and fit a weather-resistant GFCI outlet with a cover that stays shut while something is plugged in. Code requires GFCI protection outdoors. Where a permit is required, the Warren County Building Department handles it, and we pull it.',
    },
    {
      q: 'Why does the breaker trip when we use the garage freezer in Maineville?',
      a: 'Either the garage circuit is shared with too much else, or a GFCI on it is tripping because something is leaking current, often moisture or an aging appliance cord. We test which it is. Sometimes the fix is a dedicated circuit for the freezer; sometimes it’s replacing a worn device.',
    },
  ],
  overrides: {
    ctaLine: 'Outlet upgrades and switch repairs for newer houses in Maineville',
    band1Heading: 'Common Outlet and Switch Problems We Fix in Maineville',
    commonSituations: [
      'A kitchen island or desk that needs USB outlets instead of a tangle of chargers',
      'A patio or front porch with no outdoor outlet for lights',
      'A garage GFCI that gives up whenever the chest freezer and a saw share it',
      'A smart switch that won’t work because the box has no neutral wire',
    ],
    proseSections: [
      {
        title: 'GFCI and USB Outlet Upgrades in Maineville',
        body: 'Every GFCI does a running sum. Electricity heading out to the appliance should equal electricity coming home, and if the totals part ways, the device reads that as current leaking, maybe through a person, and drops the power fast. Rain and splashes don’t trip it on their own; they just make that leak far more likely. Code wants GFCI protection in garages, basements, kitchens, bathrooms and outside. Houses this new usually have them in kitchens and baths already, so the gap tends to be a basement finished later or an outdoor outlet someone added. While we are swapping outlets, USB outlets are an easy upgrade on a counter or desk.',
      },
      {
        title: 'Checks to Try Before Calling About an Outlet in Maineville',
        body: 'Newer houses often feed a run of outlets through one GFCI, so a silent bathroom or patio outlet in Maineville may simply need its parent reset. That GFCI could be in the garage, the basement or another bath. Press it, then scan the breaker box and reset anything tripped, once. A switch by the door might also control the outlet, so try that too. If power comes back, cancel the call. Smart switches and USB outlets are upgrades, never repairs, and can wait for a planned visit. If an outlet or switch feels warm, hums, shows scorching or sparks, or a breaker keeps tripping straight after a reset, an electrician should take over.',
      },
      {
        title: 'When an Outlet Job Points to Panel or Wiring Work in Maineville',
        body: 'A breaker box filled during the original build may have no spare spaces, even in a house from this century. We check the box and the wiring before adding outlets in Maineville. Where room runs out, Electrical Panel Replacement goes on the quote as a separate item beside the outlets, and you decide whether to go ahead. The work meets code, and the Warren County Building Department inspects it where a permit applies.',
      },
    ],
    whyTitle: 'Why Homeowners in Maineville Choose Us for Switches and Outlets',
    whyParagraph:
      'You get a licensed electrician who tests first and tells you if a reset or one new outlet is enough. Whatever goes in is grounded and meets code, and the price is fixed before work starts.',
    sharedFaqs: [
      {
        q: 'How is outlet and switch work priced in Maineville?',
        a: 'One flat price follows our testing, and work waits for your approval. More devices, GFCI or USB choices, and a new circuit or panel space all push it up or down. Financing is available, and a Sunday visit costs the same as a Tuesday one.',
      },
      {
        q: 'Why does a GFCI keep tripping on my patio in Maineville?',
        a: 'Somewhere on that circuit, electricity is slipping away instead of returning, and the GFCI shuts off each time it notices, since the escape route could be a person. Rain doesn’t trip it directly. Outdoors, water inside a cover, a cracked outlet or a worn extension cord is usually where the leak starts, and our testing finds which.',
      },
      {
        q: 'Can I install USB outlets or a new switch myself in Maineville?',
        a: 'It looks like a simple swap, but the device has to suit the circuit, be grounded and meet code, and many smart switches need a neutral wire that some boxes don’t have. A licensed electrician checks the box and circuit, so a new device doesn’t hide a problem behind the plate.',
      },
    ],
  },
};
