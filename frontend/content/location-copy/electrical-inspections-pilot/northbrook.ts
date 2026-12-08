import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const northbrook: LocationServiceCopy = {
  localParagraph:
    'An electrical inspection in Northbrook is mostly a check of 1960s and 1970s wiring against the way people live now. Census figures put the median home at 1970, and about a quarter went up between 1940 and 1959, when kitchens had two outlets and panels were sized for far fewer appliances. More than a third of homes here heat with electricity, which puts heavy loads on those panels. We walk the whole system and write down what we find before anyone talks about repairs.',
  commonIntro:
    'Most of what we write up in Northbrook traces back to panels and circuits asked to carry far more than they were built for. What turns up most:',
  localFaqs: [
    {
      q: 'I’m buying a 1970s house in Northbrook. Is an electrical inspection worth it?',
      a: 'Often, yes, if the home inspector flagged anything electrical or the house has had little work done since it was built. A general home inspection looks at the panel and a sample of outlets; ours checks every circuit and gives you a written report you can take into negotiations.',
    },
    {
      q: 'Who signs off electrical work in Northbrook?',
      a: 'Because Northbrook sits in Colerain Township with no city government of its own, permitted electrical jobs here are inspected by IBI, the Inspection Bureau, Inc. Their inspector looks at one job. Ours looks at the entire house and ends with a written report. If our repairs call for a permit, we file for it.',
    },
    {
      q: 'I rent in Northbrook and an outlet keeps sparking. What should I do?',
      a: 'Unplug whatever is in it, kill that breaker, and put the problem to your landlord in a dated message or letter. Ohio’s landlord statute, ORC 5321.04(A)(4), covers supplied electrical fixtures and says they must be kept in good and safe working order. Your landlord books us. We inspect wiring, not leases.',
    },
  ],
  overrides: {
    ctaLine: 'Whole-house electrical inspections in Northbrook',
    band1Heading: 'Common Electrical Problems We Find in Northbrook Homes',
    commonSituations: [
      'Tandem breakers jammed into a crowded 1960s panel to make room for more circuits',
      'Electric heat and a newer air conditioner sharing a panel that was never upgraded for both',
      'Ungrounded outlets in rooms where someone swapped in three-prong covers',
      'A basement or garage run on extension cords stapled along the joists',
    ],
    proseSections: [
      {
        title: 'Signs You Need an Electrical Inspection, and When You Don’t',
        body: 'Start with the free checks. Kitchens, baths, garages and outdoor spots have GFCI receptacles, and a single tripped one can darken outlets in another room, so press each reset button. A breaker that clicked off once and has held since probably caught a space heater and a vacuum together. Flicker across several circuits is different, as are ungrounded two-slot outlets all over the house or extension cords tacked along baseboards for years. Those are reasons to book, and so is a Northbrook sale, purchase or new EV charger in a house nobody has rewired since the 1970s.',
      },
      {
        title: 'Inspection, Repair or Rewire in Northbrook?',
        body: 'The deed date won’t tell you much; what we find behind the panel cover will. In most Northbrook houses from 1960 to 1980 that means repair work, such as a neutral that has worked loose or a breaker that has stopped tripping under load. A panel is a different case when it has no room left or shows burned bus stabs, and then replacing it comes before any new electric load is added. Rewiring gets priced only if older cable runs through large parts of the house, and even then it sits on the quote beside cheaper targeted fixes so you can weigh one against the other. Keep the report and pick any electrician you like.',
      },
    ],
    whyTitle: 'Why Northbrook Homeowners Call Us',
    whyParagraph:
      'Houses in Northbrook are mostly owner-occupied and built around 1970, so the questions tend to be about capacity, not antique wiring. Our technicians are licensed, insured, background-checked and drug-tested, and you approve every price first.',
    sharedFaqs: [
      {
        q: 'How much does an electrical inspection cost in Northbrook?',
        a: 'Before we start you get one flat figure. House size and your purpose decide it: someone buying needs every circuit checked, while someone planning a car charger mainly needs the panel and service looked at. Repairs found along the way are priced as separate line items you can accept or turn down.',
      },
      {
        q: 'What does a Northbrook electrical inspection cover?',
        a: 'Starting at the panel, we look at each breaker or fuse and how the system is grounded and bonded. Then we go room to room testing receptacles and switches, check GFCI and AFCI coverage, follow exposed cable in the basement and attic, and confirm the smoke alarms have power. It all goes in writing.',
      },
      {
        q: 'Must I use your company for whatever the report finds?',
        a: 'No. The report is your property the moment we hand it over. Pass it to another licensed electrician or to the seller’s agent if you’re buying. Should you hire us instead, each line gets a flat price and only the lines you approve get done.',
      },
    ],
  },
};
