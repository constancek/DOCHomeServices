import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const riverside: LocationServiceCopy = {
  localParagraph:
    'The housing in Riverside is younger than in its riverfront neighbors, and the cooling work follows from that. Census figures show 51.5% of homes went up between 1970 and 1999, often with original 1970s ductwork in the houses now feeding a much newer condenser. Many homes heat with electricity, so the unit out back is often a heat pump. Apartment buildings are common too, and with 61.2% of homes rented, a landlord or property manager usually signs off on the repair. We find the fault and give you the price before anyone starts.',
  emergencyParagraph:
    'Upper units in Riverside’s apartment buildings heat up fastest, and near Cincinnati the National Weather Service logs about 21 days each year at 90 degrees or more, so a dead system on a top floor gets uncomfortable quickly. We fix heat pumps and central air, and on most urgent calls a technician shows up the same day, weekends included.',
  commonIntro:
    'Riverside pairs 1970s apartment buildings with older houses along River Road, and its cooling trouble splits the same way. The four faults we meet most:',
  localFaqs: [
    {
      q: 'Is my Riverside AC safe to run after the river floods?',
      a: 'Not if water reached the condenser or the indoor unit. In the worst Ohio River floods, most property between Route 50 and the river goes under downstream of Cincinnati. Leave the breaker off until a technician has checked the wiring, controls and compressor, and tell us how high the water got.',
    },
    {
      q: 'I rent in Riverside. Who arranges the AC repair?',
      a: 'Normally your landlord, since an owner usually makes the call on fixing equipment they own. Put the problem in writing to the landlord or manager. Under Ohio’s ORC 5321.04, the owner has to keep a supplied air conditioner in good and safe working order. We fix air conditioners, not leases, and we explain what failed to you both.',
    },
  ],
  overrides: {
    ctaLine: 'Riverside AC repair along River Road, most calls the same day',
    band1Heading: 'Common AC Problems in Riverside Homes',
    commonSituations: [
      'An R-22 condenser from the 1990s slowly losing its charge',
      'Undersized original 1970s ducts that can’t carry the airflow a newer system needs',
      'Condensate from an apartment’s indoor unit dripping into the ceiling below',
      'A heat pump that won’t leave heating mode on a hot afternoon',
    ],
    proseSections: [
      {
        title: 'Signs Your AC Needs Repair, and When It Doesn’t',
        body: 'Tenants have two checks that need no tools. If the lease lets you, replace the filter, then switch the thermostat to cool and drop it a few degrees under room temperature. When that restores cold air, no visit is needed. Let your landlord or property manager know if the indoor unit drips water, the outdoor fan sits still, or the rooms stay warm after an hour of running. Our technician inspects whatever you have, from a closet unit in an apartment to a furnace and coil in a house. The person paying hears the cause in plain terms and signs off on a flat-rate price before work begins.',
      },
      {
        title: 'Repair or Replace a 1970s AC in Riverside?',
        body: 'Most Riverside equipment has been swapped at least once since the typical home here was built in 1971, so read the unit’s data plate, not the deed. If a system is younger than about 10 years and one part failed, it deserves a repair. A pre-2010 unit on R-22 is a harder call: according to the EPA, R-22 hasn’t been produced in the United States since 2020, so recharging a leak gets expensive and replacing often wins. New equipment requires a City of Cincinnati mechanical permit. Until then, a leak or a dirt-caked outdoor coil lengthens every cycle, which shows up as a higher Duke Energy Ohio bill.',
      },
    ],
    whyTitle: 'Why Riverside Renters and Owners Call Us',
    whyParagraph:
      'Riverside calls often involve both a tenant and a landlord, so the person paying hears the cause and the price before we begin. Every technician who comes out has cleared a background check and drug test, and we never charge overtime.',
    sharedFaqs: [
      {
        q: 'What will AC repair cost me in Riverside?',
        a: 'It depends on the failure, so we locate it before quoting. A worn contactor on an apartment condenser is quick to replace, while a leak somewhere in a 1990s system takes longer to find. The flat-rate price gets approved first, by you or your landlord, and no overtime fees are added.',
      },
      {
        q: 'Should a Riverside landlord repair or replace an older AC?',
        a: 'Below about 10 years of age with just one bad part, repair it. Replace an R-22 unit that springs a leak, or one whose compressor fails after 12 to 15 years. Many systems in Riverside sit right at that line, so we give the owner both prices and let them choose.',
      },
      {
        q: 'Why is my Riverside AC blowing warm air?',
        a: 'Before anything else, look at the breaker and the filter. If neither is the problem, look for a failed capacitor or a low refrigerant charge. In Riverside’s electrically heated homes, warm air can also come from a reversing valve stuck in heat mode, which we test for specifically.',
      },
    ],
  },
};
