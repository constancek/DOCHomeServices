import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const westEnd: LocationServiceCopy = {
  localParagraph:
    'Most West End heat pump calls come from rental property, since 87.1% of homes here are rented, according to Census figures. Heat is close to an even split: 44.3% of homes use electricity, which includes electric furnaces and baseboard, and 47.9% use gas. The housing ranges from Italianate rowhouses in Betts-Longworth to apartment buildings and newer townhouses, so a heat pump here may be fitted into a 19th-century shell or a recent build. We find the fault and quote it to whoever pays before work starts.',
  emergencyParagraph:
    'NOAA’s CVG normals show about 100 nights a year at or below freezing. When a heat pump quits on one of those nights in a rowhouse or apartment in the West End, babies, older residents and anyone who is sick feel it hardest. We repair heat pumps and the air handlers inside, usually the same day, weekends included.',
  commonIntro:
    'West End heat pump work splits between old rowhouses, apartment buildings and townhouses built in recent decades. These four problems come up most:',
  localFaqs: [
    {
      q: 'I rent in the West End and my heat pump stopped. What can I expect from my landlord?',
      a: 'Where the landlord controls the heat, Cincinnati sets a minimum of 70F indoors once it’s been below 60F outside for 24 hours. Report the outage in writing and keep a copy. We fix heat pumps, not leases, so the owner books us.',
    },
    {
      q: 'Can you replace a heat pump on a Betts-Longworth rowhouse?',
      a: 'Yes, with two steps first. Betts-Longworth is a local historic district, where exterior changes need a Certificate of Appropriateness from the Historic Conservation Board, so we check with the city before moving or adding outdoor equipment. Any replacement also needs a mechanical permit from Buildings & Inspections, which we file.',
    },
    {
      q: 'My West End townhouse heat pump runs all the time but the upstairs stays cold. Is it broken?',
      a: 'Not necessarily. Long run times on cold days are normal for a heat pump. If upstairs rooms never reach the setting, look for a clogged filter or closed vents first. If those are fine and the auxiliary heat light is on, the unit may be low on refrigerant or iced up, and that needs a technician.',
    },
  ],
  overrides: {
    ctaLine: 'West End heat pump repair for rowhouses, apartments and townhouses',
    band1Heading: 'Common Heat Pump Problems in West End Homes and Apartments',
    commonSituations: [
      'A heat pump squeezed behind an Italianate rowhouse that ices up and stays iced',
      'An apartment air handler running on emergency heat for days at a time',
      'A townhouse heat pump stuck cooling after a reversing valve failure',
      'A gas furnace and heat pump in an older house that won’t hand off to each other',
    ],
    proseSections: [
      {
        title: 'Signs Your Heat Pump Needs Repair, and When It Doesn’t',
        body: 'Before anyone books a visit, check the thermostat, because it has to be on heat; cool or off leaves the heat pump idle. Change the filter if it’s gray with dust. The outdoor unit and the indoor air handler each sit on a breaker, and both should be on, and any snow or trash should be pulled away from the outdoor unit. Steam, a little frost and the fan stopping for a few minutes are the unit defrosting, not a fault. When heat comes back, you don’t need us. When the coil stays frozen or the emergency heat light stays on, tenants should report it and owners can call, and we price repairs first.',
      },
      {
        title: 'Repair or Replace Your Heat Pump in the West End?',
        body: 'Base the call on the equipment, since an 1800s West End rowhouse can hold a heat pump installed a few winters ago. On a younger unit, a scorched contactor or a failed defrost board is fixed and the system goes back to work. When an older unit’s compressor dies or its refrigerant has to be topped up every season, owners should look at a replacement figure next to the repair figure, and financing can cover the larger job if they go that way. The power bill can flag trouble too: in an all-electric apartment, a Duke Energy Ohio bill that leaps in mild weather usually points to the heat strips doing the heating.',
      },
    ],
    whyTitle: 'Why West End Landlords and Residents Call Us',
    whyParagraph:
      'We repair heat pumps for West End rowhouse owners, apartment managers and townhouse residents, and we explain each fault plainly. Technicians are licensed, insured and drug-tested, and the price is approved before any work.',
    sharedFaqs: [
      {
        q: 'How much does heat pump repair cost in the West End?',
        a: 'We set the price after testing the system. A failed contactor is a short repair, while a leak in refrigerant lines run through an old rowhouse takes longer to find. Whoever pays approves one flat-rate price before we start, and weekend calls have no overtime fees.',
      },
      {
        q: 'Should a West End owner repair or replace a heat pump?',
        a: 'Go by the unit. A single failed part on a heat pump in decent shape is a repair. A compressor failure or a leak that keeps returning on an older system is when to look at replacement as well. We give both prices, and the owner makes the call.',
      },
      {
        q: 'Why does my West End heat pump blow cool air in winter?',
        a: 'Heat pump air arrives warm rather than hot, and people raised on radiators or gas often take that for a breakdown. It isn’t one. Real cold at the vents, with the outdoor cabinet frozen or idle, is a fault. Tenants should tell the landlord; owners can call us directly.',
      },
    ],
  },
};
