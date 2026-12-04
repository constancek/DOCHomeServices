import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const elmwoodPlace: LocationServiceCopy = {
  localParagraph:
    'Water heater calls in Elmwood Place are mostly old houses, many of them rented. Census figures show 62.3% of homes date from 1939 or earlier and 62.9% are rented, so the caller is often a tenant or a landlord, and the heater is often in a cramped basement with old venting and a shutoff valve that hasn’t moved in years. Doubles and small buildings add a tank per unit. It’s a separate village from Cincinnati, so the permit route differs from the city’s. Whoever calls, we price the fix before work.',
  emergencyParagraph:
    'When the tank leaks, close the supply valve on its cold side, then the gas or breaker. If you smell gas, step outside without touching switches and phone the gas company from outdoors, and if a carbon monoxide alarm sounds, clear the house first. Babies, grandparents and sick residents feel a cold tap hardest, and most calls in Elmwood Place get a same-day visit, weekends included.',
  commonIntro:
    'Elmwood Place water heaters mostly sit in pre-1940 basements, in single houses and in doubles with one tank per side. These come up most:',
  localFaqs: [
    {
      q: 'I rent in Elmwood Place. Who fixes the water heater?',
      a: 'Your landlord. ORC 5321.04 obliges Ohio landlords to supply running water and hot water in reasonable amounts, and to keep supplied appliances in good and safe working order. Put the request in writing so there is a record of it. We fix water heaters, not leases, and the owner of the home in Elmwood Place is the one who books us.',
    },
    {
      q: 'Who issues water heater permits in Elmwood Place?',
      a: 'Elmwood Place is its own village, not part of Cincinnati, with its own building permit application. Which office handles the plumbing side is something we confirm on each job. We pull the permit where one is needed, so you don’t have to chase it.',
    },
  ],
  overrides: {
    ctaLine: 'Elmwood Place water heater repair for owners and tenants',
    band1Heading: 'Common Water Heater Problems in Elmwood Place Homes',
    commonSituations: [
      'A tenant with no hot water in one half of a double',
      'A tank in a 1920s basement leaking from the bottom',
      'A rusted vent connector above an old gas heater',
      'A basement heater that sat in standing water',
    ],
    proseSections: [
      {
        title: 'Signs Your Water Heater Needs Repair, and When It Doesn’t',
        body: 'Try these in your home in Elmwood Place before booking. A tank drained by a run of showers recovers if you wait. Check the front dial, the breaker on an electric heater and the gas cock on a gas one, and if the pilot is out and you smell no gas, relight it by the sticker. Tenants report it to the owner either way. Some signs point to a real fault that waiting won’t fix: a puddle at the base, orange or rotten-egg hot water, rumbling as it heats, a relief valve opening again and again, or scorching around the burner. For those, we find the cause, quote a flat price, repair once approved and test.',
      },
      {
        title: 'Repair or Replace Your Water Heater in Elmwood Place?',
        body: 'Go by the heater, not the house; most houses in Elmwood Place are pre-1940, but the tank inside may be recent, and the sticker shows when it went in. Whatever its age, dip tubes, elements, relief valves, gas controls, thermostats, anode rods and thermocouples are repairs, while a tank leaking through the shell needs replacing. Flooding adds one more check: the village is one of the Mill Creek communities on FEMA’s flood maps, so a heater that sat in floodwater gets checked before it fires. Both options go on the quote in writing, and the owner decides.',
      },
    ],
    whyTitle: 'Why Elmwood Place Residents and Landlords Call Us',
    whyParagraph:
      'In a village where most homes are rented, we deal with tenants and owners alike and keep the two straight, so the right person approves the work. Our technicians are licensed and insured, every employee passes a background check, and the flat price is approved before anything starts.',
    sharedFaqs: [
      {
        q: 'What does water heater repair cost in Elmwood Place?',
        a: 'We quote once we find the fault, because the failed part sets the price: a thermocouple or gas control on a gas heater is priced differently from an element or thermostat on an electric heater. The owner approves a flat rate before any work starts. Weekends carry no overtime charge, and financing is available.',
      },
      {
        q: 'Repair or replace an Elmwood Place water heater?',
        a: 'Repair if the shell is dry and a single part failed. Replace if water comes through the tank. A pre-1940 house says nothing about the heater in its basement, so read the sticker. We price both so you can compare.',
      },
      {
        q: 'Why does the hot water run out or never arrive?',
        a: 'If it runs out fast, sediment or a cracked dip tube is the usual reason. If it never comes, look to a gas heater’s pilot or thermocouple, or an electric heater’s breaker, element or thermostat. Rumbling from the tank points to sediment.',
      },
    ],
  },
};
