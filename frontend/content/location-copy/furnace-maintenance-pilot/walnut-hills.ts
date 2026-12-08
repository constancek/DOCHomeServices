import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const walnutHills: LocationServiceCopy = {
  localParagraph:
    'Landlords and building managers book nearly every furnace visit we make in Walnut Hills. Census figures show 78.6% of homes rented and 48.3% built in 1939 or earlier, so the work splits between old houses with a basement furnace on an old chimney and apartment buildings where each unit has a closet furnace or shares a central system. Electricity is the most common heating fuel, which also covers heat pumps and baseboard. Prices are agreed before work, and units that need nothing are left alone.',
  commonIntro:
    'Near Peebles’ Corner and across the larger buildings, owners in Walnut Hills tend to book after:',
  localFaqs: [
    {
      q: 'I rent in Walnut Hills and my furnace sounds rough. Can I call you myself?',
      a: 'Put it in writing to your landlord or manager, because they own the furnace and they are the ones who schedule us. Cincinnati’s 70F rental heat rule also falls on the owner, and we service furnaces, not leases. In buildings run on one central system, management handles everything, so a tenant report to them is the right first step.',
    },
    {
      q: 'We manage a building in Walnut Hills with dozens of closet furnaces. How does a fall round work?',
      a: 'We set a date with you, you give tenants notice, and we go unit to unit with the same checklist. You get one quote for the round and a short report per apartment. Repairs we find are priced individually, and none go ahead until you approve them.',
    },
  ],
  overrides: {
    ctaLine: 'Fall furnace service rounds for apartment owners in Walnut Hills',
    band1Heading: 'Signs a Furnace in Walnut Hills Is Due for Maintenance',
    commonSituations: [
      'Tenants on several floors reporting a burning smell a week into the heating season',
      'A building changing hands with no furnace records for any apartment',
      'A hallway closet unit cycling in short bursts all evening',
      'An old house split into units with one basement furnace nobody has opened',
    ],
    proseSections: [
      {
        title: 'What Furnace Maintenance Includes in Walnut Hills',
        body: 'In the larger buildings near Peebles’ Corner, we go door to door. Each closet unit loses its old filter for a new one, has the blower wheel cleaned and the motor checked, and gets its thermostat, wiring and control board put through a heat call. The limit switch, flame sensor and pressure switch must each trip as designed. Electric units add element and sequencer readings. Gas units add the burners, igniter and flame, a crack inspection on the heat exchanger and the vent run, which in pre-1940 houses ends in an old chimney. A full heating cycle closes each unit. Repairs carry a price and wait for the owner.',
      },
      {
        title: 'When Furnace Maintenance Is Worth It, and When It Isn’t',
        body: 'An owner gets real value from a fall round when the units have never been logged, when the building just changed hands, when residents report scorched-dust odor well after the first warm-up, when a closet starts clanking or whining, or when run times get choppy. One planned day costs less hassle than a winter of single calls. A furnace that was properly serviced within the year and runs normally can be left out of the round. Some problems belong to other services: a unit blowing cold needs Furnace Repair, heat pump and boiler units book those services, and if we’ve found a cracked heat exchanger, set that money aside for replacement.',
      },
      {
        title: 'Gas and Electric Furnace Maintenance in Walnut Hills',
        body: 'Most homes in Walnut Hills heat with electricity, so an electric furnace visit is common, with the heating elements and sequencers tested, the wiring checked and airflow measured at the registers. Not every electric unit is a furnace, though, and heat pumps and baseboard heat need other service, so we confirm what you have before we start. Gas furnaces, found mostly in the older houses, get their burners, igniter, flame sensor, gas connection, heat exchanger and venting checked.',
      },
    ],
    whyTitle: 'Why Landlords and Residents in Walnut Hills Book Furnace Maintenance With Us',
    whyParagraph:
      'Most of our furnace days in Walnut Hills are spent in apartment closets, shared central systems and pre-war cellars, and every technician we send into them is licensed, insured, background-checked and drug-tested. Owners sign off on a flat price before work begins.',
    sharedFaqs: [
      {
        q: 'How are furnace tune-ups priced for rental buildings in Walnut Hills?',
        a: 'One flat figure per unit, stated up front. Electric or gas and how hard the closet is to work in move that figure, and the whole building can share a single quote. Failing parts are itemized unit by unit for the owner’s approval, and weekend rounds carry no overtime fees.',
      },
      {
        q: 'Is a yearly round enough for the furnaces in our building?',
        a: 'Once a year, in early fall. National Weather Service records put the normal first freeze close to October 25, so a September round has every apartment checked before tenants switch the heat on for real.',
      },
      {
        q: 'Which furnace tasks can a building handyman take on?',
        a: 'A building handyman can change filters when they look dirty, keep registers and returns open, put new batteries in the thermostat and keep the closet around the furnace clear. The burner compartment and the gas valve are another matter: nobody without a license should open or touch them, so leave those to us.',
      },
    ],
  },
};
