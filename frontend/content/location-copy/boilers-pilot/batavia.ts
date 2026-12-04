import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const batavia: LocationServiceCopy = {
  localParagraph:
    'Batavia is an old village, and its housing shows it: Census figures put 33.7% of homes at 1939 or earlier and half of them before 1955. Those older homes are the ones most likely to have radiators, and since most households in Batavia heat with gas, a gas-fired boiler is the usual setup we find. Calls tend to be cold rooms, falling pressure, noisy pipes or a boiler that won’t fire. We work out which and quote the repair before starting.',
  emergencyParagraph:
    'Around 100 nights a year in Batavia drop to freezing or lower, going by NOAA normals for CVG. Lose the boiler then and infants, elderly parents and anyone ill feel it first. In a long cold stretch, radiator piping in an unheated room can freeze. We reach most no-heat calls the day you phone, Saturdays and Sundays too.',
  commonIntro:
    'Batavia boiler calls come from pre-war village houses and a number of small apartment buildings. These come up most:',
  localFaqs: [
    {
      q: 'Does a boiler in my Batavia home need a state inspection?',
      a: 'For a house, no. ORC 4104.04 keeps the state inspector away from boilers in private homes and in buildings under six units, provided a steam boiler holds 15 psi or below and a hot water boiler 160 psi or below. Almost any Batavia home qualifies, which leaves the yearly service to you.',
    },
    {
      q: 'I rent in Batavia and the heat isn’t working. What can I expect from my landlord?',
      a: 'Ohio law (ORC 5321.04) says landlords must keep the heating equipment they supply in good and safe working order. Tell yours in writing and keep a copy. The landlord books the repair, and we take it from there. We fix boilers, not leases.',
    },
  ],
  overrides: {
    ctaLine: 'Boiler repair for Batavia homes and small apartment buildings',
    band1Heading: 'Common Boiler Problems in Batavia Homes',
    commonSituations: [
      'A pre-1940 house where the rooms farthest from the boiler never warm up',
      'A small apartment building where every unit loses heat at once',
      'A gas boiler that clicks, tries to light and then locks out',
      'A slow drip at a radiator valve that leaves a stain on the ceiling below',
    ],
    proseSections: [
      {
        title: 'Signs Your Boiler Needs Repair, and When It Doesn’t',
        body: 'Some cold houses only need a minute of your time. Confirm the thermostat is calling for heat and the boiler’s switch is on. Then open the bleed valve on any radiator that feels cold near the top until water comes out, and check whether a hot water boiler’s gauge has dropped, filling it back up if it has. Heat returning means we aren’t needed. A boiler that keeps losing pressure, leaks at a fitting, kettles, shows a yellow flame or stops on a fault code has a problem those checks won’t reach, and that one is ours. If a carbon monoxide alarm sounds, get everyone out, then call 911 from outside.',
      },
      {
        title: 'Boiler Maintenance or Replacement in Batavia?',
        body: 'Before we talk repair or replacement in Batavia, we read the boiler’s label, because a village house from the 1930s can hold a boiler put in long after. A tired circulator, a zone valve that sticks, an igniter that won’t light or an expansion tank that has lost its charge all get fixed. Leaks from the vessel, a section or the heat exchanger, or a new part needed every winter, mean you see a replacement quote next to the repair quote and pick. Whichever boiler you end up with, a yearly 60 to 90 minute service ahead of the cold checks pressure, expansion tank, safety controls, burner, venting and leaks, and bleeds the radiators.',
      },
    ],
    whyTitle: 'Why Batavia Homeowners and Landlords Call Us',
    whyParagraph:
      'With 41.6% of homes in Batavia rented, a lot of our boiler work here is for landlords. Whoever books, the technician is licensed, insured, background-checked and drug-tested, and you see and approve a flat-rate price first.',
    sharedFaqs: [
      {
        q: 'How much will my Batavia boiler repair cost?',
        a: 'It depends on what failed. Bleeding out air and refilling is a small job; swapping a circulator or zone valve sits in the middle; a leaking section on an old cast-iron boiler in Batavia is the large one. After we find the cause you get a flat-rate quote, and we start only when you approve.',
      },
      {
        q: 'Is it better to repair or replace a Batavia boiler?',
        a: 'Repair, in most cases, because the parts that fail are made to be swapped. Replacement is the better call once the vessel or heat exchanger leaks or the repairs pile up winter after winter. We price both so you can decide, and financing is available on a new boiler.',
      },
      {
        q: 'Why are some of the radiators cold in my Batavia house?',
        a: 'Start with trapped air near the top of each cold radiator, then look for low pressure at the boiler gauge. When bleeding and a refill change nothing, suspect a valve stuck shut. An older steam system in Batavia has one more cause to check, since a radiator that has sagged so it tilts away from its valve holds water and stays cold.',
      },
    ],
  },
};
