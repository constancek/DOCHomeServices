import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const bondHill: LocationServiceCopy = {
  localParagraph:
    'Bond Hill water heater repairs usually come down to one part on a basement tank, in a house that has had a few heaters before this one. Census figures show 44.5% of homes here predate 1940 and another 28.7% went up between 1940 and 1959, many of them doubles and small multi-family buildings with a tank per unit. Close to half the homes are rented, and the newer houses built since 2000 mostly call about one worn part too. In any of them, we locate the fault and price it up front.',
  emergencyParagraph:
    'If water is escaping from the heater, close the cold valve on top and cut the fuel at the gas cock or breaker. If you catch a whiff of gas, leave with the switches untouched and phone Duke Energy from outdoors. If a carbon monoxide alarm sounds, get everyone out, then call. Homes with babies or older relatives come first, and most calls are same day, weekends included.',
  commonIntro:
    'Bond Hill has pre-war houses, mid-century doubles and newer homes, and each brings its own water heater calls. The usual ones:',
  localFaqs: [
    {
      q: 'I live in the Bella Vista Historic District. Does that change a water heater job?',
      a: 'Not the repair. The heater is inside, and replacing it like for like goes through a normal Buildings & Inspections permit, which we pull. Bella Vista is a local district with conservation guidelines, so if a new heater would need a new vent through an outside wall, we check with the city first.',
    },
    {
      q: 'I rent a unit in a Bond Hill double and have no hot water. Is that on my landlord?',
      a: 'It is. Ohio Revised Code section 5321.04 says landlords must keep the appliances they provide in safe working shape, and supply reasonable hot water too. Text or write your landlord with the date and what’s wrong, and keep a copy. Our job is the heater, not the rental agreement, so your landlord arranges the visit.',
    },
  ],
  overrides: {
    ctaLine: 'Water heater repair for Bond Hill houses and doubles',
    band1Heading: 'Common Water Heater Problems in Bond Hill Homes',
    commonSituations: [
      'Two tanks side by side in a double’s basement, one of them leaking',
      'A gas water heater in a 1940s or 1950s house with a pilot that won’t hold',
      'An electric heater in a newer house giving only lukewarm water',
      'A relief valve on the tank discharging onto the basement floor',
    ],
    proseSections: [
      {
        title: 'Signs Your Water Heater Needs Repair, and When It Doesn’t',
        body: 'When three or four people shower in a row, the tank simply needs time to catch up. If it’s worse than that, look at the dial, since it gets bumped when things are stored nearby. Electric heaters quit on a tripped breaker, and gas heaters quit when the shutoff on the gas line is closed or the pilot flame is gone; if the basement doesn’t smell of gas, the relight steps are printed on the tank. Renters pass anything beyond that to the landlord. We’re the call for a wet floor, banging from sediment, brown water, a sulfur smell or soot near the burner, and the visit runs in order: we diagnose it, price it, wait for your approval, then make the fix and test it.',
      },
      {
        title: 'Repair or Replace Your Water Heater in Bond Hill?',
        body: 'Bond Hill has heaters of every age sitting in houses of every age, so read the sticker on the tank, not the cornerstone. A failed thermocouple, burner control, element, pressure relief valve or anode is a part swap. Rust working through the tank wall ends the discussion, because nothing patches it. Where fixing and replacing are both fair, the two figures go on one page and you pick. Landlords with doubles often handle one side now and the other later. Any replacement here carries a Buildings & Inspections permit, since Bond Hill is city territory, and we file it.',
      },
    ],
    whyTitle: 'Why Bond Hill Homeowners and Landlords Call Us for Water Heater Repair',
    whyParagraph:
      'From pre-war houses to mid-century doubles, Bond Hill keeps us in basements year round. Every technician is licensed, insured and background-checked, and the flat-rate price is approved before work begins.',
    sharedFaqs: [
      {
        q: 'How much is water heater repair in Bond Hill?',
        a: 'Expect the price to follow the part and the fuel. Putting a new element in an electric heater and a new burner control on a gas tank are very different jobs. We test first, then name one fixed figure; you approve it before work, and Saturday or Sunday costs no more.',
      },
      {
        q: 'Should I repair my Bond Hill water heater or replace it?',
        a: 'Fix a heater whose tank is dry and whose trouble is one worn component. Replace one whose tank body is seeping, or that keeps breaking down. The sticker gives the install year, which tells you more than the age of the house. We price both routes and leave the call to you.',
      },
      {
        q: 'Why do I get only a little hot water, or none?',
        a: 'Lukewarm water that fades fast in Bond Hill usually means scale in the tank bottom, a split cold-water tube inside it, or a failed lower element on electric models. Getting none points to the pilot, its sensor, the gas control or a breaker. Check the breaker and pilot yourself, then book us if nothing changes.',
      },
    ],
  },
};
