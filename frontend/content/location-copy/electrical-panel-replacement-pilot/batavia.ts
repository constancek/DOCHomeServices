import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const batavia: LocationServiceCopy = {
  localParagraph:
    'In Batavia, about a third of homes were built in 1939 or earlier and another quarter in the 1940s and 50s, Census figures show. Some of the oldest still have fuses, and many mid-century houses kept a first breaker panel that predates central air. We start at the meter base and go through the panel, its breakers and their wiring. If one breaker is the culprit, we fix it; if not, a new panel’s price is set before the old one comes off the wall.',
  emergencyParagraph:
    'If a leak or East Fork floodwater reaches the panel, stay away from it. Call the same day for burning smells, heat, buzzing, sparks, scorching or a breaker that drops each time it’s reset. Turn a breaker off only if you’re dry and it isn’t hot. Smoke or fire means getting out and calling 911. Weekends are no different.',
  commonIntro:
    'In the older village streets and the apartment buildings around Batavia, these are what usually bring us out:',
  localFaqs: [
    {
      q: 'Who issues the electrical permit for a new panel in Batavia?',
      a: 'Clermont County Building Inspection handles permits for the village from its Permit Central office, and we file the electrical permit there for you. The county also inspects the finished work. We set up that inspection and meet the inspector when they come, so you don’t have to take time off for it.',
    },
    {
      q: 'What should I do about a tenant’s flickering lights in Batavia?',
      a: 'Book a check soon, since flicker can come from a connection heating up inside the panel. As the owner, that call is yours: ORC 5321.04 (A)(4) makes Ohio landlords responsible for supplied electrical fixtures being safe and working. We replace panels, not leases, and you’ll get a flat price for the fix, whether it’s one breaker or a whole panel.',
    },
  ],
  overrides: {
    ctaLine: 'New electrical panels for village houses and apartments in Batavia',
    band1Heading: 'Signs a Home in Batavia Needs a New Electrical Panel',
    commonSituations: [
      'A fuse box still serving a village house built before 1940',
      'A breaker panel from the 1950s that gives out when the air conditioning and oven share an evening',
      'Lights in an apartment that dim as the furnace blower or dryer starts',
      'Buzzing from the panel or a breaker that feels warm to the touch',
    ],
    proseSections: [
      {
        title: 'Benefits of a New Electrical Panel for Homes in Batavia',
        body: 'Swapping an old panel in Batavia for a new one gives the house room for central air, an electric range, a heat pump in place of an oil furnace or an EV charger, each on its own breaker. With the load spread across proper circuits, the lights stop dipping when the dryer runs. Fuses give way to breakers, and every circuit is labeled so anyone can find the kitchen or the furnace quickly. For landlords with units in the apartment buildings, those changes add up to fewer tenant calls. And when a house goes on the market, buyers’ home inspectors check panels closely, so a new one is one fewer item for them to write up.',
      },
      {
        title: 'Electrical Panel Repair or Replacement in Batavia',
        body: 'A house built in 1925 can have a perfectly good panel, and one built in 2010 can need a new one, so we go by what we find. When it’s a single dead breaker, a terminal that worked loose and browned, or one bad circuit, we repair only that. A fuse panel, a box with no spaces for circuits the house needs, scorching or heat damage, or a model nobody makes breakers for gets replaced. Both prices are on the quote, and you choose between them. If power has dropped somewhere before you call, reset the tripped breaker and see if it holds, and press reset on the GFCI outlets in your kitchen, bathroom, garage and outside.',
      },
      {
        title: 'Sizing and Permits for a New Electrical Panel in Batavia',
        body: 'Sizing comes from a count of what the house runs today plus what’s planned, maybe a heat pump to retire an oil furnace or a car charger. The old panel’s rating isn’t the guide. When the meter base or service line also needs work, the scope grows and the quote shows it. Duke Energy Ohio handles the disconnect and reconnect, and we arrange the permit and the final inspection.',
      },
    ],
    whyTitle: 'Why Homeowners and Landlords in Batavia Choose Us for Electrical Panel Replacement',
    whyParagraph:
      'From fuse boxes in old village houses to unit panels in apartment buildings, we replace panels all over Batavia. Every electrician is licensed and insured and passes a background check and drug test, and you okay the flat price first.',
    sharedFaqs: [
      {
        q: 'What’s the price of replacing an electrical panel in Batavia?',
        a: 'You get one flat price after the check, covering the panel, the amount of service the house should have, any meter base replacement and the permit. Swapping a fuse box in an old village house prices differently from upgrading a newer panel, which is why we look first. Nothing is disconnected until you approve.',
      },
      {
        q: 'When does an electrical panel in Batavia need replacing?',
        a: 'A panel needs replacing when it still uses fuses, when breakers trip with normal use, when the lights dim as the furnace or a big appliance starts, or when you smell burning or feel heat at the panel. It also needs replacing if there’s no room left for the circuits you want. One breaker that keeps tripping by itself is a different matter, and that is usually fixed without replacing the whole panel.',
      },
      {
        q: 'Is a panel replacement something I can do myself?',
        a: 'Not a good idea. With the main off, the service conductors are still energized from the meter side, and a slip there can kill. The utility has to pull the service, and a permit and inspection are part of the job. Hire a licensed electrician.',
      },
    ],
  },
};
