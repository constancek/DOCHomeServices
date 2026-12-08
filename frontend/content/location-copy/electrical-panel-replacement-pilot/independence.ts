import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const independence: LocationServiceCopy = {
  localParagraph:
    'In Independence, most panel calls come from houses that are fairly new but full. About half the homes went up in 2000 or later, Census figures show, and close to half heat with electricity. Add a car charger, a hot tub or a gas-to-heat-pump switch, and a builder’s panel sized for the original house runs short. The older end of town is different, since a few farmhouses along Madison Pike may still have fuses. In either kind of house, we test every breaker and look at the feeder and meter base before quoting, and if a single breaker fixes it, that’s what we quote.',
  emergencyParagraph:
    'Don’t wait on a panel that smells like melted plastic, runs hot, hums, sparks or shows streaks, or on a breaker that snaps off after a reset. If the panel is soaked, stay clear of it entirely. Otherwise, flip that breaker only if you’re dry and away from heat, and if there’s smoke, get everybody out and call 911. We come same day on most calls.',
  commonIntro:
    'Even a fairly new house can outgrow its panel once a family adds a few big loads. Owners here tend to notice one of these first:',
  localFaqs: [
    {
      q: 'Does putting in an EV charger mean a panel upgrade in Independence?',
      a: 'Not necessarily. When the panel has open spaces and spare capacity, the charger simply gets its own circuit. When it’s packed or near its limit, we show you the load math and quote the upgrade beside the cheaper path, so you can weigh them side by side.',
    },
    {
      q: 'My house in Independence heats with electricity. Does that change what panel I need?',
      a: 'It matters a lot. Electric backup heat on a heat pump is among the heaviest loads a house has, and on a frigid night it can run alongside the dryer, the oven and the water heater. We tally those during the check so the replacement won’t trip in January.',
    },
  ],
  overrides: {
    ctaLine: 'Panel upgrades for growing households in Independence',
    band1Heading: 'Signs a Home in Independence Needs a New Electrical Panel',
    commonSituations: [
      'Backup heat and the dryer tripping the main on the same frosty evening',
      'A builder-grade panel with no spaces left once a charger goes in the garage',
      'Kitchen lights flickering each time the hot tub heater cycles',
      'A fuse box, or a warm, buzzing panel, in one of the farmhouses on Madison Pike',
    ],
    proseSections: [
      {
        title: 'Benefits of a New Electrical Panel for Homes in Independence',
        body: 'For most owners here, the payoff is headroom. Spare capacity lets you add a car charger, a hot tub, a finished lower level or a switch from gas to a heat pump, and two big loads can overlap without the lights dropping. In older houses near the historic core, the new panel also trades fuses for breakers. Smaller details help as well, since a typed circuit list on the new door saves a flashlight search during the next outage. And when you sell, the buyer’s home inspector will pop that cover, so a tidy, current panel tends to come up less in the report.',
      },
      {
        title: 'Electrical Panel Repair or Replacement in Independence',
        body: 'In a house built since 2000 the panel is usually sound, and the culprit tends to be one worn breaker or a terminal that worked loose, so we repair that and you keep the panel. A new one makes sense for a fuse box, a panel already crammed with circuits still to come, charring or heat damage, or equipment so dated the parts are gone. We quote both ways and you pick. Before calling, two quick checks are worth making. A breaker that resets and stays on likely tripped from a one-time overload, and a dead bath or garage outlet may just need its GFCI pushed, since one GFCI often feeds several.',
      },
      {
        title: 'Sizing and Permits for a New Electrical Panel in Independence',
        body: 'We size from what the house pulls today plus what you expect to add, like a second car charger or a basement bar, never from whatever the builder installed. If the meter base or service line can’t carry more, the scope changes, and you hear it before the quote. On the day of the swap, the electric utility shuts off and restores the service, while filing the permit and booking the final inspection fall to us.',
      },
    ],
    whyTitle: 'Why Homeowners in Independence Choose Us for Electrical Panel Replacement',
    whyParagraph:
      'Newer houses that have simply run out of panel space are familiar work for us around Kenton County. Our electricians are licensed, insured and background-checked, and you approve a flat price first. We’ve been family owned since 1993.',
    sharedFaqs: [
      {
        q: 'What does panel replacement cost in Independence?',
        a: 'We quote a flat rate once we’ve opened the panel. The number turns on the panel, how much service the house needs, whether the meter base has to be replaced and the permit. Adding capacity for a charger prices differently from a straight swap, and the figure holds on Saturdays and Sundays.',
      },
      {
        q: 'What are the signs my panel in Independence needs replacing?',
        a: 'Constant trips, lights that dip as the heat pump starts, a hot-plastic odor, a humming or warm cover and dark marks around a breaker are the big ones. A panel with no room for a load you want counts too, and so does a fuse box in an older house near the pikes.',
      },
      {
        q: 'Why shouldn’t I swap the panel myself?',
        a: 'The conductors coming in from the meter stay energized even with the main switched off, and only the utility can cut them. There’s a permit and an inspection to pass as well. This is work for a licensed electrician, not a weekend project learned from a video.',
      },
    ],
  },
};
