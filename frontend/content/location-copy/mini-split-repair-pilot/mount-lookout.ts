import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const mountLookout: LocationServiceCopy = {
  localParagraph:
    'Half the houses in Mount Lookout were standing by 1940, and the median one was built in 1938, according to Census figures. Owners live in three of every four. Gas furnaces heat most of them, so a ductless system is normally an afterthought, added for a finished third floor, a primary suite or a sunporch the old ductwork never cooled. Its copper often drops down the siding to a pad beside the house, so we check the lines outside as well as the head indoors. You’ll know the failed part and a fixed price before anything is opened.',
  emergencyParagraph:
    'The normal July high is 86F, the National Weather Service says, and a 1930s top floor with a silent head gets much warmer than that. Keep a baby, an older parent or someone with asthma out of that room until it cools again, and if the head is leaking into the ceiling below, switch it off. We’re out the same day on most calls, weekends included.',
  commonIntro:
    'Gas heats most homes in Mount Lookout, so the mini-split usually cools just part of the house. Here is what goes wrong with it most.',
  localFaqs: [
    {
      q: 'Can I run my mini-split after flooding in Mount Lookout?',
      a: 'Not if water got to the outdoor unit, its wiring or the disconnect. Fox19 listed Mount Lookout with Hyde Park and Oakley as the East Side neighborhoods hit hardest when the July 2026 storms flooded streets and backed up sewers. Keep the breaker off until we’ve tested the system, since soaked electrical parts can fail badly once powered.',
    },
    {
      q: 'Do I need a permit to repair a mini-split in Mount Lookout?',
      a: 'A repair, such as a fan motor or a cleared drain line, needs no permit. Replacement does. Mount Lookout is inside the city, and Cincinnati’s Department of Buildings & Inspections wants a mechanical permit whenever an air conditioner is installed or replaced, so we pull one before the old unit comes off the wall.',
    },
  ],
  overrides: {
    ctaLine: 'Ductless repairs for older houses in Mount Lookout',
    band1Heading: 'Common Mini-Split Problems in Mount Lookout Homes',
    commonSituations: [
      'A third-floor head that runs from noon to night and never catches up',
      'A drip from the head spotting the hardwood below',
      'An outdoor unit that stood in floodwater during a summer storm',
      'One quiet head on a multi-zone system while the others still run',
    ],
    proseSections: [
      {
        title: 'Signs Your Mini-Split Needs Repair, and When It Doesn’t',
        body: 'Start at the remote, since a weak battery or a fan-only setting accounts for a surprising number of calls. Next, check the panel for a tripped breaker and see that the outdoor disconnect is fully seated. The head’s front lid lifts, the screens slide out, and a rinse in the sink plus a full dry is all they need, and outside, brush leaves off the outdoor coil. After a power cut, a quick off-and-on at the breaker usually brings it back. Drips, frosted lines, a stalled fan or a code that keeps reappearing need us. We trace it, price it and test each head before leaving.',
      },
      {
        title: 'Repairing or Replacing a Mini-Split in Mount Lookout',
        body: 'Judge the mini-split by its own condition, because a 1930s house may well hold a system fitted during a recent attic remodel. On a unit like that, a sensor, a blower gone noisy or a drain pump that quit is a repair, as is a board the maker still sells. A failed compressor, a leaking coil, unobtainable parts, or one zone dying on an aging multi-zone setup is when we add a new-system price to the quote, and the choice between the two is yours. If you replace, the permit is our job, and the old equipment leaves with us.',
      },
    ],
    whyTitle: 'Why Homeowners in Mount Lookout Choose Us for Mini-Split Repair',
    whyParagraph:
      'Old houses here rarely have two rooms laid out alike, and we treat yours on its own terms. Licensed, insured technicians do the work, and the flat price is yours to approve first, with nothing added for weekends.',
    sharedFaqs: [
      {
        q: 'How much is a mini-split repair in Mount Lookout?',
        a: 'Nobody should quote it blind. Once the fault code is read and the bad part confirmed, the part and the effort of reaching a third-floor head or a side-yard unit set one flat figure. You approve it before work starts, and a Saturday visit costs the same as a Monday.',
      },
      {
        q: 'When should I replace a mini-split instead of fixing it?',
        a: 'Replacement earns a look once the compressor is dead, the coil leaks, the part is out of production or repairs keep piling up. A sound system with one bad part usually just needs that part, even in a house where everything else feels dated. You get both prices in writing and decide.',
      },
      {
        q: 'Why is the mini-split dripping or blowing warm air?',
        a: 'A wet wall under the head almost always traces to a plugged condensate drain or dusty filters. Air that comes out warm points to the wrong mode, clogged filters, or a leak or part that has quit. If ice builds on the copper lines, shut it off at the breaker so the coil can thaw, and call us.',
      },
    ],
  },
};
