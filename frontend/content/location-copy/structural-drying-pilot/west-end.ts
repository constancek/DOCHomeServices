import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const westEnd: LocationServiceCopy = {
  localParagraph:
    'The West End holds some of the oldest housing in Cincinnati alongside some of the newest, from Italianate rowhouses in Betts-Longworth to apartment buildings and townhouses built since the 1990s, and close to nine in ten homes are rented. That mix means a drying job can involve old joists and original wood in a rowhouse one day and drywall and plywood in a newer building the next, and in most cases an owner or manager books the work while a tenant is the first to spot the wet ceiling or the soft spot in the floor. Whoever books it gets the price before anything comes through the door.',
  emergencyParagraph:
    'Old joists and subfloor in a rowhouse, or the floor between two apartments, won’t dry while a building stays shut, and each extra day makes a heaved floor or a smelly ceiling stain likelier. If water reached outlets or light fixtures, keep everyone out of that room until its breaker is off, and nobody should wade through water to the panel. We usually roll into the West End the day you phone, weekends included.',
  commonIntro:
    'In the rowhouses and apartment buildings of the West End, water left over from the cleanup usually ends up in one of these four places.',
  localFaqs: [
    {
      q: 'Do the old rowhouses in the West End dry differently from newer buildings?',
      a: 'They do, since old joists, original floorboards and any plaster give up water slowly and can split or cup if pushed too fast, so we dry them more gently and read them more often than we would drywall and plywood. A rowhouse also shares walls with the houses on either side, so we check the party walls for water that crossed over.',
    },
    {
      q: 'What should a tenant in the West End do after water comes through the ceiling?',
      a: 'Tell the landlord or manager in writing which rooms are wet, whether the water came from the unit above and whether it touched outlets or lights, and keep a dated copy. ORC 5321.04 (A)(2) makes an Ohio landlord keep a rental fit and habitable, so the owner books the drying, and once our equipment is in place, keeping it switched on is the biggest help a tenant can give.',
    },
  ],
  overrides: {
    ctaLine: 'Rowhouse joists and apartment ceilings in the West End dried to readings that hold',
    band1Heading: 'Where Homes and Apartments in the West End Need Structural Drying',
    commonSituations: [
      'Joists and floorboards in an older rowhouse',
      'A party wall shared with the rowhouse next door',
      'Ceiling drywall beneath an upstairs apartment bathroom',
      'Cabinet bases next to a kitchen supply line in a newer unit',
    ],
    proseSections: [
      {
        title: 'How Structural Drying Works in the West End',
        body: 'Water in the West End rarely respects property lines, because a rowhouse in Betts-Longworth shares party walls with its neighbors and a newer apartment building stacks bathrooms directly over one another, so our first pass with the meter, plus a thermal camera when the trail fades, covers the adjoining rooms and sometimes the house next door. Sealed bays get a few small openings near the floor so the framing can breathe, then air movers coax the water out of joists and boards while a dehumidifier collects whatever rises. Every visit repeats the readings at points we chalk at the start, and once they settle the owner gets the log and we clear out, charging what we quoted before the first case came off the truck.',
      },
      {
        title: 'Structural Drying Below the Surface in the West End',
        body: 'Old subfloor boards and aged joists in a rowhouse in the West End soak up a leak like a sponge and give it back grudgingly, while in the newer buildings the water climbs drywall behind fresh paint, and a fan from the closet touches neither, since it only dries the face it points at. Skip the deeper drying and the hallway picks up a musty edge that outlasts the new paint. Our air movers pull from inside the wood and wallboard, the dehumidifier grabs that vapor before it drifts into the next unit, and both keep running through the night, which is noisy and nudges up the power bill for those days but keeps the water from settling back in.',
      },
      {
        title: 'When Structural Drying Is Finished in the West End',
        body: 'Before we leave a building in the West End, the chalked points in every wet area have to equal the dry reference we took from matching wood or wall in an untouched room, and they have to stay there across consecutive visits. Three to five days handles most homes, though old timber and plaster drag it out, and soaked pad, wet insulation and anything dirty water touched are removed while drywall that met only clean water is often kept. The owner or manager gets the log before the final machine leaves.',
      },
    ],
    whyTitle: 'Why Landlords and Renters in the West End Call Us for Structural Drying',
    whyParagraph:
      'Fans parked in a corner tell you nothing about the joists, and it is easy to run them a few days and declare a building dry. In the West End we set up on the first visit, re-read the chalked points each time and share the figures before anything is switched off.',
    sharedFaqs: [
      {
        q: 'How long does drying take in an old rowhouse or apartment?',
        a: 'A rowhouse with old timber, a leak that crossed several floors or a muggy week all stretch it, while a fast extraction and a small spill shorten it. We start in the West End on the first visit, since delay only drags the job out, and the readings, not a calendar, tell us when to pack up.',
      },
      {
        q: 'How do you know an old floor is dry?',
        a: 'We take a dry reading from the same kind of wood or wall somewhere the water never got, then measure the chalked wet spots against it on each visit. When they line up and stay lined up the structure is dry, because a reading taken alone says little without dry material of the same kind beside it.',
      },
      {
        q: 'Does the owner get a written drying record?',
        a: 'Yes, the owner or manager who booked the job in the West End receives the dated log, with identical chalked points read on every visit. Insurers like drying on paper, and those figures settle most doubts about whether the work was needed and when it ended, though coverage is the insurer’s decision and a tenant’s renters policy is separate from the owner’s.',
      },
    ],
  },
};
