import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const springGroveVillage: LocationServiceCopy = {
  localParagraph:
    'A Spring Grove Village water heater call is most often a basement tank in an old single-family house with one part gone. Census figures put the median home here at 1938, and nothing has been built since 2010, so tanks often sit on old flue connections with stiff shutoff valves above them. Gas service is common, and with it those aging flue connections. About four in ten homes are rented, many in doubles and small apartment buildings. We trace the fault and price the repair before starting.',
  emergencyParagraph:
    'For a leak, shut the inlet valve on the cold pipe at its top and cut the fuel, gas or electric. If you smell gas, leave without touching switches and ring Duke Energy from the curb, and if a carbon monoxide alarm sounds, get everyone outside first. Infants and the elderly suffer first without hot water, so most calls get a same-day visit, weekends included.',
  commonIntro:
    'Spring Grove Village heaters are mostly basement tanks in houses from before 1940. The four calls we get most:',
  localFaqs: [
    {
      q: 'Do I need a permit to replace a water heater in Spring Grove Village?',
      a: 'Yes. The neighborhood is in the City of Cincinnati, where replacement plumbing needs a permit and inspections from the Department of Buildings & Inspections, done by an Ohio-licensed plumber. Repairing your current heater doesn’t need one, so the permit only comes into play for a replacement, and then we pull it and book the inspection.',
    },
    {
      q: 'I rent half of a double in Spring Grove Village and have no hot water. What now?',
      a: 'Put it in writing to the owner. Section 5321.04 of the Ohio Revised Code makes landlords keep the appliances they supply working safely, and part (A)(6) adds reasonable hot water. While you wait, see that the breaker is on and nobody turned the dial. We repair heaters, not rental agreements; the owner sends us.',
    },
  ],
  overrides: {
    ctaLine: 'Water heater repair for Spring Grove Village houses',
    band1Heading: 'Common Water Heater Problems in Spring Grove Village Homes',
    commonSituations: [
      'A gas tank in a 1930s basement whose thermocouple keeps failing',
      'An old cold-water shutoff above the tank that won’t close fully',
      'One water heater serving both halves of a double and running short',
      'Popping and rumbling from sediment in a tank never drained',
    ],
    proseSections: [
      {
        title: 'Signs Your Water Heater Needs Repair, and When It Doesn’t',
        body: 'A family running showers for an hour can outpace any tank; wait and it recovers. Basement laundry trips knock dials sideways, so check the setting. On an electric unit, open the panel and look for a flipped breaker. On a gas unit, confirm the supply handle is open and look through the little window for the pilot; relight per the printed steps only when nothing smells of gas. We should come out for standing water near the base, brown or sulfur-tinged water, a pilot that dies again, or scorching around the burner opening. You get the diagnosis, approve the price, and we check the fix.',
      },
      {
        title: 'Repair or Replace Your Water Heater in Spring Grove Village?',
        body: 'Houses in Spring Grove Village center on 1938, but the heater in the basement went in whenever the last one failed, and its sticker says when. Worn controls and sensors get swapped one at a time: the pilot sensor, the burner control, an element, the pressure valve, the anode, the inlet tube. Corrosion through the steel shell is different, because that is the end of the tank, and only a new heater fixes it. On a close call, we write both numbers down and the choice is yours. If you go with a new tank, the city’s Buildings & Inspections office permits it here, and filing that is part of our job.',
      },
    ],
    whyTitle: 'Why Spring Grove Village Homeowners Call Us for Water Heater Repair',
    whyParagraph:
      'Most Spring Grove Village houses predate 1940, and their basements are where we do the work. Licensed technicians with background checks come down those stairs the same day on most calls, and you approve the flat-rate price first.',
    sharedFaqs: [
      {
        q: 'How much does water heater repair cost in Spring Grove Village?',
        a: 'Which component failed, and gas versus electric, decide the number. A pilot sensor is a short job; a burner control on a basement tank takes more time and parts. You hear one fixed figure after the diagnosis, and nothing starts without your go-ahead. A weekend visit costs the same as a weekday.',
      },
      {
        q: 'Should I repair or replace my water heater?',
        a: 'Keep it if the steel tank is dry and one piece wore out. Let it go when the shell is seeping, or when you keep calling about the same heater. The sticker tells you its install year, which helps when the answer isn’t obvious, and whenever it’s a genuine toss-up, we lay out both prices and you choose.',
      },
      {
        q: 'Why do I run out of hot water fast, or get none?',
        a: 'Minerals piling up in the bottom, a cracked inlet tube or, on electric models, a dead bottom element all shrink the hot supply. No heat whatsoever comes down to the pilot, its sensor, the burner control or a breaker. If the breaker and pilot look fine and the water is still cold, book us.',
      },
    ],
  },
};
