import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const overTheRhine: LocationServiceCopy = {
  localParagraph:
    'Most cooling calls in Over-the-Rhine come from apartments, not houses. Census figures date 70.1% of homes here to 1939 or earlier, so the refrigerant lines and ducts were threaded through brick walls long after the buildings went up, and leaks can hide inside them. Most homes sit in buildings with two or more units, and 70.0% of households rent, so the person with the warm bedroom is rarely the one who signs off. We trace the fault and price it before starting.',
  emergencyParagraph:
    'When a system quits in an Over-the-Rhine walk-up, the top-floor flat heats first, and older tenants up there feel it soonest. Those hot stretches come often, with the National Weather Service averaging 21 days a year at 90 degrees or more at the Cincinnati airport. We repair split systems and heat pumps in these buildings, and reach most no-cool calls the same day, weekends included.',
  commonIntro:
    'Cooling in Over-the-Rhine was added to 19th-century brick buildings one floor at a time, and nearly half the homes heat with electricity. The repairs that come up most:',
  localFaqs: [
    {
      q: 'Does the historic district limit AC repairs in Over-the-Rhine?',
      a: 'Not for a repair. Fixing the unit you already have changes nothing on the outside of the building, so the work goes ahead as usual. If a replacement means a new outdoor location, such as a different spot on the roof, we talk to the city’s Urban Conservator before anything moves.',
    },
    {
      q: 'Why is my Over-the-Rhine flat warmer than the one below it?',
      a: 'Heat rises through a stacked building, and the top floor also sits under a sun-baked roof. If your system runs nonstop and the air from the vents is cool but weak, look at the filter or a blocked return grille. If the air barely feels cool at all, the coil or refrigerant charge needs a technician.',
    },
  ],
  overrides: {
    ctaLine: 'AC repair for Over-the-Rhine flats and walk-ups',
    band1Heading: 'Common AC Problems in Over-the-Rhine Homes',
    commonSituations: [
      'A heat pump in an upstairs flat stuck on its heating setting in July',
      'Copper refrigerant lines rubbing through an old masonry wall until they leak',
      'A closet air handler’s condensate line dripping into the ceiling of the flat below',
      'One apartment cooling fine while the unit on the floor above runs warm',
    ],
    proseSections: [
      {
        title: 'Signs Your AC Needs Repair, and When It Doesn’t',
        body: 'If you rent, start with the two checks that cost nothing: a fresh filter, and a thermostat set to cool with working batteries. When cold air comes back after that, you don’t need a technician and you don’t need to bother the landlord. Report it to the owner or building manager when the outdoor unit hums with its fan standing still, or when water drips from the ceiling under an air handler. Our technician inspects the indoor and outdoor halves, explains the cause to whoever is paying, and gives a flat price before any work. Once it’s fixed, we measure the air coming out of the vents.',
      },
      {
        title: 'Repair or Replace Your AC in Over-the-Rhine?',
        body: 'Date the equipment, not the building. A 19th-century building can house a condenser that’s two years old, and a failed capacitor or fan motor on that one is a repair. A unit past about 12 years with a dead compressor is usually a replacement, which needs a mechanical permit from the city’s Department of Buildings & Inspections, and inside the Over-the-Rhine Historic District we check with the Urban Conservator before an outdoor unit changes position. Smaller faults cost you as well: a dirty outdoor coil or a slow refrigerant leak keeps the compressor running longer, and the electric meter shows it before the rooms feel warm.',
      },
    ],
    whyTitle: 'Why Over-the-Rhine Renters and Landlords Call Us',
    whyParagraph:
      'We explain each Over-the-Rhine repair to the tenant who reported it and the owner who pays, in the same plain terms. Our technicians are licensed and drug tested, and nobody picks up a tool until the price is approved.',
    sharedFaqs: [
      {
        q: 'What does AC repair cost in an Over-the-Rhine apartment?',
        a: 'We can’t give a fair number until we find the fault. A failed capacitor on a rooftop or courtyard condenser is short work, while a refrigerant leak inside a plaster wall takes longer to find. The technician quotes one flat price after testing, and the owner approves it before work begins.',
      },
      {
        q: 'Should an Over-the-Rhine landlord repair or replace an old AC?',
        a: 'Go by the age of the equipment, not the building. Repair a younger system when one part has failed. Replace an older one that loses its compressor, but first check that the ducts and line routes through those old walls can carry a bigger unit.',
      },
      {
        q: 'Why is the AC in my Over-the-Rhine flat blowing warm air?',
        a: 'Rule out the breaker and the filter first. Many flats here run a heat pump, and one stuck in heating mode pushes warm air through the vents in midsummer, so check the thermostat setting too. After that, the outdoor unit’s capacitor or the refrigerant charge is usually to blame, and that needs a technician.',
      },
    ],
  },
};
