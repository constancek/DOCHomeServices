import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const northbrook: LocationServiceCopy = {
  localParagraph:
    'Northbrook, in Colerain Township, is mostly single-family houses from the 1960s and 70s, with a median build year of 1970 in Census figures. The ductless heads we repair in them usually sit in a lower-level family room, a garage turned into living space or a sunroom tacked onto the back. More than a third of homes here heat with electricity, so some of those heads carry winter duty as well. We learn the fault from the code and our meter, then you approve a set price.',
  emergencyParagraph:
    'The National Weather Service logs about 21 days a year at 90F or hotter, and on one of those a sunroom with a stopped head turns stifling fast for an aging parent, a newborn or someone with breathing issues. If the head spills water or the breaker keeps popping, cut the power to it and leave it off. Most calls see a technician that day, weekends included.',
  commonIntro:
    'Around Colerain Avenue and Pippin Road, these ductless faults top our list of calls in Northbrook.',
  localFaqs: [
    {
      q: 'The power came back after an outage in Northbrook, but my mini-split won’t restart. Why?',
      a: 'The head’s electronics can lock up when power returns in a few flickers instead of all at once. Duke Energy handles the outage itself, but the reset is on your side of the meter: switch the system off at its breaker, wait a short while, and switch it back on. If the light still blinks a code after that, the board or a sensor may have taken a hit, and that’s a visit.',
    },
    {
      q: 'I rent an apartment in Northbrook. Can I hire you to fix the mini-split?',
      a: 'The owner hires us, since the equipment is theirs. Ohio’s landlord statute, ORC 5321.04, makes owners responsible for keeping supplied air conditioning in good, safe order. Tell the manager in writing and keep a copy. We fix mini-splits, not leases, and we’ll report to whoever books the job.',
    },
  ],
  overrides: {
    ctaLine: 'Ductless repairs for 1960s and 70s homes in Northbrook',
    band1Heading: 'Common Mini-Split Problems in Northbrook Homes',
    commonSituations: [
      'A head in a lower-level family room that leaks after long runs',
      'A sunroom head blinking a code after a summer power flicker',
      'A converted-garage head that heats in winter but quit cooling in June',
      'Weeds and grass clippings packed into the fins of an outdoor unit beside the patio',
    ],
    proseSections: [
      {
        title: 'Signs Your Mini-Split Needs Repair, and When It Doesn’t',
        body: 'Replace the batteries in the wireless controller and set cool, heat or dry, never fan alone. Confirm the breaker is on, then the disconnect hung on the wall beside the condenser. The head’s filters lift out from under its hinged front, so rinse them and let them dry. Pull grass and weeds away from the outdoor unit. After an outage, power the system down at the breaker briefly, then up again. If the room responds after all that, you’re set. A puddle under the head, a code that won’t quit, a silent outdoor fan or lukewarm air is a job for us, and we find the fault, price it and prove the repair works before leaving.',
      },
      {
        title: 'Repairing or Replacing a Mini-Split in Northbrook',
        body: 'The house may date from 1968, but the head on its wall is probably far younger, so we judge it by the unit’s own label and condition. A weeping flare fitting, a blower or condenser fan motor, a failed sensor, a stopped-up drain or pump, and a dirty coil are repair jobs. A compressor that won’t start, a coil leak, a control board no longer sold, or a system with a habit of failing is when replacement gets priced beside the repair, and you decide. In Colerain Township, a replacement goes through our Mini-Split Installation team, which pulls the permit where one is needed.',
      },
    ],
    whyTitle: 'Why Homeowners in Northbrook Choose Us for Mini-Split Repair',
    whyParagraph:
      'We’ve been family owned since 1993 and work across Colerain Township. The technician at your door is licensed, insured, background-checked and drug-tested, and the flat price is agreed before tools come out.',
    sharedFaqs: [
      {
        q: 'What does a typical mini-split repair cost in Northbrook?',
        a: 'There’s no typical figure, because the fault drives it. Once we read the code and confirm which part failed, the price turns on access; a head above a stairway takes more setup than one in a sunroom. You hear one flat number before any work starts and say yes or no.',
      },
      {
        q: 'Is a mini-split from the 2000s worth repairing in Northbrook?',
        a: 'Plenty are worth it, when the trouble is one part. Where the compressor has failed, the coil leaks, parts aren’t made anymore or service calls keep stacking up, a new unit usually makes more sense than pouring money into the old one. Because the answer depends on what we find inside, we set the repair price and the replacement price next to each other for you.',
      },
      {
        q: 'Why does my mini-split leak inside or blow lukewarm air?',
        a: 'Inside leaks usually start with a plugged drain line or a pump that quit, or filters dusty enough to freeze the coil. Lukewarm air points to the wrong controller mode, dirty filters, lost refrigerant or a failed part. Ice on the refrigerant lines in summer means off, then a call to us.',
      },
    ],
  },
};
