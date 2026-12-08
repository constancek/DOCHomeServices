import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const norwood: LocationServiceCopy = {
  localParagraph:
    'Lighting a house in Norwood usually means working with wiring from its railroad and factory years. Census figures show about two in three homes there predate 1940, and just 17 went up in the 2000s. The streets off Montgomery Road hold plaster-ceilinged houses and two-families wired for one ceiling light per room, often with no ground at the box and no neutral at the switch. Before we change a thing, an electrician opens the box with you watching and puts a price on it.',
  commonIntro:
    'Since so little of the housing is new, the same handful of complaints turns up on street after street in this city.',
  localFaqs: [
    {
      q: 'Why does a new smart switch in my house in Norwood stay dark?',
      a: 'Probably because there is no neutral in the box behind it. Houses from the city’s early decades were wired for plain on and off switches, and many smart switches need that extra wire to stay powered. We can usually bring one to the box and price it before anything is opened up.',
    },
    {
      q: 'Can both units of my two-family in Norwood be relit on one visit?',
      a: 'Yes. We walk each unit’s rooms and boxes together and price them separately, so the upper unit can wait if it needs to. As landlord you carry the duty under ORC 5321.04 (A)(4) for fixtures you supply. Tenants should write to you, and you book us; the lease is your business, the wiring is ours.',
    },
  ],
  overrides: {
    ctaLine: 'Plaster ceilings, old boxes and better light for houses in Norwood',
    band1Heading: 'Signs You Need New Indoor Lighting in Norwood',
    commonSituations: [
      'A two-family unit where every room depends on one ceiling fixture',
      'Kitchen counters along an outside wall that the center light never reaches',
      'A smart switch bought for a pre-war hallway that won’t power on in the old box',
      'Basement stairs down to the laundry that are hard to see after dark',
    ],
    proseSections: [
      {
        title: 'Indoor Lighting for Every Room in Norwood',
        body: 'Most rooms in Norwood were built around one overhead fixture, so the plan works room by room from the busiest first. Kitchens get task light above the counters and sink, often recessed, with the center fixture kept for general light. Living rooms get a layered mix of an overhead source plus accent light where people sit or display things, and halls and stair runs get enough light to see every tread. Bedrooms and baths get fixtures matched to the room’s style, and basements and garages get even LED coverage. If a single light you already have goes out, try a new bulb and flip the wall switch first, since a dead bulb or an off switch is the simplest cause.',
      },
      {
        title: 'Indoor Lighting in Older Wiring in Norwood',
        body: 'Wiring from the city’s first decades sets the limits. An ungrounded ceiling box shortens the list of fixtures it can carry, and a switch box lacking the white neutral leaves a smart switch unpowered. Each has a fix, best caught before you shop. If a room wants a dedicated line from the panel or fresher wiring, the reason and the price come before the tools. Then we plan around how the room is lived in, install, test and finish to today’s code. Norwood runs its own city hall apart from Cincinnati, so we check its rules for your street and pull a permit where one is needed.',
      },
      {
        title: 'Energy-Efficient Indoor Lighting in Norwood',
        body: 'LED fixtures draw less electricity and outlast older bulbs, which suits houses here where the same fixtures have burned inefficient bulbs for generations. Put them where lights stay on all evening, in the kitchen, the front room and a basement used for laundry or storage. Fewer bulb changes over a stairwell is a small, welcome bonus, and so is a two-family where both units share one fixture type.',
      },
    ],
    whyTitle: 'Why Landlords and Homeowners in Norwood Choose Us for Indoor Lighting',
    whyParagraph:
      'In Norwood, we start by testing the ceiling box for a ground, since the housing is old. A licensed electrician lays out light by how each room is used, wires it to current code and fixes the price first.',
    sharedFaqs: [
      {
        q: 'What goes into the price of indoor lighting in Norwood?',
        a: 'Price tracks the fixtures, how the old boxes have held up, any dedicated line or new runs of cable, and how many rooms you want done. We walk the house, then write one fixed figure for you to accept before a screwdriver comes out. Homeowners who qualify may finance it.',
      },
      {
        q: 'How do you decide what light each room in an old house gets?',
        a: 'We go by the job the room does. Prep work in a kitchen needs strong task light, a front room needs layered ambient and accent light, and a basement or garage needs even coverage with no dim patches. We draw those into one custom layout for the house.',
      },
      {
        q: 'Is it harder to update lighting in a house built before the war?',
        a: 'It adds two checks to our first visit. Pre-war ceiling boxes often went in without a grounding conductor, and their switch boxes often missed the neutral that many smart switches live on. Each can be put right, but it is cheaper to know about them before you buy fixtures or switches, so we open the boxes straight away.',
      },
    ],
  },
};
