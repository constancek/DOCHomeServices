import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const arlingtonHeights: LocationServiceCopy = {
  localParagraph:
    'Arlington Heights is a small village of very old houses, and more than half of them are rented. Census figures show 64.7% of homes built in 1939 or earlier and 53.5% rented, so a no-hot-water call is often a tenant’s, and the landlord approves the fix. The age shows in the equipment too. In houses this old the heater usually sits in a basement corner on old venting and valves that may not close, and the small multi-unit buildings often have a tank for each unit. We diagnose and quote before any work.',
  emergencyParagraph:
    'On a leaking heater, close the valve on the cold line first, then shut off its gas or breaker. If you smell gas or a carbon monoxide alarm sounds, everyone goes outside without touching a switch, and the gas company is called from out there. With an infant, an older tenant or someone sick at home, landlords shouldn’t wait to book the repair. Most calls are same day, weekends included.',
  commonIntro:
    'Arlington Heights water heaters are mostly in pre-1940 basements, in houses and small rental buildings. These calls come up most:',
  localFaqs: [
    {
      q: 'I rent in Arlington Heights and the water heater died. What should I do?',
      a: 'Put it to your landlord in writing. ORC 5321.04 says an Ohio landlord keeps any appliance they provided fit and safe to use, and supplies reasonable hot water. We fix water heaters, not leases: the landlord calls us and okays the price. Meanwhile, if it’s leaking, turn off the cold valve above the tank.',
    },
    {
      q: 'Who handles the permit for a water heater in Arlington Heights?',
      a: 'The village has no permit page of its own and asks people to call Town Hall about zoning, so we don’t assume. We confirm the rules for your address and pull the permit where one is needed when we replace a heater. Repairs to a working tank are done on the visit.',
    },
  ],
  overrides: {
    ctaLine: 'Arlington Heights water heater repair for owners and landlords',
    band1Heading: 'Common Water Heater Problems in Arlington Heights Homes',
    commonSituations: [
      'A gas tank in a pre-1940 basement on a corroded vent pipe',
      'A tenant with no hot water and the landlord out of town',
      'A two-family or fourplex with one heater per unit and one unit dead',
      'An old shutoff valve that won’t turn when the tank leaks',
    ],
    proseSections: [
      {
        title: 'Signs Your Water Heater Needs Repair, and When It Doesn’t',
        body: 'Not every cold tap is a breakdown. A tank drained by a string of showers comes back once it reheats. The setting knob may have been turned, the electric heater’s breaker may be off, or the gas cock on the supply pipe may be closed. When the pilot has gone out and the air smells normal, the jacket label walks you through relighting it, though renters should pass any of this to the landlord. A leaking tank, brown water, a sulfur smell, a relief valve that keeps dripping, or scorching at the burner door means it’s our job, and we check it, explain it, price it and test it.',
      },
      {
        title: 'Repair or Replace Your Water Heater in Arlington Heights?',
        body: 'Nearly every house here is old, but the heater in it may not be, so read the install date on the label before assuming the worst. On a tank that doesn’t leak, a failed thermocouple, gas valve, element, thermostat, relief valve, anode rod or dip tube is a repair. Water coming through the tank body is different, because the shell can’t be fixed, and that means a new heater. Landlords get the repair and the replacement priced side by side and decide which suits the unit. In a pre-1940 basement, a replacement sometimes needs a new vent connector or shutoff valve as well, and we put that in the quote up front, along with the permit.',
      },
    ],
    whyTitle: 'Why Arlington Heights Residents and Landlords Call Us for Water Heater Repair',
    whyParagraph:
      'We work on old basement water heaters in Arlington Heights for owners and landlords alike. Our technicians are licensed and background-checked, and the flat rate is approved before work starts.',
    sharedFaqs: [
      {
        q: 'What does water heater repair cost in Arlington Heights?',
        a: 'The part that failed and the fuel the heater uses set the price. A thermocouple on a gas tank is quicker than a control valve; electric elements and thermostats are priced on their own. Owners and landlords get one flat rate to approve first, and weekends carry no overtime fees.',
      },
      {
        q: 'Should I repair or replace an Arlington Heights water heater?',
        a: 'Repair it if one part failed and the tank holds water, and replace it if the tank body leaks. Go by the install date on the label rather than the house, since a 1930s house says little about a heater’s age. We quote both, and the owner chooses.',
      },
      {
        q: 'Why is there little or no hot water in my Arlington Heights home?',
        a: 'Usually the tank or something inside it. In an old Arlington Heights house the tank may be small for today’s household, so a few showers in a row empty it. If it runs short with ordinary use, minerals have likely settled in the bottom or the inlet tube inside has cracked, and on an electric heater the lower element may be dead. When nothing hot comes out at all, check the pilot or the breaker first.',
      },
    ],
  },
};
