import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const mason: LocationServiceCopy = {
  localParagraph:
    'In Mason, ductless heads mostly sit alongside central air rather than replace it. Census figures date half the housing to 1990 through 2009, and owners of those houses later put a head in the space the builder’s ducts shortchanged, whether that’s the room above the garage, a basement rec room or a closed-in three-season porch. Townhomes make up about one unit in six, and theirs often hang the condenser off the siding. Before a panel comes off, you know what broke and what fixing it costs.',
  emergencyParagraph:
    'Rooms over garages trap heat in Mason, and the National Weather Service puts about 21 days a year at 90F or hotter. Someone elderly, an infant, or anyone sick or short of breath shouldn’t sleep through that in a room whose mini split has quit. If water reaches the floor or ceiling, or something smells scorched, kill the breaker before anything else. Most calls get a same-day visit, weekends included.',
  commonIntro:
    'Nearly all of these are on heads added after the house was finished, and they’re the calls we take most in Mason.',
  localFaqs: [
    {
      q: 'Does the city need to sign off on a new mini-split in Mason?',
      a: 'Only for a replacement. Mason’s Engineering & Building Department administers most permits for work done in the city, and swapping out the equipment falls under it. Fixing the unit you already own, such as a fan motor or sensor, needs no permit. When it’s a replacement, we file for it ourselves.',
    },
    {
      q: 'Can you work on a condenser hung from the side of my townhome in Mason?',
      a: 'Yes. Plenty of townhomes here mount the outdoor unit on brackets above grade, and the copper runs down the siding behind a cover. We bring ladders that suit the height, inspect the bracket bolts, and look hard at the flare nuts where leaks tend to begin. The repair price comes first.',
    },
  ],
  overrides: {
    ctaLine: 'Fixing add-on ductless heads in houses and townhomes in Mason',
    band1Heading: 'Common Mini-Split Problems in Mason Homes',
    commonSituations: [
      'The head above the garage puffing room-temperature air by mid-afternoon',
      'A rec room head in the basement leaving a wet streak down the drywall',
      'A townhome unit whose blinking light returns every time it’s reset',
      'A bracket-hung condenser that hums while its fan blade sits still',
    ],
    proseSections: [
      {
        title: 'Signs Your Mini-Split Needs Repair, and When It Doesn’t',
        body: 'A little time with the remote saves some owners a visit. New batteries go in first, then check the mode button, since fan mode circulates air without conditioning it. Your panel breaker and the pull-out disconnect near the condenser both need to be on. Behind the hinged front of the head sit the mesh filters, so wash them in the sink and wait until they’re bone dry before putting them back. If the system runs normally after that, you can cancel. Leave the call booked for a dripping head, frost along the copper in July, or a code that reappears, and our technician reads that code, names the fault, prices it, and runs each head afterward.',
      },
      {
        title: 'Repairing or Replacing a Mini-Split in Mason',
        body: 'Check the date on the outdoor unit’s label, because a head added to a house from 1996 may be only a few summers old. On a young system we replace the part that quit, whether that’s a blower motor, a thermistor, a weeping flare nut at the head or a condensate pump that stopped lifting water. A seized compressor, a coil that won’t hold refrigerant, or a board the maker has dropped changes the math, as does one dead zone on a multi-zone setup that keeps needing calls. Both prices go on paper. If you replace, the Engineering & Building Department permit is ours to pull.',
      },
    ],
    whyTitle: 'Why Homeowners in Mason Choose Us for Mini-Split Repair',
    whyParagraph:
      'Our technicians are licensed, insured, background-checked and drug-tested, and they work on add-on ductless systems all over Mason. Pricing is a flat rate you see first, and Saturday or Sunday visits cost no overtime.',
    sharedFaqs: [
      {
        q: 'What will it cost to get my mini-split working again in Mason?',
        a: 'Nobody can quote it honestly before the error code is read and the fault is found. After that, the part involved and how awkward the head and condenser are to reach set a single flat rate. A blocked drain costs far less than a control board. Work begins only after your approval.',
      },
      {
        q: 'When does repairing a mini-split stop making sense in Mason?',
        a: 'When the compressor is gone, the coil leaks, or the same system wants a technician every few weeks. Short of that, a single worn part on a sound unit is usually the cheaper path. We write up both the repair and a replacement so you’re comparing real numbers.',
      },
      {
        q: 'Why would my mini-split leak water or push out warm air?',
        a: 'Water usually means the condensate line is plugged, or a filthy filter let the coil freeze and thaw. Warm air points first to the remote’s mode and the filters, then to a refrigerant leak or a part that has failed. Frost on the copper lines is your cue to shut it down and call.',
      },
    ],
  },
};
