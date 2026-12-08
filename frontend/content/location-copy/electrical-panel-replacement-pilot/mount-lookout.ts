import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const mountLookout: LocationServiceCopy = {
  localParagraph:
    'Half the houses in Mount Lookout were standing by 1939, Census figures show, another quarter came in the 1950s and 1960s, and three in four are lived in by their owners. Each era brings its own panel trouble: the prewar ones can hide a fuse box, and the mid-century ones predate central air and electric ranges, so their panels were never set up for that load. We begin at the panel and test each breaker, its feed and the meter base. Some calls end with one breaker or a snugged lug, and when the panel really must go, the price is set before any work starts.',
  emergencyParagraph:
    'If basement water has reached the panel, keep away from it and call. That situation, like a burnt odor, sparks, buzzing, a hot or blackened box, or a breaker that won’t reset, gets a same-day visit on most calls, weekends included. Flip a breaker only when you’re dry and it’s cool, and if there’s smoke, get out and call 911.',
  commonIntro:
    'Owners of the older houses between Mount Lookout Square and the Observatory tend to notice one of these four before calling about the panel.',
  localFaqs: [
    {
      q: 'Should I have the panel checked after basement flooding in Mount Lookout?',
      a: 'Yes, if water touched the panel or the wiring near it, and that includes the July 2026 storms that hit this part of the East Side hard. Until we have seen it, leave it off. We open the box, look for corrosion on the breakers and the bus, check the meter base, and tell you plainly whether a repair will do.',
    },
    {
      q: 'Who inspects a panel replacement in Mount Lookout?',
      a: 'Electrical permits inside Cincinnati, this neighborhood included, are reviewed and inspected by Inspection Bureau, Inc. for the city. We file it, stand with the inspector at the final, and book the Duke Energy Ohio outage, so you approve a price and a date and nothing else.',
    },
  ],
  overrides: {
    ctaLine: 'Breaker panel replacement for prewar and mid-century houses in Mount Lookout',
    band1Heading: 'Signs a Home in Mount Lookout Needs a New Electrical Panel',
    commonSituations: [
      'A fuse box tucked behind the basement stairs of a house finished before 1940',
      'Breakers that started tripping right after a kitchen remodel added an electric range',
      'First-floor lights that dip whenever the central air compressor starts on a July afternoon',
      'Green corrosion or scorch marks inside a panel that sat in floodwater',
    ],
    proseSections: [
      {
        title: 'Benefits of a New Electrical Panel for Homes in Mount Lookout',
        body: 'Three in four houses in Mount Lookout are owner-occupied, so whoever lives with the panel is usually the one paying for it. A new box puts central air, an electric range, an EV charger, a heat pump or a hot tub on dedicated breakers, and switching on the oven stops dimming the dining room. Any leftover fuses get pulled in the same job, and each breaker is labeled in plain words, so tracing a dead bathroom outlet takes a glance rather than an afternoon. That pays off again at sale time, because a buyer’s home inspector will lift the panel cover early in the walk-through, and a new one with a signed inspection reads well.',
      },
      {
        title: 'Electrical Panel Repair or Replacement in Mount Lookout',
        body: 'The verdict comes from opening the box, not from the 1938 median. A breaker gone bad, a lug that’s loose or cooked, or one shorted circuit gets repaired, and the panel stays. Fuses, no room for the circuits the house needs, scorched or heat-warped parts, corrosion left by floodwater, or a panel whose breakers aren’t made now means replacing it. We quote both and let you choose. A dead circuit doesn’t always point to the panel, though, so before calling, reset the tripped breaker and see whether it holds, and press the button on GFCI outlets near the kitchen sink, in baths, in the garage and outdoors, since a single one can shut off several.',
      },
      {
        title: 'Sizing and Permits for a New Electrical Panel in Mount Lookout',
        body: 'We add up the house’s current load and what you plan, whether a car charger, a heat pump or a finished basement, and size the replacement to that total, not to the old box. A worn or too-small meter base or service line widens the job, and you’ll see that in the quote. The utility handles the disconnect and reconnect, and the permit and final inspection come with the job.',
      },
    ],
    whyTitle: 'Why Homeowners in Mount Lookout Choose Us for Electrical Panel Replacement',
    whyParagraph:
      'Old houses with finished basements and tight stairways are routine work for us around Mount Lookout. Every electrician is licensed, insured and background-checked, the flat price comes first, and we make it right or you don’t pay.',
    sharedFaqs: [
      {
        q: 'What does a panel replacement cost in Mount Lookout?',
        a: 'You’ll get a single flat number after the check. The panel, the service capacity the house should have, any meter base replacement and the permit determine it. A swap in an unfinished basement runs less than one behind new drywall. You approve the price first.',
      },
      {
        q: 'Which signs mean my panel in Mount Lookout should be replaced?',
        a: 'The usual signs are breakers dropping often, lights that flicker when a big appliance kicks on, a burnt smell, a fuse box, or central air that seems short on power. After a flood, rust or corrosion inside the box is another reason to replace it. On the other hand, a single trip that resets and holds usually means nothing.',
      },
      {
        q: 'Could I replace the electrical panel myself to save money?',
        a: 'Please don’t try. The incoming service carries high voltage until the utility disconnects it, and the city requires a permit and a final inspection for a panel change. A licensed electrician should do it, and the inspection record helps when the house is sold.',
      },
    ],
  },
};
