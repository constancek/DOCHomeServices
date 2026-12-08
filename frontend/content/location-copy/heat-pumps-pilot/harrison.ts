import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const harrison: LocationServiceCopy = {
  localParagraph:
    'Most Harrison homes heat with electricity, 64.5% by Census figures, and that number includes electric furnaces along with heat pumps. The city is newer than people think, too: 42.4% of homes date from 2000 or later. That means many no-heat calls here involve fairly young equipment with a single failed part, not a worn-out system. About one home in five is in an apartment building. We find the fault, explain it and give you a price before any repair.',
  emergencyParagraph:
    'NOAA counts roughly 100 nights a year at or below freezing at the Cincinnati airport, and if a house in Harrison loses its heat on one of them, a baby, a grandparent or a family member who’s sick feels the cold first. Those are the calls we move on quickly: we repair heat pumps and electric furnaces, most calls the same day, weekends included.',
  commonIntro:
    'Harrison has a lot of electric heat in newer subdivisions, plus apartments and some mobile homes. These four problems come up most:',
  localFaqs: [
    {
      q: 'Our Harrison heat pump sat in floodwater in August. Can we turn it on?',
      a: 'No. Leave an outdoor unit or air handler off if water reached it during the Whitewater River flood. Mud and water can damage the electrical parts and controls, and switching it on can make the damage worse. We inspect it, tell you what can be saved, and price any repair first.',
    },
    {
      q: 'Does Harrison require a permit to replace a heat pump?',
      a: 'Yes. The city’s Department of Buildings and Inspections requires HVAC permits for new installations and replacement units. We take care of the permit as part of a replacement, so you don’t have to deal with the paperwork. Repairing the heat pump you already have, such as a new contactor, is priced and handled on the visit.',
    },
  ],
  overrides: {
    ctaLine: 'Harrison heat pump repair for electric-heat homes',
    band1Heading: 'Common Heat Pump Problems in Harrison Homes',
    commonSituations: [
      'A heat pump from the 2000s with a failed capacitor and a fan that won’t start',
      'An outdoor unit that sat in Whitewater River floodwater',
      'A mobile home heat pump blowing cold air through the floor ducts',
      'An apartment air handler running on backup strips all winter',
    ],
    proseSections: [
      {
        title: 'Signs Your Heat Pump Needs Repair, and When It Doesn’t',
        body: 'Plenty of Harrison no-heat calls end at the thermostat, so make sure it reads heat, not cool or off. Next, a packed filter starves a heat pump of air, so put in a new one. The panel holds two breakers for this system, one for the outside unit and one for the air handler, and a tripped one shuts it down. Rake leaves and shovel snow off the condenser as well. During defrost the unit can steam, grow a thin frost and stop its fan for a few minutes, which is expected. If those steps bring the heat back, skip the call, but a lit auxiliary heat light that won’t quit, or grinding outside, is a job for us.',
      },
      {
        title: 'Repair or Replace Your Heat Pump in Harrison?',
        body: 'Read the label on the heat pump, not the deed to the house. With 42.4% of Harrison homes built since 2000, a lot of equipment here is still young, and a dead fan motor or capacitor on it gets fixed. Leaking refrigerant or a seized compressor on an older unit is the bigger call, and you see the fix price and the new-unit price on the same page. A Duke Energy bill that jumps in an ordinary month usually means backup heat strips are making up for a weak heat pump. If you rent, Ohio’s ORC 5321.04 puts heating repairs on the landlord, so the request goes to them, since we fix heat pumps, not leases.',
      },
    ],
    whyTitle: 'Why Harrison Homeowners Call Us',
    whyParagraph:
      'Electric heat is the norm in Harrison, and we repair the heat pumps and air handlers behind it, from new subdivisions to mobile homes. Licensed technicians come the same day on most calls, with no overtime fees.',
    sharedFaqs: [
      {
        q: 'What does a Harrison heat pump repair cost?',
        a: 'It comes down to what failed. A capacitor on a newer outdoor unit is a quick fix, while a refrigerant leak needs to be found and sealed before a recharge. We give you one flat-rate price after the diagnosis and wait for your approval. Weekend calls carry no overtime fees.',
      },
      {
        q: 'Should I repair or replace the heat pump in my Harrison home?',
        a: 'Check the install date on the unit’s label. Many systems in Harrison are young enough that a single failed part is a clear repair. An older unit with a bad compressor or repeated leaks is worth pricing against a new one, and we give you both prices.',
      },
      {
        q: 'Why is my Harrison heat pump blowing cold air?',
        a: 'A little is expected. The air leaving a heat pump is warm, just not furnace-hot, so your palm on a vent may call it cool. Air that’s plainly cold, while the condenser outside is frozen over or sitting idle, means something broke and we should come out.',
      },
    ],
  },
};
