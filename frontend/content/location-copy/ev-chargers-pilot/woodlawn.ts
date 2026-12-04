import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const woodlawn: LocationServiceCopy = {
  localParagraph:
    'Two out of three households in Woodlawn rent, Census figures show, and half the units sit in buildings of five or more, so many charger requests begin with a landlord. The village’s housing is young, its median home built in 1987, and panels that recent usually have space for a 240-volt line or can lean on load management. Electricity heats most homes, and we count that load. The panel and the load math come first, then a straight answer on Level 1, then a fixed price.',
  commonIntro:
    'In the village of Woodlawn, these are the reasons owners, landlords and tenants call about charging.',
  localFaqs: [
    {
      q: 'Can my landlord add a charger for my apartment parking in Woodlawn?',
      a: 'Yes, if the owner agrees to it. A tenant gets written approval first, then the landlord or manager books us and decides anything involving a shared lot. In a managed complex, the office is where to start. We install chargers, not lease terms, so the job comes to us from the owner.',
    },
    {
      q: 'Does a newer house in Woodlawn need a panel upgrade for a charger?',
      a: 'Usually not, but we confirm it with a load calculation instead of guessing from the build date, since many electrically heated houses carry a heavy winter load. If capacity runs short, a device that throttles the charger whenever the heat or dryer is running often costs less than an upgrade.',
    },
  ],
  overrides: {
    ctaLine: 'Level 2 chargers for houses and rental properties in Woodlawn',
    band1Heading: 'When an Apartment or Home in Woodlawn Needs an EV Charger',
    commonSituations: [
      'A landlord fielding a tenant’s request for a charger at a building',
      'A newer house getting its first EV and wanting Level 2 from day one',
      'Electric heat that already keeps the panel busy on cold nights',
      'Getting ready for a second EV before the first car lease runs out',
    ],
    proseSections: [
      {
        title: 'Benefits of a Home EV Charger in Woodlawn',
        body: 'In Woodlawn, a charger at home means a full battery by morning and no more circling for a public station. Level 2 puts range back far sooner than a household outlet does, so a charge stretches further and the car sits tethered less. You also pick the hours, and many utilities discount overnight power, which your utility can explain, so home charging tends to undercut public stations on cost. Correct breaker sizing, wiring and grounding keep the new circuit cool under that nightly load. Owners and landlords get a longer payoff too, since renters and buyers ask about chargers more and more.',
      },
      {
        title: 'Level 1 or Level 2 EV Charging in Woodlawn',
        body: 'In Woodlawn, some drivers can skip us entirely. When trips are short and the car rests close to a working outlet, the trunk cord may keep up despite crawling along at 120 volts. It wins back only a little range each hour, though, so commuters and two-EV households normally want Level 2, wired on its own 240-volt circuit by a professional. If you do rely on the cord, check that nothing else shares its outlet, never use an extension cord, and avoid any outlet that’s loose, old or warm. With only on-street parking, home charging seldom works.',
      },
      {
        title: 'Panel Capacity and Permits for an EV Charger in Woodlawn',
        body: 'In Woodlawn, a 1987 build date can’t settle the question of room, but the load calculation can. If it shows capacity to spare, the charger goes on a dedicated circuit, typically on a 40 to 60 amp breaker depending on the unit. If it shows a shortfall, you get two prices, one for a controller that throttles charging while the heat or dryer runs and one for a bigger panel or service, and you pick. Whichever way it goes, we pull the permit and book the final inspection.',
      },
    ],
    whyTitle: 'Why Homeowners and Landlords in Woodlawn Choose Us for EV Charger Installation',
    whyParagraph:
      'Before any recommendation, a licensed electrician opens the panel and runs the load numbers. You get a straight verdict on upgrade or load management, a charger wired to code, and a price agreed first.',
    sharedFaqs: [
      {
        q: 'How much does a home EV charger installation cost in Woodlawn?',
        a: 'Expect a flat rate once the panel has been checked. It follows the charger, how much wire runs between panel and parking, which can be a lot in an apartment building, and any work the panel needs. Financing is available, and you approve the price before we start.',
      },
      {
        q: 'How long does it take to put in a home charger in Woodlawn?',
        a: 'Plan on several hours for most installs. A panel upgrade or a load controller adds time, as does a long run out to a parking area behind an apartment building. You get the timeline before we start, and tenants hear when the power will be off.',
      },
      {
        q: 'Should I wire my own EV charger in Woodlawn?',
        a: 'No. Sizing the circuit for both charger and panel takes a load calculation, and the work requires a permit plus an inspection. That belongs with a licensed electrician, since a wrongly wired charger is a common source of overheating and burnt outlets.',
      },
    ],
  },
};
