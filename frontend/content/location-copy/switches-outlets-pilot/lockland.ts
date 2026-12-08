import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const lockland: LocationServiceCopy = {
  localParagraph:
    'The usual outlet complaint in Lockland is a room with nowhere left to plug in. Going by Census count, the typical house dates from 1944 and close to half are older than 1940, from an era when one kitchen outlet ran a radio and a toaster. Now strips get plugged into strips, and some outlets still lack a ground. An electrician checks the outlet, its circuit and your breaker box first. If a reset is the whole fix, we say so, and you approve a price before work begins.',
  emergencyParagraph:
    'Some faults won’t keep until Monday. A blackened or smoking outlet, a switch you can’t comfortably touch, or a cover plate that shocked you gets a same-day visit on most calls, weekends included. Kill its breaker if the panel is dry and easy to reach. If you see smoke or flame, get everyone outside and phone 911.',
  commonIntro: 'Around the old canal locks of Lockland, four outlet and switch calls outnumber the rest:',
  localFaqs: [
    {
      q: 'Can you add outlets to an older house in Lockland without tearing up the walls?',
      a: 'Usually, yes. We fish new cable down from the attic or up from the basement and keep the openings small, then fit the new boxes neatly. Before any of that, we check that the circuit and the panel can carry the extra outlets, so the new ones don’t just move an overload to another wall.',
    },
    {
      q: 'I rent in Lockland and an outlet has stopped working. Who should I call?',
      a: 'Start with the landlord. Ohio law, in ORC 5321.04 (A)(4), makes the owner keep any electrical fixture they supplied in good and safe working order, so they schedule the electrician. Meanwhile, nothing stops you pressing a GFCI reset or switching a tripped breaker back on. We deal with wiring, not tenancy disputes.',
    },
  ],
  overrides: {
    ctaLine: 'Outlet and switch repair for pre-war houses in Lockland',
    band1Heading: 'Common Outlet and Switch Problems We Fix in Lockland',
    commonSituations: [
      'A pre-war kitchen running the toaster and microwave off one power strip',
      'An outlet so worn it lets the plug fall out, or gone brown around the slots',
      'A wall switch that buzzes when it’s on or makes the ceiling light flicker',
      'A bedroom breaker that gives up when the space heater meets the vacuum cleaner',
    ],
    proseSections: [
      {
        title: 'GFCI and USB Outlet Upgrades in Lockland',
        body: 'Think of a GFCI as a meter reading both directions at once. It notes how much electricity flows out to the toaster or hair dryer and how much flows home, and the moment those readings split, it assumes the missing share is going through somebody and shuts the outlet. Moisture on its own never trips it; moisture just gives electricity a path to stray. Garages, basements, kitchens, baths and outdoor walls all need GFCI protection under code, and in Lockland, the pre-war basement and the back porch are where we find it missing most. While we’re adding GFCIs, USB outlets are a handy extra at a bedside or counter where phones charge.',
      },
      {
        title: 'Checks to Try Before Calling About an Outlet in Lockland',
        body: 'Plenty of outlets that seem broken in Lockland are only cut off by a GFCI somewhere else. Check the bathroom, basement, garage and outside walls for one with a reset button, and push it. If nothing changes, open your breaker box and look for a handle flipped off or stuck between positions. Try the wall switches near the dead outlet too, since older houses often wired one to it. When any of those works, keep your money. Swapping in a smart switch or USB outlet won’t help here either, because a new device is a nice extra but doesn’t fix a fault. Warmth, buzzing, scorch marks, sparks, or a breaker that won’t stay on mean it’s our job.',
      },
      {
        title: 'When an Outlet Job Points to Panel or Wiring Work in Lockland',
        body: 'A house from the 1940s or earlier may have a breaker box with every slot spoken for and cable never sized for today’s electronics. We find out before adding anything. If that’s the case, Electrical Panel Replacement or Home Rewiring shows on the quote as a separate item from the outlets, and you choose what to do. The work meets code, and any permit and inspection the job needs is ours to arrange.',
      },
    ],
    whyTitle: 'Why Homeowners and Landlords in Lockland Choose Us for Switches and Outlets',
    whyParagraph:
      'Nothing gets replaced until a licensed electrician has tested it. If a reset or one new outlet would do, we tell you so. Everything we put in is properly grounded, meets code and has a price you’ve approved.',
    sharedFaqs: [
      {
        q: 'How much does outlet or switch work cost in Lockland?',
        a: 'You get a single flat price after testing, and nothing happens until you say yes. More devices raise it, GFCI and USB outlets cost more than plain ones, and old wiring or a crowded breaker box adds work. You can pay over time through our financing, and weekend visits carry no overtime charge.',
      },
      {
        q: 'What is a GFCI actually measuring in a pre-war kitchen in Lockland?',
        a: 'It measures the electricity leaving on one conductor against what returns on the other. If those drift apart, current is slipping out another way, perhaps through someone at the sink, and the device trips at once. It never senses water as such. In a pre-war kitchen with no ground at the counter, that comparison is a real gain in safety.',
      },
      {
        q: 'Can I replace an outlet myself in Lockland, or do I need an electrician?',
        a: 'Swapping the device looks simple, but the real job is the circuit behind it, whether it’s grounded, and whether the result meets code. A loose connection can heat up inside the wall long after the cover plate goes back on. We send a licensed electrician who checks all of it before closing up.',
      },
    ],
  },
};
