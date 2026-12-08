import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const elsmere: LocationServiceCopy = {
  localParagraph:
    'Electric heat is a little more common than gas in Elsmere. Census figures show 49.2% of homes heat with electricity and 45.7% with gas, and the electric share covers furnaces and baseboard as well as heat pumps. The housing is mixed: mostly detached houses, many from the 1940s to the 1970s, plus 344 mobile homes and some apartment buildings. Each of those puts the heat pump and its ducts in a different spot, so we start by finding yours and what failed in it, then quote the repair before we touch anything.',
  emergencyParagraph:
    'January lows near the Cincinnati airport average around 23F, per the National Weather Service, and a mobile home or 1970 ranch in Elsmere cools fast once the heat pump stops. That is roughest on a baby, a grandparent or someone sick, so most calls get a technician the same day, weekends included.',
  commonIntro:
    'Elsmere heat pump calls come from every kind of home in town, each with its own weak spots. These four come up most:',
  localFaqs: [
    {
      q: 'My address says Elsmere. Which office handles a heat pump permit?',
      a: 'Planning and Development Services of Kenton County handles building and HVAC permits for Elsmere, and Kentucky requires a permit to replace a heat pump. Some Dixie Highway homes with an Elsmere address are legally in Erlanger, but that city uses the same office. We file the permit.',
    },
    {
      q: 'I rent in Elsmere and the heat pump stopped. Who calls you?',
      a: 'Usually the owner of the unit, which means your landlord, and about a quarter of Elsmere homes are rented. Do the quick checks first: thermostat on heat, a clean filter, no tripped breakers. If the house is still cold after those, message the landlord in writing and keep it. We fix heat pumps, not leases, and landlords book us directly.',
    },
  ],
  overrides: {
    ctaLine: 'Heat pump repair for Elsmere houses and mobile homes',
    band1Heading: 'Common Heat Pump Problems in Elsmere Homes',
    commonSituations: [
      'A mobile home heat pump whose outdoor fan hums but won’t turn',
      'A dual fuel system on a 1950s house where the furnace never kicks in',
      'Emergency heat running all winter in an apartment because the outdoor unit quit',
      'An outdoor unit next to the driveway, crusted in ice after a sleet storm',
    ],
    proseSections: [
      {
        title: 'Signs Your Heat Pump Needs Repair, and When It Doesn’t',
        body: 'Plenty of winter heat pump calls in Elsmere end with the owner fixing it. Read the thermostat first, and if it says cool or off, switch it to heat. A gray, matted filter needs replacing. A heat pump has a breaker for the condenser and another for the air handler, so flip back whichever one has tripped, and brush sleet off the condenser, gently. White vapor during defrost, with the fan quiet for a few minutes, is the system working. If the heat comes back on, no visit is needed. Phone us if the emergency heat light stays lit or the house only gets cold air, which is a sign of a reversing valve problem.',
      },
      {
        title: 'Repair or Replace Your Heat Pump in Elsmere?',
        body: 'Look at the equipment, because Elsmere’s median house dates to 1970 and the condenser beside it might be two winters old. A bad start capacitor on a young unit gets fixed, full stop. A dead compressor, or leaking refrigerant on a unit well into its service life, gets two prices from us on paper, one for the repair and one for a new system, and you pick. Needing a refrigerant top-up every November means a leak somewhere, and another charge just postpones the bill. When the electric bill jumps in a mild month, the strips are likely covering for a weak heat pump.',
      },
    ],
    whyTitle: 'Why Elsmere Homeowners Call Us',
    whyParagraph:
      'Elsmere has all-electric houses, dual fuel houses, apartments and mobile homes, and we repair heat pumps in each of them. Every technician is licensed, background-checked and drug-tested, and we’ve been family owned since 1993.',
    sharedFaqs: [
      {
        q: 'How much does it cost to repair a heat pump in Elsmere?',
        a: 'That depends on the part that failed. A start capacitor or a loose wire is a short job, while a refrigerant leak takes time to find and seal. Either way we diagnose first, then quote a flat rate you approve before work, and there is no overtime charge for weekend visits.',
      },
      {
        q: 'Is it better to repair or replace my Elsmere heat pump?',
        a: 'Fix it if a single part quit and the rest of the unit is sound. Replace it if the compressor has died, or if an aging unit keeps losing refrigerant after each repair. The install date is printed on the condenser label; the age of an Elsmere house says nothing about it. You get both prices.',
      },
      {
        q: 'Why does my Elsmere heat pump blow cool air in winter?',
        a: 'Gas heat comes out of the vent hot, and close to half of homes in Elsmere use gas, so people compare. A heat pump delivers warm air instead, by design, so air that feels cooler than gas heat isn’t a fault on its own. Cold air from the vents while the condenser sits frozen solid or silent is a real fault.',
      },
    ],
  },
};
