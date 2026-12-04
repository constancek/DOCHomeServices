import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const eastWestwood: LocationServiceCopy = {
  localParagraph:
    'A boiler is the less common heat source in East Westwood. Census figures put the median home here at 1958, and roughly six in ten households heat with electricity, so ducted forced air and electric heat are what most people have. We service boilers in the older houses, about a quarter of homes, and in some apartment buildings. If your heat comes through ducts and vents, our furnace repair page is the one to read. If it comes through radiators, we find the fault and you approve the price before any work.',
  emergencyParagraph:
    'Cincinnati averages about 100 nights a year at or below freezing (NOAA normals). If a boiler quits on one of them, small children, older neighbors and anyone who is ill are hit first, and the radiator piping in a building left cold can be at risk. We get to most East Westwood no-heat calls the same day, weekends included.',
  commonIntro:
    'Boiler calls in East Westwood come from older houses and from apartment buildings heated by a central plant. What we find:',
  localFaqs: [
    {
      q: 'My East Westwood apartment is cold and the building has one boiler. Who do I call?',
      a: 'Report it in writing to your landlord or the building manager. East Westwood is a Cincinnati neighborhood, so landlord-controlled heat has to keep each unit at 70F or more after outdoor temperatures stay under 60F for a day. The owner books us; we fix boilers, not leases.',
    },
    {
      q: 'How do I know if my East Westwood home has a boiler or a furnace?',
      a: 'Look at what heats the rooms. Radiators or baseboard fed by pipes mean a boiler; vents in the floor or walls fed by ductwork mean a furnace or heat pump. Most East Westwood homes are the second kind, and we repair both. Tell us which you have when you call.',
    },
  ],
  overrides: {
    ctaLine: 'Boiler repair for East Westwood houses and apartment buildings',
    band1Heading: 'Common Boiler Problems in East Westwood Homes and Apartments',
    commonSituations: [
      'A central boiler in an apartment building that leaves the end units cold',
      'A pre-1940 house where the radiator by the front window never fully heats',
      'Hot water baseboard in a 1950s house that clicks and gurgles from trapped air',
      'A gauge that keeps sliding below its normal pressure a day after refilling',
    ],
    proseSections: [
      {
        title: 'Signs Your Boiler Needs Repair, and When It Doesn’t',
        body: 'Radiators cool along the top hold air, so open each bleed valve with a key until water replaces the hissing. On a hot water boiler, the gauge often dips after bleeding because water has moved into the space the air left, so refill it to the usual mark. Then confirm the thermostat is on heat and the boiler’s switch is up. If the apartment building has a boiler service contract, the manager calls that company first. If heat returns, you don’t need us. Persistent pressure loss, leaks, knocking, kettling or a lockout code mean a technician. When a carbon monoxide alarm sounds, everyone leaves before anyone calls.',
      },
      {
        title: 'Boiler Maintenance or Replacement in East Westwood?',
        body: 'We decide by the boiler, using the install year on its nameplate, rather than by when the building went up. A circulator that has stopped, a zone valve that sticks, a dead igniter or a waterlogged expansion tank gets fixed on a healthy boiler. Once the vessel or heat exchanger leaks, or the boiler needs a visit every winter, we write a replacement quote to sit beside the repair. For landlords running one boiler for many units, a pre-season service of 60 to 90 minutes is worth the time: we test safety controls, set pressure, check the expansion tank, inspect burner and flue, find leaks and bleed radiators.',
      },
    ],
    whyTitle: 'Why East Westwood Residents and Landlords Call Us',
    whyParagraph:
      'Three in four East Westwood homes are rented, so we often work with owners and managers. Our licensed, insured technicians pass background checks and drug tests, and quote a flat rate before doing anything.',
    sharedFaqs: [
      {
        q: 'What does boiler repair cost in East Westwood?',
        a: 'It depends on the failure. Bleeding a system or replacing a thermocouple is light work, while a leaking heat exchanger in an apartment building boiler is heavy, and the price follows that difference. After diagnosing, we quote a flat-rate price and start only when the owner approves it, and the figure holds on a weekend too, because weekend calls cost nothing extra in overtime.',
      },
      {
        q: 'Repair or replace an East Westwood boiler?',
        a: 'Keep it if the boiler body is sound, because a dead pump, a sticking valve or a bad control gets replaced on its own, not the whole unit. If water leaks from the vessel or heat exchanger, or repairs pile up every winter, we put a new-boiler quote next to the repair so you can weigh the two, and financing is available.',
      },
      {
        q: 'Why are some radiators cold in my East Westwood home?',
        a: 'Air in the radiator is the most common cause; bleed it and it usually warms up. If several are cool, check that a hot water system’s pressure isn’t low and top it up. A radiator that stays cold after that has a stuck valve or a circulation problem we can trace.',
      },
    ],
  },
};
