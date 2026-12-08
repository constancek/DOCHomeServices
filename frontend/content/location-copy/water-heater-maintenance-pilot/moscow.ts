import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const moscow: LocationServiceCopy = {
  localParagraph:
    'Moscow is a river village of old houses: Census figures show 81.0% of homes went up before 1940. Expect the heater in a low cellar or a back room off the kitchen, a drain spigot seized from neglect, and vent connectors and copper laid by several owners in turn. Few homes here heat with piped gas; on an electric tank we meter the elements and thermostats instead of tuning a burner. A set price comes before we start, and if your tank isn’t worth servicing, we say it.',
  commonIntro:
    'Down by the river in Moscow, a heater that still runs may be hinting at these:',
  localFaqs: [
    {
      q: 'High water reached our cellar in Moscow. Is a tune-up enough now?',
      a: 'No. A heater that stood in Ohio River water needs a repair technician first, and it should stay off until then. Thermostats, wiring and gas controls that were submerged are usually ruined, and sometimes so is the heater. Yearly upkeep picks up again once we’ve cleared it.',
    },
    {
      q: 'I rent a house in Moscow. May I set up the annual service myself?',
      a: 'Write to your landlord; the tank is theirs and so is the booking. ORC 5321.04, Ohio’s landlord duty law, has owners keep provided appliances fit and safe under (A)(4) and supply reasonable hot water under (A)(6). We service water heaters, not leases, so the owner schedules and you open the door.',
    },
  ],
  overrides: {
    ctaLine: 'Annual water heater care for pre-war houses in Moscow',
    band1Heading: 'Signs a Water Heater in Moscow Is Due for Maintenance',
    commonSituations: [
      'A cellar heater beneath a house from before 1940 that’s never been emptied',
      'Crackling as the lower element in an electric unit comes on',
      'A newly bought place on Water Street with nothing on file about the heater',
      'The second bath of the evening going tepid halfway through',
    ],
    proseSections: [
      {
        title: 'What Water Heater Maintenance Includes in Moscow',
        body: 'We empty the tank through a hose and keep flushing until the sludge stops coming. Every water supply carries dissolved minerals; heat makes them drop out, and over time an element or flame ends up heating through a crust on the floor. We pull the anode, a rod meant to corrode first and spare the steel, and quote one if little is left. The relief valve gets a test lift and its outlet pipe a look. Shutoff, supply copper and that stubborn cellar spigot get checked before we turn anything. Electric units here get their elements and thermostats metered. Any part waits for your go-ahead.',
      },
      {
        title: 'When Water Heater Maintenance Is Worth It, and When It Isn’t',
        body: 'A service pays off most on a tank that runs fine yet has never been drained, on a heater in a house you just closed on with no record of its care, or on one where crackling only started this season. It helps far less when the shell is already dripping, because that’s a replacement and flushing does nothing for it, or when the hot water runs orange-tinted or the unit is obviously spent, where we’ll suggest saving the service fee toward its successor. One visit a year is our usual recommendation, and between our visits a handy owner may run off some water from the bottom spigot into a pail.',
      },
      {
        title: 'Tank and Tankless Water Heater Maintenance in Moscow',
        body: 'Storage tanks get the drain and anode check described above. Tankless heaters have no tank to drain, so they get descaling instead: a cleaning solution is pumped round the heat exchanger, then rinsed, and the little screen on the cold inlet is cleared. On either type, gas units get the burner, flue and fittings looked at, and electric units get their elements checked. Swapping to tankless is something to ask about only on replacement day, and we won’t raise it before then.',
      },
    ],
    whyTitle: 'Why Homeowners in Moscow Book Water Heater Maintenance With Us',
    whyParagraph:
      'Old cellars near the Ohio River are most of our work in Moscow. The technicians who go down into them are licensed, insured and background-checked, you approve a flat price first, and the guarantee is plain: if it isn’t right, you don’t pay for it.',
    sharedFaqs: [
      {
        q: 'What does a water heater tune-up run in Moscow?',
        a: 'You get one flat figure before work begins, and it’s shaped by whether the heater is tank or tankless, electric or gas, and how hard it is to reach. Ducking into a low cellar under a house from before 1940 takes longer than stepping into a laundry room, so the route counts. Any replacement parts are priced individually, and you decide on each one.',
      },
      {
        q: 'How frequently should a water heater get serviced?',
        a: 'Yearly is the usual advice for storage and tankless types alike. If crackling or rumbling turns up sooner, call before the year is out; that sound is mineral sludge settling under the water, and it doesn’t go away by itself.',
      },
      {
        q: 'Is draining the water heater something I can do?',
        a: 'Running some water off the bottom spigot into a pail between visits is fine for a handy owner. Call us for the rest: a cellar spigot so old it might not shut again, the burner side of a gas heater, and lifting the relief valve, which can leave a worn one weeping.',
      },
    ],
  },
};
