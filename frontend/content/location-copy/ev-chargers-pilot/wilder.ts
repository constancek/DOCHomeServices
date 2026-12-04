import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const wilder: LocationServiceCopy = {
  localParagraph:
    'In Wilder, more than half the housing is in buildings of five or more units, Census figures show, and yet most households own, which usually means condos. The association then rules on where a charger goes and how it’s fed. The detached houses are mostly 1980s and 1990s builds whose panels tend to have room or can work with load management, though electric heat is the norm here and that load counts against the panel too. Our electrician reads the panel, totals the load, mentions it if Level 1 would serve, and prices the job before a wire moves.',
  commonIntro:
    'Condo owners and householders in Wilder tend to reach us for one of these reasons.',
  localFaqs: [
    {
      q: 'Can I add a charger at my condo parking space in Wilder?',
      a: 'Often, once the association approves it in writing. The board decides whether a charger may go in a shared lot or garage and which panel or meter supplies it. With that approval in hand, we trace the panel that would serve your space, run the load calculation and give a flat price.',
    },
    {
      q: 'My house in Wilder heats with electricity. Can the panel still handle a charger?',
      a: 'Resistance heat and heat pumps are among the heaviest loads in a house, so the calculation counts them on the coldest night. Room left over means a circuit of its own for the charger. No room usually points to a device that eases charging back while the heat runs, which often costs less than a service upgrade.',
    },
  ],
  overrides: {
    ctaLine: 'Home and condo EV chargers for owners in Wilder',
    band1Heading: 'When an Apartment or Home in Wilder Needs an EV Charger',
    commonSituations: [
      'A condo association that has signed off on a charger for an assigned space',
      'Electric heat and a new charger about to share one modest panel',
      'A work commute that a 120-volt cord can’t recover between evening and morning',
      'Wanting to skip public stations and charge on your own schedule',
    ],
    proseSections: [
      {
        title: 'Benefits of a Home EV Charger in Wilder',
        body: 'A condo or house in Wilder with Level 2 charging gets range back far sooner than a wall outlet would manage, so the car is tied up less and ready earlier. Faster charging also puts the timing in your hands: you choose the hours, overnight or whenever suits, and the hunt for a free public plug ends. Charging at home changes the cost too, since electricity bought at your own meter generally undercuts public charging, and many utilities sell off-peak power cheaper, so ask yours. The installation matters as much as the charger. Professional work matches breaker, wire and ground to the charger, so nothing runs hot or leans on the panel. And if you plan to sell one day, buyers do ask whether a charger comes with the place.',
      },
      {
        title: 'Level 1 or Level 2 EV Charging in Wilder',
        body: 'For a car that mostly sits in a parking space in Wilder and covers short distances, the Level 1 cord on an ordinary 120-volt outlet may be plenty, and we’ll say so. It’s slow, though, gaining just a few miles of range for every hour, so commuters and two-EV households usually go to Level 2 on a dedicated 240-volt circuit. If you stay on Level 1, two things are worth checking first: learn whether the outlet you use also feeds lights or other rooms, and plug the cord straight into a tight, cool outlet, never an extension cord. Parking matters as well, since a car without an assigned space, or one kept at the curb, rarely suits a home charger.',
      },
      {
        title: 'Panel Capacity and Permits for an EV Charger in Wilder',
        body: 'In Wilder, whether the home is a condo building or a 1990s house, the load calculation decides how the charger goes in. If the panel has capacity, the charger is wired on its own, typically on a 40 to 60 amp breaker depending on the unit. If it doesn’t, we price a load controller that holds charging back at busy times next to a bigger panel or service, and a service upgrade means working with Duke Energy Kentucky. In every case we pull the permit and arrange the inspection.',
      },
    ],
    whyTitle: 'Why Homeowners and Condo Owners in Wilder Choose Us for EV Charger Installation',
    whyParagraph:
      'Licensed electricians do the load calculation before any recommendation, so you know early if an upgrade or load management is needed. Condo or house, the charger is installed to code, at a price settled before work begins.',
    sharedFaqs: [
      {
        q: 'How is the price of an EV charger worked out in Wilder?',
        a: 'Expect one flat rate, set once we’ve studied the panel. The charger, the length of wire out to your space, which in a condo building can be considerable, and any panel work all shape it. Financing is available, and nothing starts until you approve the number.',
      },
      {
        q: 'How long does a home EV charger installation take in Wilder?',
        a: 'Most jobs take several hours, including testing the charger with the car. A panel upgrade, a load-management device or a long run through a condo building stretches that. We set out the timeline before we begin, so nothing about the schedule surprises you.',
      },
      {
        q: 'Can I put in my own Level 2 charger in Wilder?',
        a: 'Better not. Sizing that circuit against the panel takes a load calculation, and the job still needs a permit plus a sign-off from the inspector. Loose terminals, thin wire or a poor ground are what make chargers overheat, and a licensed electrician gets each of those right the first time.',
      },
    ],
  },
};
