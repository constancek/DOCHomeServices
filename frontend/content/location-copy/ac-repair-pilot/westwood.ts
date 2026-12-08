import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const westwood: LocationServiceCopy = {
  localParagraph:
    'Westwood splits almost evenly between gas and electric heat, and that decides which system we find. Census figures show 48.4% of homes on electricity, which usually means a heat pump in one of the many apartment buildings. Gas usually means a condenser outside a mid-century house, with ducts sized before anyone added cooling. Most homes here are rented, so an owner or manager approves most repairs, and we explain the fault to the tenant as well. Either way, you get the diagnosis and a price first.',
  emergencyParagraph:
    'Around Cincinnati, about 21 days each year climb to 90 degrees or beyond, the National Weather Service says. With most Westwood homes rented, many residents wait on an owner when the cooling quits, and top-floor apartments heat fastest during that wait. Heat pumps, central air and electric air handlers are all systems we repair, and most get fixed that same day, Sundays included.',
  commonIntro:
    'Westwood mixes postwar houses with thousands of apartments in mid-size buildings, half of them heated by electricity. These AC problems turn up most:',
  localFaqs: [
    {
      q: 'My Westwood heat and AC both run through one outdoor unit. Is that normal?',
      a: 'Yes. That’s a heat pump, and it’s how a lot of Westwood homes heat and cool. It runs in summer and winter, so it logs more hours than a plain condenser and wears faster. If it blows warm in July, check that the thermostat isn’t set to heat before you call us.',
    },
    {
      q: 'I rent in one of Westwood’s apartment buildings. Who arranges the AC repair?',
      a: 'The owner or manager, almost always, since tenants in Westwood’s apartment buildings rarely control the equipment. Check the thermostat and breaker, then report the problem in writing. If the manager books us, you learn what broke and the owner receives the quote. We fix air conditioners, not leases.',
    },
  ],
  overrides: {
    ctaLine: 'Westwood AC repair from Harrison Avenue to Werk Road',
    band1Heading: 'Common AC Problems in Westwood Homes',
    commonSituations: [
      'A heat pump in an all-electric apartment worn out from running through two seasons',
      'Back bedrooms of a 1950s house staying warm because the ducts were sized for heat',
      'Water pooling under a closet air handler in a mid-size apartment building',
      'A coil sitting on a 1960s gas furnace icing over when the filter goes unchanged',
    ],
    proseSections: [
      {
        title: 'Signs Your AC Needs Repair, and When It Doesn’t',
        body: 'Rule out the free fixes before paying for a visit. Replace a choked filter, set the thermostat below room temperature in cool mode, and reset a tripped breaker once. Heat pump owners should make sure the system isn’t sitting in heat or emergency heat. If cool air returns, you can skip us. Tenants should go no further and notify the landlord. It’s time for a technician when ice grips the larger copper line outside or the breaker trips again right away. Our technician works out the fault, shows you the evidence and quotes a single flat rate, and the repair waits for your approval.',
      },
      {
        title: 'Repair or Replace a Mid-Century AC in Westwood?',
        body: 'A 1950s house in Westwood may be on its third condenser, so ignore the house’s age and read the equipment label. Below roughly 12 years, one bad part such as a capacitor gets repaired, and above that, a dead compressor or leaky coil usually justifies new equipment. Much of Westwood went up between the 1950s and the 1970s, so the ducts often predate the cooling and should be measured before a new system is sized. The permit depends on the address: most sit inside Cincinnati, but some near Werk Road fall outside city limits, so we confirm which office permits your replacement. A worn heat pump also lifts Duke Energy Ohio bills all winter, which weighs on the decision for an older unit.',
      },
    ],
    whyTitle: 'Why Westwood Homeowners and Landlords Call Us',
    whyParagraph:
      'Westwood pairs owner-occupied houses with thousands of rented apartments, and our licensed, background-checked technicians handle both. Every repair carries one flat price that you or the owner signs off on first, without overtime.',
    sharedFaqs: [
      {
        q: 'How much is AC repair in Westwood?',
        a: 'The number depends on the fault, which we find first. Clearing a drain on an apartment air handler is a small job, while a compressor on an aging condenser is a big one. You approve a single flat figure before we start, weekend calls included at the same rate. For rentals, the owner signs.',
      },
      {
        q: 'Is it worth repairing an old AC or heat pump in Westwood?',
        a: 'Repair it if the unit is under roughly 12 years and one component quit. Replace it if the compressor is gone or it needs work every summer. A heat pump warms the house too, so think about winter reliability before patching an old one. On mid-century houses, check the ducts before choosing a size.',
      },
      {
        q: 'What makes a Westwood AC blow warm air?',
        a: 'Thermostat mode and the breaker come first. On a heat pump, a reversing valve that won’t shift back to cooling can send warm air through the vents in July. After that, the usual suspects are a dead capacitor or refrigerant lost through a leak, and refrigerant work belongs to a licensed technician.',
      },
    ],
  },
};
