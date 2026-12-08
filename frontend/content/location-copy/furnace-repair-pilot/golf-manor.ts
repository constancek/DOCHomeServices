import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const golfManor: LocationServiceCopy = {
  localParagraph:
    'Most Golf Manor furnaces burn gas, with Census figures putting 73.4% of homes on it, and the bulk of the village’s houses were built from 1940 to 1959. Few still run their first furnace, so a newer cabinet is usually tied into older flue pipe and ductwork, and we look hard at that connection. Half the homes here are rented, plenty of them in two-family and four-unit buildings, so the owner often has to approve the work, and we name the fault and the price before any repair begins.',
  emergencyParagraph:
    'NOAA normals for the CVG weather station put Golf Manor’s typical January low near 23 degrees. At that temperature a furnace that dies after dark turns into a problem quickly for infants, grandparents and anybody laid up sick. Gas or electric, we usually repair it the same day, Saturdays and Sundays included.',
  commonIntro:
    'Golf Manor heat comes mainly from gas furnaces in 1940s and 1950s houses, doubles and four-unit buildings. Here’s what breaks most often:',
  localFaqs: [
    {
      q: 'My Golf Manor rental has no heat. Should I phone you or the landlord?',
      a: 'The landlord, first. Ohio’s ORC 5321.04 says a landlord must keep the heating equipment they provide in good and safe working order and supply reasonable heat, so the owner usually schedules and pays for repairs. We can coordinate with your landlord directly. Our work is the furnace; disagreements about the lease are for you and the owner to settle.',
    },
    {
      q: 'Will the village want a permit for my new furnace?',
      a: 'Yes. Golf Manor lists heating and cooling replacements as permitted work. We pull that permit and take care of village paperwork before install day, so nobody in your household has to visit an office. A repair on your current furnace is a separate matter, and we’ll say up front if it needs anything filed.',
    },
  ],
  overrides: {
    ctaLine: 'Golf Manor furnaces repaired at a price agreed in advance',
    band1Heading: 'Common Furnace Problems in Golf Manor Homes',
    commonSituations: [
      'A 1950s Golf Manor furnace that clicks away without ever catching flame',
      'One apartment in a four-unit building running cold while its neighbors stay warm',
      'A blower humming along while only cool air reaches the registers',
      'An electric furnace whose breaker trips on the bitterest nights',
    ],
    proseSections: [
      {
        title: 'Signs Your Furnace Needs Repair, and When It Doesn’t',
        body: 'A few checks come first. Put the thermostat in heat mode and give it new batteries, then look for the furnace’s service switch, a plain light switch that’s easy to bump off, and check the breaker and the filter. Push the furnace door closed until it seats, because plenty of models refuse to fire with that panel ajar. Once heat returns, you can skip the visit. A gas smell is different: leave every switch and the pilot alone, take everyone out, and ring the gas company from the curb. If the checks don’t bring the heat back, we examine the furnace, explain the fault, get your yes on a price and watch a complete heating cycle before leaving.',
      },
      {
        title: 'Repair or Replace Your Furnace in Golf Manor?',
        body: 'Let the furnace decide, not the house. A home in Golf Manor from the 1950s might hold a furnace installed only a few winters back, and a dead igniter or inducer motor in that one is a repair. A cracked heat exchanger puts things in another category, because carbon monoxide can work through the crack and into living space, making it a safety decision before a money one, and we’ll show you the evidence. If the carbon monoxide alarm sounds, clear the house and call from outdoors. A replacement requires a village permit, which we handle. Meanwhile, track the gas bill, since longer run times in mild weather usually mean a fault worth tracing.',
      },
    ],
    whyTitle: 'Why Golf Manor Homeowners and Landlords Call Us',
    whyParagraph:
      'With half of Golf Manor renting, we walk whoever pays through the repair and lock in the price before any work. Each technician has cleared a background check and a drug test, and a weekend visit adds no overtime.',
    sharedFaqs: [
      {
        q: 'How much does furnace repair cost in Golf Manor?',
        a: 'An honest figure has to wait until we’ve found the fault. Cleaning a sooty flame sensor on a gas furnace is a brief stop; a dead blower motor or control board means more time and more money. One flat-rate price gets your approval before anything starts, and evening or weekend calls cost no extra.',
      },
      {
        q: 'Is it time to replace my Golf Manor furnace?',
        a: 'Repair when a single part has quit on a furnace that’s otherwise healthy, and replace when the heat exchanger has cracked or the same breakdowns return every winter. A house dating from the 1950s doesn’t settle the question on its own, because the condition of the furnace is what decides it. You get repair and replacement prices together, so comparing them is simple.',
      },
      {
        q: 'Why is my Golf Manor furnace blowing cold air?',
        a: 'Confirm the thermostat says heat rather than fan only. Next look at the filter: a clogged one can push a gas furnace past its high limit, which shuts off the burners while the blower carries on. Burners that still won’t light usually trace to the igniter or flame sensor, and that part is our job.',
      },
    ],
  },
};
