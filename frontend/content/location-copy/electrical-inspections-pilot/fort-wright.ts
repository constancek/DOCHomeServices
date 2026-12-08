import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const fortWright: LocationServiceCopy = {
  localParagraph:
    'Fort Wright is largely a mid-century town, and the panel is usually the story. Census figures place 55.2% of its homes between 1940 and 1979, with a median build of 1974. Houses from that stretch tend to have few circuits per room and panels sized before central air, electric heat or a car charger. Wiring is generally grounded and in decent shape, though, and only 4.4% of homes predate 1940. We inspect the full system and price any fix before work begins.',
  commonIntro:
    'Most Fort Wright homes are 1950s to 1970s houses, with some apartments and condos. What we find most often:',
  localFaqs: [
    {
      q: 'Can a 1960s Fort Wright panel take an EV charger?',
      a: 'Sometimes. About a third of homes here heat with electricity, and in those the panel may already be near its limit. We run a load calculation and look at the panel’s condition, then tell you if the charger fits, needs a bigger panel or can share capacity safely.',
    },
    {
      q: 'I rent in Fort Wright and an outlet feels hot. What should I do?',
      a: 'Stop using it, switch off its breaker and tell your landlord or property manager in writing. They arrange the inspection and repairs; a tenant can’t book work on a building they don’t own. If you smell burning or see smoke, leave and call 911. We inspect wiring, not leases.',
    },
  ],
  overrides: {
    ctaLine: 'Electrical inspections for Fort Wright homes and condos',
    band1Heading: 'Common Electrical Problems We Find in Fort Wright Homes',
    commonSituations: [
      'A 1960s panel with every space used and a charger or hot tub still wanted',
      'One circuit feeding a whole bedroom wing, tripping when two heaters run',
      'No GFCI protection in a 1970s kitchen, bath or garage',
      'A basement or porch added later and wired off the nearest existing circuit',
    ],
    proseSections: [
      {
        title: 'Signs You Need an Electrical Inspection, and When You Don’t',
        body: 'Start with the GFCI outlets in the kitchen, bathrooms, garage and outside, because one trip can shut down outlets in several rooms, and a reset fixes it. Some other things look alarming but aren’t: a breaker that trips one time and stays on afterward is nothing to worry about, and a dead bulb is just a bulb. Book an inspection when breakers trip often, lights flicker across several circuits, outlets run warm, or cords have become permanent wiring. A check is also worth having first when you’re buying or selling a 1960s or 1970s house in Fort Wright, or adding a heat pump or charger.',
      },
      {
        title: 'Inspection, Repair or Rewire in Fort Wright?',
        body: 'Rewiring rarely comes up in Fort Wright, because the inspection usually points to the panel or a few circuits. Loose connections, a tired breaker and missing GFCIs are repairs, while a panel too small for what the house now runs, or one in poor condition, gets replaced. In the rare older house with cloth or knob-and-tube wiring, we price a rewire next to spot repairs. Ours is a safety inspection with a written report, and it is separate from the official inspection that permitted work gets afterward, which we arrange after pulling the permit. The decision on repairs stays with you.',
      },
    ],
    whyTitle: 'Why Fort Wright Homeowners Call Us',
    whyParagraph:
      'Seven in ten Fort Wright homes are owner-occupied, many of them houses from the 1960s and 1970s. We send licensed, insured electricians, all background-checked and drug-tested, and agree the price before work.',
    sharedFaqs: [
      {
        q: 'What does an electrical inspection in Fort Wright usually come to?',
        a: 'We set a flat rate before starting, based on the house’s size and your reason for the check. A condo before a sale is quicker than a split-level getting a charger and a finished basement. If you want repairs, they are quoted separately.',
      },
      {
        q: 'What parts of the house do you inspect?',
        a: 'We inspect the main panel and its breakers, grounding and bonding, every outlet and switch we can reach, GFCI and AFCI protection, wiring visible in the basement, garage and attic, and the circuits powering your smoke alarms. You get a written report at the end covering what we found.',
      },
      {
        q: 'Am I stuck with you for the repair work?',
        a: 'No. The report is yours, and you can take it to any licensed electrician for quotes. If you choose us for the work, each repair gets a flat price you approve before it begins, with no overtime fees, and a larger job like a panel upgrade can be financed.',
      },
    ],
  },
};
