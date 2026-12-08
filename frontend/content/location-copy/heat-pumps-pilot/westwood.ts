import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const westwood: LocationServiceCopy = {
  localParagraph:
    'Most homes in Westwood are rented, so a lot of our heat pump work here is for landlords and building owners. Census figures show 48.4% of homes heat with electricity and 48.0% with gas, which puts all-electric apartments a block from houses running a heat pump with a gas furnace behind it. Most of the housing went up between 1940 and 1979, so many heat pumps were added later to existing ductwork. We find the problem and give the owner a price before starting.',
  emergencyParagraph:
    'January lows near 23 degrees are normal at CVG, by NOAA’s count, and in a Westwood apartment or house, losing heat on such a night is hardest on babies, older relatives and anyone who is ill. Heat pumps, electric air handlers and dual fuel systems are all work we do, with most calls reached the same day, Saturdays and Sundays too.',
  commonIntro:
    'Westwood heat pump calls run from all-electric apartment buildings to mid-century houses with dual fuel systems. These come up most:',
  localFaqs: [
    {
      q: 'My Westwood apartment heat pump isn’t keeping up. Does my landlord have to fix it?',
      a: 'When the thermostat isn’t yours to control, Cincinnati code says the rental must reach 70F or higher after a full 24 hours under 60F outdoors, with the Cincinnati Health Department enforcing it. Report it in writing. Your landlord or manager can book us, since we fix heat pumps, not leases.',
    },
    {
      q: 'Do I need a permit to replace a heat pump in Westwood?',
      a: 'Yes. Because Westwood is part of the City of Cincinnati, its Department of Buildings & Inspections wants a mechanical permit whenever heating or cooling equipment gets replaced, and we have it in hand before the old unit is disconnected. Repairs are a separate matter: when your existing heat pump only needs fixing, we quote it and do the work on the same visit.',
    },
  ],
  overrides: {
    ctaLine: 'Westwood heat pump repair for landlords and homeowners',
    band1Heading: 'Common Heat Pump Problems in Westwood Homes and Apartments',
    commonSituations: [
      'One apartment on emergency heat while the rest of the building is fine',
      'A dual fuel system in a 1950s house that won’t switch back from the furnace',
      'An outdoor unit behind an apartment building iced over and not defrosting',
      'A heat pump added to a mid-century house that leaves the upstairs cold',
    ],
    proseSections: [
      {
        title: 'Signs Your Heat Pump Needs Repair, and When It Doesn’t',
        body: 'Tenants and owners in Westwood can rule out the easy causes. The thermostat belongs on heat, and a grimy filter comes out so a clean one can go in. At the panel, the condenser and the air handler each have a breaker; reset a tripped one only once. Rake leaves and snow off the condenser, and don’t mistake defrost for a fault, because a unit that steams, frosts lightly and stops its fan for a bit is defrosting. Warmth back means skip us, though renters should still tell the landlord. A coil frozen for hours, an emergency heat light that never goes off, or a still condenser fan needs a technician. If you smell gas near a backup furnace, get out, then call.',
      },
      {
        title: 'Repair or Replace Your Heat Pump in Westwood?',
        body: 'Go by the equipment, not the year the house went up. Plenty of 1950s Westwood houses run a heat pump installed recently, and when that unit loses its fan motor or defrost board, fixing it makes sense. On an aging system with a coil leak or a compressor that won’t run, you get two quotes from us, repair and new, with the permit built into the second. On Duke Energy Ohio bills, an all-electric apartment whose costs jump in an ordinary month usually has backup strips doing the heating. In a dual fuel house, watch for the furnace running constantly while the outdoor unit sits idle.',
      },
    ],
    whyTitle: 'Why Westwood Landlords and Residents Call Us',
    whyParagraph:
      'Westwood has more rentals than owner-occupied homes, and we work for owners, managers and residents here. Technicians pass background checks and drug tests, prices are flat-rate and approved first, and financing is available.',
    sharedFaqs: [
      {
        q: 'What does heat pump repair cost in Westwood?',
        a: 'We tell you after diagnosis, because the work varies so much from one system to the next. Swapping a burned contactor on an apartment building’s condenser goes fast, while chasing a leak along refrigerant lines that climb a mid-century house takes more time. Either way, owners approve one flat-rate price before work starts, with no overtime fees for weekend calls.',
      },
      {
        q: 'Is an older Westwood heat pump worth repairing?',
        a: 'Usually, if just one part failed and the compressor is healthy. The building may date from the 1950s while the heat pump is far younger, so read the label on the outdoor unit. A failed compressor or recurring leaks lean toward replacement, and we price both for the owner.',
      },
      {
        q: 'Why is my Westwood heat pump blowing cool air?',
        a: 'Compared with a gas furnace, heat pump air comes out mild, and in a Westwood home that alone means nothing is broken. Cold vents plus an outside unit that is frozen or quiet do mean trouble, and so does a furnace that never takes over on a dual fuel system. Renters who see either should report it and leave the panels shut.',
      },
    ],
  },
};
