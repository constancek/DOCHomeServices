import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const madisonville: LocationServiceCopy = {
  localParagraph:
    'Madisonville has two housing stocks, and boilers live in the older one. Census figures put 45.9% of homes here at 1939 or earlier, concentrated around Whetsel and Bramble Avenues, where houses were built to heat with radiators. Many of the newer apartments near Madison and Red Bank Roads heat with electricity instead. On the radiator side we see worn pumps, sticking zone valves and pressure that bleeds away. We pin down the fault and give you a flat price to approve first.',
  emergencyParagraph:
    'January lows near 23F at CVG (NOAA normals) are cold enough that a house in Madisonville without heat becomes a problem by morning for a baby, an older parent or someone who’s sick. If the outage stretches into a cold snap, the radiator lines can be at risk as well. We get to most no-heat calls the same day, including weekends.',
  commonIntro:
    'Madisonville boiler calls come mostly from the pre-1940 single houses, which are largely owner-occupied. What we see most:',
  localFaqs: [
    {
      q: 'The boiler in my Madisonville rental keeps going out. What are my rights?',
      a: 'As a Cincinnati neighborhood, Madisonville falls under the city rule: where the landlord controls the heat, units must hold 70F once it’s been under 60F outdoors for 24 hours. Write to the landlord and keep a copy. We fix boilers, not leases; the owner usually books the repair.',
    },
    {
      q: 'Does my Madisonville boiler need a state boiler inspection?',
      a: 'A boiler in a private house, or a building with fewer than six units, is exempt under Ohio law (ORC 4104.04), provided steam runs at 15 psi or less and hot water at 160 psi or less. The big apartment buildings near Madison Road are a different matter for their owners.',
    },
  ],
  overrides: {
    ctaLine: 'Boiler repair for Madisonville radiator homes',
    band1Heading: 'Common Boiler Problems in Madisonville Homes',
    commonSituations: [
      'A 1930s house where the radiators heat unevenly from room to room',
      'Pressure on a hot water boiler that drops a little more each day',
      'A zone valve stuck shut, leaving the upstairs bedrooms cold',
      'A boiler that kettles and rumbles as it heats, a sign of scale inside',
    ],
    proseSections: [
      {
        title: 'Signs Your Boiler Needs Repair, and When It Doesn’t',
        body: 'Start by turning the thermostat up, making sure it’s set to heat, and checking that nobody knocked the boiler’s power switch off. A radiator with a chilly top is air-locked, so hold a rag under the bleed valve, open it with a key, and close it when water runs. On a hot water boiler, read the dial after bleeding and add water if it fell. If the house warms, save your money. We come out for a dial that won’t hold, water pooling by the boiler, a yellow flame, hammering pipes or a lockout code. If you smell gas, get out first, flip no switches, and ring Duke Energy or 911 from outside.',
      },
      {
        title: 'Boiler Maintenance or Replacement in Madisonville?',
        body: 'Read the install year off the boiler’s label, because it tells you more than the age of the house. Plenty of 1930s houses here have a boiler much newer than the plaster around it, and on those, worn pumps, igniters, zone valves and expansion tanks get fixed and the boiler keeps going. We put a new-boiler price next to the repair price when water is coming from the heat exchanger, the vessel or a cast-iron section, or when it breaks down every winter. Keeping a boiler out of that second group is the job of yearly service in early fall, which takes roughly 60 to 90 minutes: we test pressure, the expansion tank and safety controls, look for leaks, check burner and venting, and bleed each radiator.',
      },
    ],
    whyTitle: 'Why Madisonville Homeowners Call Us',
    whyParagraph:
      'Madisonville’s radiator houses sit on the older, owner-occupied side of the neighborhood, and the techs who work on them are licensed and insured and pass background checks and drug tests. You approve a flat price before any work begins.',
    sharedFaqs: [
      {
        q: 'What will a boiler repair cost me in Madisonville?',
        a: 'The repair decides it. Resetting a lockout or bleeding a few radiators is quick; replacing a circulator pump or a zone valve takes longer and costs more. You hear the flat-rate price before anything is done, and no work begins until you agree.',
      },
      {
        q: 'Should my Madisonville boiler be repaired or replaced?',
        a: 'Look at what broke. Moving parts like pumps, valves and igniters wear out and get replaced, and the boiler carries on. A leak in the heat exchanger or vessel is different, as is a boiler that fails every season; then we quote both options, with financing.',
      },
      {
        q: 'Why is my Madisonville radiator cold when the boiler is running?',
        a: 'Most often there’s air trapped at the top of it. Bleed it, then check that the boiler pressure is in range. A radiator that stays cold after that probably has a stuck valve, or the zone valve for that part of the house isn’t opening.',
      },
    ],
  },
};
