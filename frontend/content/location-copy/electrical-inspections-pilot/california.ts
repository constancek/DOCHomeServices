import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const california: LocationServiceCopy = {
  localParagraph:
    'California inspection calls usually come after the river has been up, or ahead of a big new load like a hot tub or car charger. Nearly every home here is an owner-occupied single house, and the median California house went up in 1968 by Census figures: wiring from then is generally grounded and sound, while the panel can be undersized. When the Ohio rises, water reaches Eldorado Avenue, then Kellogg, and low basements flood. Whatever it touched gets checked. You hear our price up front.',
  commonIntro:
    'California homes are mostly mid-century and owner-occupied. In them we keep running into:',
  localFaqs: [
    {
      q: 'Our California basement flooded. Is it safe to switch the power back on?',
      a: 'Not to anything that sat in water. Keep those breakers off, and the main too if water reached the panel, until an electrician has looked. The meter and the line from the pole are Duke Energy’s; our side starts at the meter base, and we tell you which parts must be replaced.',
    },
    {
      q: 'I rent a California house. Who arranges an inspection?',
      a: 'The owner does. Put the problem in writing to them, and if anything sparks or smells hot, flip its breaker off first. Ohio’s landlord statute, ORC 5321.04 (A)(4), makes landlords in California responsible for keeping supplied electrical fixtures in good and safe working order, so the inspection is theirs to book. We inspect wiring, not leases.',
    },
  ],
  overrides: {
    ctaLine: 'Electrical inspections for California houses, before a new load or after high water',
    band1Heading: 'Common Electrical Problems We Find in California Homes',
    commonSituations: [
      'Furnace, sump pump and basement outlet circuits that sat in river water',
      'A panel from the late 1960s with no slot free for a hot tub or car charger',
      'Garage and patio outlets on a 1960s California house with no GFCI protection',
      'A detached garage or shed fed by an old buried cable nobody has checked since it went in',
    ],
    proseSections: [
      {
        title: 'Signs You Need an Electrical Inspection, and When You Don’t',
        body: 'A dead outlet in a bathroom or garage in California is often a GFCI doing its job; one tripped unit in the garage or on the patio can kill others in the house, so find it and press reset. Likewise, one breaker that trips, gets reset and then stays put isn’t a reason to call, and a lamp on a switched outlet isn’t broken either. Do call when breakers keep tripping, when two or three circuits flicker, after water has touched outlets or the panel, or before hanging a large appliance on an older panel. Every finding from that visit goes into a written report.',
      },
      {
        title: 'Inspection, Repair or Rewire in California?',
        body: 'For a house in California, the report sets the job. Corrosion on one breaker, a connection working loose or a bath without GFCI are handled as repairs. A panel that sat under water, or one with no room for what you’re adding, gets replaced, and we can set the new one higher on the wall. Whole-house rewiring seldom comes up in houses from the 1960s, but where flood damage spreads wide we price it next to the spot fixes. Our visit is a safety review with a written report, not the official kind, so if the job needs a permit, we pull it and line up the inspector.',
      },
    ],
    whyTitle: 'Why California Homeowners Call Us',
    whyParagraph:
      'California is a neighborhood of single houses, nearly all owned by the people living in them. The person we send to inspect yours holds a license, carries insurance, and has passed a background check and drug test, and the company behind them has been family owned since 1993.',
    sharedFaqs: [
      {
        q: 'What will a California electrical inspection cost?',
        a: 'One flat figure, agreed before any testing. House size and purpose drive it: a look at three or four basement circuits after high water is lighter work than a full pre-sale write-up on a California two-story. No overtime charges apply, and repairs that follow can be financed.',
      },
      {
        q: 'What gets checked in a California electrical inspection?',
        a: 'We start at the panel, checking each breaker or fuse, the main connections, grounding and bonding. From there we test outlets for ground and polarity, check GFCI and AFCI coverage, look over wiring visible in the basement, garage and attic, and confirm the smoke alarms are powered. Urgent items sit at the top of the written report.',
      },
      {
        q: 'Do I need to hire you for whatever the inspection turns up?',
        a: 'No. Hand the report to any licensed electrician you trust; it’s yours. Should you want us for the fixes, each one is quoted separately, and you choose the order and timing. Nothing in a California house gets touched without your yes.',
      },
    ],
  },
};
