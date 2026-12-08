import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const bethel: LocationServiceCopy = {
  localParagraph:
    'Bethel has more boiler work than its size suggests. Census figures put 26.6% of village homes at 1939 or earlier, and over a third of units sit in buildings of three or more, where one boiler can heat several apartments. Gas and electric heat split the village almost evenly, so the boilers we see are mostly gas-fired. Typical faults are pressure loss, air in upstairs radiators, and pumps or zone valves that have worn out. We find the cause and give you a price to approve first.',
  emergencyParagraph:
    'In Bethel, a boiler that goes out lets the cold in fast, because the area sees about 100 nights a year at or below freezing (NOAA, CVG station). Babies, older people and anyone getting over an illness feel the chill before anyone else, and a long freeze can put the radiator pipes at risk. Most no-heat calls get a technician the same day, Saturdays and Sundays included.',
  commonIntro:
    'In Bethel, boiler calls are split between older houses and the village’s small apartment buildings. These come up most:',
  localFaqs: [
    {
      q: 'I rent in Bethel and the heat is out. Can I call you directly?',
      a: 'You can call, but in most rentals the landlord books and pays for the repair. Ohio law (ORC 5321.04) has landlords keep the heat they supply working and reasonable. Report the outage in writing and keep a copy. We fix boilers, not leases, and we’re happy to work with your landlord.',
    },
    {
      q: 'Does a Bethel apartment building boiler need a state inspection?',
      a: 'It depends on the size of the building. Under Ohio law (ORC 4104.04), boilers in private homes and in buildings with fewer than six units are exempt, provided steam runs at 15 psi or under and hot water at 160 psi or under. In Bethel, owners of larger apartment buildings keep their state inspections current.',
    },
  ],
  overrides: {
    ctaLine: 'Boiler repair for Bethel homes and apartment buildings',
    band1Heading: 'Common Boiler Problems in Bethel Homes and Apartments',
    commonSituations: [
      'A shared boiler in a small apartment building that leaves the top-floor units cold',
      'Upstairs radiators in an older village house that need bleeding every few weeks',
      'A zone valve stuck shut so one apartment or floor gets no heat',
      'A pressure gauge that slides down as the relief valve weeps',
    ],
    proseSections: [
      {
        title: 'Signs Your Boiler Needs Repair, and When It Doesn’t',
        body: 'Begin at any radiator whose top half stays cold, opening it with a radiator key and holding a cup under the drips. On hot water heat, check the boiler gauge after bleeding, and if it sits under its usual mark, add water. The thermostat should be set to heat and the boiler power switch turned on. If heat comes back after that, you won’t need the visit. Tenants on a building boiler should leave it alone and tell management. Call us when the gauge slips day after day, valves weep, the pipes knock, a lockout code shows or the flame has gone yellow. If you smell gas, leave the building without touching any switch and call the gas company from the sidewalk.',
      },
      {
        title: 'Boiler Maintenance or Replacement in Bethel?',
        body: 'How old a boiler in Bethel is shows on its date plate, not in the age of the house. Plenty of winter breakdowns end with a new circulator, zone valve, igniter or expansion tank, and a sound boiler keeps running. Water seeping from the vessel, a split cast-iron section, a leaking heat exchanger or boiler work year after year gets a new-boiler quote alongside the repair price. A small apartment building on one boiler should have it serviced every fall, because when it fails, every unit goes cold, and in roughly an hour to an hour and a half we test pressure, the expansion tank, safety controls, burner and vent, find leaks and bleed radiators.',
      },
    ],
    whyTitle: 'Why Bethel Residents and Landlords Call Us',
    whyParagraph:
      'About half of Bethel rents, so our calls come from tenants and landlords as often as owners. Each one gets a licensed, insured, drug-tested technician, a flat rate quoted up front and no overtime charge on evenings or weekends.',
    sharedFaqs: [
      {
        q: 'What does boiler repair run in Bethel?',
        a: 'It comes down to what the diagnosis finds. Bleeding air or swapping a failed igniter takes little time, but replacing a leaking section on an old cast-iron boiler is a much longer job. When the cause is known, we give you a flat-rate quote, and no part is replaced until you sign off.',
      },
      {
        q: 'Should a Bethel landlord repair or replace an old boiler?',
        a: 'Repair while the vessel is sound and the fault is one part, like a pump, valve or control. Replace when the vessel or heat exchanger leaks or the building needs boiler repairs every winter. We price both side by side, and financing is available for the replacement.',
      },
      {
        q: 'Why are some radiators cold in my Bethel apartment?',
        a: 'Air at the top of the radiator is the usual reason, and bleeding it often fixes the problem. In a building on one boiler, low pressure or a weak pump leaves the units farthest from the boiler cold first. If bleeding doesn’t help, tell management so they can have the system checked.',
      },
    ],
  },
};
