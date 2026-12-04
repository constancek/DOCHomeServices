import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const cleves: LocationServiceCopy = {
  localParagraph:
    'Cleves has two kinds of house, and what we look for depends on which one you own. Census figures date 26.0% of homes to 1939 or earlier, and behind newer cover plates, those can keep cloth-covered wiring, outlets with no ground or an old fuse box. The median home in Cleves dates from 1972, and in houses like that the open question is usually panel space for whatever you plan next. Our electrician tests every part of the system, writes it all down and prices any fix before touching it.',
  commonIntro:
    'Cleves homes split between pre-war houses and ones built since the 1970s, and each brings its own usual findings:',
  localFaqs: [
    {
      q: 'Should the wiring be looked at after high water in Cleves?',
      a: 'It should be, wherever water reached a panel, outlet or basement circuit. The National Weather Service expects flooding along Route 50 in Cleves once the Great Miami hits about 32 feet at Miamitown. Leave anything that got wet switched off; we test it before it is used again.',
    },
    {
      q: 'Does a Cleves landlord have a legal duty to keep the wiring safe?',
      a: 'Yes. Under ORC 5321.04 (A)(4), an Ohio landlord must keep any electrical fixtures provided with the rental in good and safe working order. If you rent in Cleves, put the problem to the owner in writing so there is a record, and the owner books us to look at it. Our report then documents what we found in the wiring, which gives both sides the same facts to work from. We inspect wiring, not leases.',
    },
  ],
  overrides: {
    ctaLine: 'Electrical inspections for Cleves houses, pre-war and newer',
    band1Heading: 'Common Electrical Problems We Find in Cleves Homes',
    commonSituations: [
      'Pre-1940 rooms where every outlet takes only two prongs and the panel has no ground',
      'Basement circuits that went under in a Great Miami flood and came back on untested',
      'A panel from the 1970s already full when the owner wants one more circuit',
      'A shed or detached garage fed for years by a stapled extension cord',
    ],
    proseSections: [
      {
        title: 'Signs You Need an Electrical Inspection, and When You Don’t',
        body: 'Plenty of calls in Cleves end with a reset button. When a kitchen or bath outlet quits, walk the house and push reset on every GFCI, outdoor and garage ones too, because one of them may feed the dead outlet. If a breaker tripped once and held after you flipped it back, leave it be, and a dead bulb is just a bulb. Fuse boxes, two-prong outlets all through the house and flicker spread over several circuits are reasons to book. An older house in the village heading to a sale or getting a new hot tub is another, and every inspection ends with a written report.',
      },
      {
        title: 'Inspection, Repair or Rewire in Cleves?',
        body: 'What the electrician finds decides this, more than the year the house went up, because age alone says little here: some 1930s houses were updated long ago, while some 1970s ones have panels stuffed to the last slot. Tightening loose terminals, swapping a weak breaker or adding GFCI outlets counts as repair. An undersized or worn panel moves the job up to a replacement. And when cloth or knob-and-tube wiring runs through most of the walls, a rewire quote sits beside the spot-repair quote so you can compare the two. Whichever way it goes, permitted work also gets an official inspection afterward, which we pull the permit for and arrange.',
      },
    ],
    whyTitle: 'Why Cleves Homeowners Call Us',
    whyParagraph:
      'About three in four Cleves houses are owner-occupied, so most of our inspections there are booked by the people who live in them. The electrician at your door is licensed and insured, has cleared a background check and drug screen, and works only to a price you have signed off.',
    sharedFaqs: [
      {
        q: 'How do you price an inspection for a Cleves house?',
        a: 'One flat figure, given up front. House size and purpose drive it: a small ranch looked over for a sale needs less time than an older two-story being readied for a hot tub. If repairs come out of it, those carry a separate quote.',
      },
      {
        q: 'Which parts of my Cleves electrical system do you check?',
        a: 'We start at the panel and test every breaker or fuse. Then we check grounding and bonding, outlets with their GFCI and AFCI protection, exposed wiring in the basement and attic, and power to the smoke alarms. Your written report lists each item and what condition it’s in.',
      },
      {
        q: 'Is the repair work part of the deal in Cleves?',
        a: 'It isn’t. Hand the report to whichever licensed electrician you trust. If that turns out to be us, every item comes with its own flat price for your approval, and a bigger job like a panel can be financed.',
      },
    ],
  },
};
