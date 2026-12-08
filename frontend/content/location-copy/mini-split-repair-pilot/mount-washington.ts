import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const mountWashington: LocationServiceCopy = {
  localParagraph:
    'By Census figures, only 11.4% of the housing in Mount Washington is older than 1940. Most of it went up after World War II and through the 1970s, with furnace ducts laid out for the main floor. That is why a ductless head usually lives in a half-story bedroom under the roof, a basement rec room or a later addition. Renters hold 40.6% of homes, so for apartments and many condos the owner or association signs off. We name the fault and its cost before any tools come out.',
  emergencyParagraph:
    'On about 21 days a year the hill reaches 90F, by National Weather Service counts, and rooms under the roof take the worst of it. If a grandparent, a baby or someone with breathing trouble sleeps in one, call us; we come the same day on most calls, weekends too. If the unit is leaking onto the room below, flip its breaker off while you wait.',
  commonIntro:
    'On this side of town, mini-splits usually cool the rooms the original furnace never kept comfortable, and these problems come up most.',
  localFaqs: [
    {
      q: 'Who pays for a mini-split repair in a rental in Mount Washington?',
      a: 'If the unit came with the apartment, the landlord pays. Ohio law, ORC 5321.04, requires an owner to keep any air conditioning they supply in good and safe working order. Report the problem in writing and keep a copy. We fix mini-splits, not leases. Condo owners should check whether their association covers the equipment.',
    },
    {
      q: 'Can a hillside lot cause mini-split problems in Mount Washington?',
      a: 'Sometimes. On a sloped yard the pad under an outdoor unit can settle or tilt, which strains the copper lines and can kink the drain. We check the pad and the line set on every hillside call, and the extra effort of reaching a unit on a slope is already in the flat price you approve.',
    },
  ],
  overrides: {
    ctaLine: 'Ductless repairs for post-war houses and apartments in Mount Washington',
    band1Heading: 'Common Mini-Split Problems in Mount Washington Homes',
    commonSituations: [
      'A half-story bedroom head that runs flat out while the room stays warm',
      'A basement rec room head with a wet streak running down the wall below it',
      'An outdoor unit on a sloped back yard that has settled and gone silent',
      'A head in an apartment near Beechmont Avenue that blinks and quits after each restart',
    ],
    proseSections: [
      {
        title: 'Signs Your Mini-Split Needs Repair, and When It Doesn’t',
        body: 'A quick round of checks can save the trip. Put new batteries in the remote and confirm the screen says cool, heat or dry, not the fan symbol, since fan mode only moves air around. Power reaches the system through a panel breaker and a disconnect on the wall by the outdoor unit, and both should be on. While you are at the indoor head, its filters come out by hand and rinse under a tap. After an outage, rest the system at the breaker briefly so it can restart cleanly. If none of that helps, or you see a drip, frost on the copper in July, a still outdoor fan or a code that keeps coming back, book us. We check the system, price the repair, get your go-ahead and test every head before we leave.',
      },
      {
        title: 'Repairing or Replacing a Mini-Split in Mount Washington',
        body: 'The house’s age won’t settle this, but the unit’s condition will. A thermistor, an indoor blower, a cracked drain line or a flare joint seeping oil at the head is a repair on a system that’s otherwise healthy, as is a board the maker still ships. A compressor that won’t run, a coil that leaks, parts that have been discontinued or a breakdown every season moves the conversation toward a new system, and we put both numbers in writing. Inside the City of Cincinnati, a replacement needs a mechanical permit from Buildings & Inspections, and we file it.',
      },
    ],
    whyTitle: 'Why Homeowners and Landlords in Mount Washington Choose Us for Mini-Split Repair',
    whyParagraph:
      'From apartment buildings near Beechmont Avenue to post-war streets toward Anderson Township, we repair ductless systems of every age. Technicians are licensed and background-checked, and you agree to a flat price before work begins.',
    sharedFaqs: [
      {
        q: 'How much should I expect to pay for mini-split repair in Mount Washington?',
        a: 'That depends on what has failed and how hard it is to reach. The technician pulls the fault code, tests the part and looks at the climb to an upstairs head or the walk down a sloped yard. You get one flat figure, and you approve it before anything is replaced. Weekends cost the same.',
      },
      {
        q: 'When does it make sense to repair a mini-split in Mount Washington?',
        a: 'Most of the time, when the problem is a single part such as a sensor, a fan motor or a drain pump. A failed compressor, a leaking coil or a part nobody makes any longer is when we write up a replacement next to the repair. On a rental, the owner gets both prices and makes the call.',
      },
      {
        q: 'What makes a mini-split drip or stop cooling?',
        a: 'A head that drips has almost always got a plugged drain line or filters thick with dust. Air that won’t cool can come from the mode setting, dirty filters, or a refrigerant leak we have to track down. Ice on the copper lines means stop running it, turn it off at the panel, and call.',
      },
    ],
  },
};
