import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const eastEnd: LocationServiceCopy = {
  localParagraph:
    'Just over half the houses in the East End were put up before 1940, Census figures show, and almost nothing was added between 1950 and 1979. The older ones can still run on screw-in fuses or a cramped early breaker box, while newer homes along Riverside Drive mostly call about a car charger or a basement being finished. Whichever kind of house it is, our first step is a look at the panel, its breakers and feed, and the meter base. Sometimes one breaker fixes it, and either way the price is agreed before anything comes apart.',
  emergencyParagraph:
    'If river water gets into the basement, keep clear of the panel. Burning smells, a hot or humming cover, sparks, or a breaker that won’t hold also mean call us now. Only switch a breaker off if it’s dry around it, and with smoke or fire, get out and dial 911. We come the same day for most calls, weekends too.',
  commonIntro:
    'Along Eastern Avenue and Riverside Drive, these are what usually bring us to a panel in the East End:',
  localFaqs: [
    {
      q: 'Should I replace my panel after the basement flooded in the East End?',
      a: 'Leave it off and untouched first. The National Weather Service expects basement flooding in the East End when the Ohio River reaches 55.5 feet at Cincinnati. Breakers that sat under water are normally replaced, and we test the wiring and meter base before anyone turns the power back on.',
    },
    {
      q: 'Can a landlord replace the panel in a rented double in the East End?',
      a: 'Yes, and it’s the owner who books it. Under Ohio’s ORC 5321.04 (A)(4), landlords must keep the electrical fixtures they supply in good and safe working order, so a tenant who notices a warm or tripping panel should write to the landlord. We replace panels, not leases, and we’ll agree the shutoff time with everyone in the building.',
    },
  ],
  overrides: {
    ctaLine: 'Panel replacement for river houses and newer homes in the East End',
    band1Heading: 'Signs a Home in the East End Needs a New Electrical Panel',
    commonSituations: [
      'Screw-in fuses in a house from before 1940 that blow whenever the kitchen gets busy',
      'Lights that sag in an older rowhouse each time the air conditioner kicks on',
      'A brown scorch mark and a faint burning smell around one basement breaker',
      'A 1990s house on Riverside Drive with no free slot for a car charger',
    ],
    proseSections: [
      {
        title: 'Benefits of a New Electrical Panel for Homes in the East End',
        body: 'Room is the first thing a new panel buys an older house here. Central air, an electric range and a garage charger can all run without breakers dropping during dinner. Screw-in fuses disappear, so a fault means flipping a handle, not searching a drawer for a spare by flashlight. We write a label for every circuit, which saves a lot of guessing the next time a room has to go dark for work. And if you sell, expect the buyer’s home inspector to take off the panel cover. A tidy, labeled panel with free slots reads well in that report.',
      },
      {
        title: 'Electrical Panel Repair or Replacement in the East End',
        body: 'Our check, not the house’s age, settles this. Plenty of panels here only need one worn breaker swapped, a lug retightened or a single bad circuit fixed, and we’ll stop there. Fuses, a box with no slot left for the circuits you want, heat damage, or a make nobody stocks parts for will mean a new panel, and where both routes are possible you get both prices side by side. Some outages are simpler still, so before you ring us, push the tripped breaker fully off, then on, and see if it holds. Press reset on any GFCI outlets too, in the kitchen, bath, garage and outdoors, because one can kill power to others.',
      },
      {
        title: 'Sizing and Permits for a New Electrical Panel in the East End',
        body: 'Capacity is worked out from the loads in this house, now and after the heat pump or charger you’re planning, rather than copied off the old label. On some river houses the meter base or the line from the street is worn as well, and that widens the job. The work splits at the meter: Duke Energy Ohio’s crew handles the meter itself, and everything from the meter base inward is ours. IBI inspects electrical permits in the city, and we file for you.',
      },
    ],
    whyTitle: 'Why Homeowners in the East End Choose Us for Electrical Panel Replacement',
    whyParagraph:
      'Basements that have had river water in them and newer houses on Riverside Drive are both normal work for us. Our electricians are licensed, insured and drug-tested, and you agree to a flat price first.',
    sharedFaqs: [
      {
        q: 'How much does a new electrical panel cost in the East End?',
        a: 'We quote one flat figure after looking at the house. The panel itself, how much service the house needs, any meter base replacement and the permit decide it. Swapping out fuses in an old rowhouse rarely costs what a newer panel upgrade does. You approve the figure before work starts.',
      },
      {
        q: 'What are the signs my panel in the East End needs replacing?',
        a: 'Frequent trips, lights that sag when something big starts, a burning smell, scorching, or fuses instead of breakers. Near Eastern Avenue, where the houses are old, fuses are the usual reason we’re called. On the newer streets it’s more often a panel that has simply run out of slots.',
      },
      {
        q: 'Can I replace the electrical panel myself in the East End?',
        a: 'We’d steer you away from it. Throwing the main doesn’t de-energize the heavy cables feeding it, the utility’s crew has to cut the supply, and the city expects a permit and a passed inspection. That’s work for a licensed electrician, and that’s who we send.',
      },
    ],
  },
};
