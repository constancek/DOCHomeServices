import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const mountCarmel: LocationServiceCopy = {
  localParagraph:
    'Most Mount Carmel AC calls are in postwar houses that got central air years after they were framed. Census figures date 24.2% of homes to the 1940s and 1950s and 35.9% to the 1960s and 1970s, so a repair here often turns up ductwork or wiring never sized for cooling. With 38.7% of households renting, tenants should start with the landlord, who books the visit. Whoever calls can expect a diagnosis and a quoted price ahead of any repair.',
  emergencyParagraph:
    'Greater Cincinnati sees about 21 days a year that hit 90 or above, a National Weather Service figure, and on those days Mount Carmel renters can’t fix a dead AC until the owner acts. That wait is hardest on babies and grandparents, so we usually finish central air and heat pump repairs the day we’re called, weekends too.',
  commonIntro:
    'Older houses with retrofitted cooling make up much of Mount Carmel, along with a sizeable stock of apartments. What breaks most often:',
  localFaqs: [
    {
      q: 'I rent my Mount Carmel home. Who calls for the AC repair?',
      a: 'Your landlord or management office, normally, since the system is theirs. Set the thermostat to cool, glance at the breaker, then send the outage report in writing. Ohio’s ORC 5321.04 obliges a landlord to maintain the air conditioning they furnish in good and safe working order. We repair the AC, and the lease stays between you and your landlord.',
    },
    {
      q: 'Water got into my Mount Carmel basement. Can I turn the AC back on?',
      a: 'Not if the water touched the furnace or the condenser. Soaked circuit boards and motors may short at once or quit weeks later, so the electrical side needs testing before the system runs again, even if it seems fine at first. A flooded floor that stayed clear of the equipment is a cleanup job, not an AC job, and you can skip us.',
    },
  ],
  overrides: {
    ctaLine: 'Mount Carmel cooling repair, from 1940s houses to apartment complexes',
    band1Heading: 'Common AC Problems in Mount Carmel Homes',
    commonSituations: [
      'An add-on condenser from a 1960s retrofit tripping the breaker on an aging panel',
      'Back bedrooms of a 1950s house running hot because heating ducts were never resized',
      'Water under an apartment’s closet air handler after the drain line plugs',
      'A coil sitting atop a gas furnace frosting solid once a filter is overdue',
    ],
    proseSections: [
      {
        title: 'Signs Your AC Needs Repair, and When It Doesn’t',
        body: 'Spend five minutes before spending money. Swap in a new filter, check that the thermostat reads cool, and peek at the breaker panel, which in some older homes in Mount Carmel is nearly as old as the house. If cool air is back after that, this page is all you needed. If you rent, stop here and tell the property manager. Bring us in for a breaker that won’t stay set, or a condenser humming away while the rooms stay hot. Once we find the cause, you see the failed part and get a flat quote to approve before we begin, and when the repair is in, we read the vent temperature alongside you.',
      },
      {
        title: 'Repair or Replace Your AC in Mount Carmel?',
        body: 'A house in Mount Carmel built in 1973 tells you nothing about the condenser out back, which may be the house’s third, so we go by the date printed on the equipment rather than the house. On a unit with life left in it, a single bad contactor or motor is worth swapping. When the compressor has died or the coil leaks, the unit is ready to retire, and that moment is the time to test whether the postwar ducts and the electrical service can carry new equipment before it goes in. We handle the permit on replacements. Your Duke Energy Ohio statements are worth watching in the meantime, because a failing system tends to push July and August usage up first.',
      },
    ],
    whyTitle: 'Why Mount Carmel Homeowners and Landlords Call Us',
    whyParagraph:
      'Mount Carmel mixes owned houses and rentals, and on either kind of call you get a licensed technician who has passed a background check and a flat price agreed in advance. If the repair fails, we make it right or you don’t pay.',
    sharedFaqs: [
      {
        q: 'How much does AC repair cost in Mount Carmel?',
        a: 'Cost hinges on what failed, which we find before quoting. Unblocking an apartment air handler’s drain is a quick job, while putting a new compressor in an aging condenser is a long one. You approve one flat figure before we start, or in a rental the owner gives that approval, and weekend visits carry no surcharge.',
      },
      {
        q: 'Is an older Mount Carmel AC worth fixing?',
        a: 'Fix it when one component broke and the rest is healthy. Replace it when the compressor has died or the refrigerant gets topped off each summer. Most Mount Carmel houses predate 1980, so replacement is a good time to measure whether ducts laid out generations ago match the new unit.',
      },
      {
        q: 'Why is my Mount Carmel AC blowing warm air?',
        a: 'Before anything else, confirm the thermostat says cool and the breaker is on. Then go outside. A motionless fan most likely means a burned-out motor or capacitor. A spinning fan with a warm house suggests leaking refrigerant or a compressor on its way out, both jobs for a licensed technician with gauges.',
      },
    ],
  },
};
