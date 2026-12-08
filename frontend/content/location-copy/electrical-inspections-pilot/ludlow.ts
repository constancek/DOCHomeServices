import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const ludlow: LocationServiceCopy = {
  localParagraph:
    'Ludlow is an old river town, and its wiring often shows it. Census figures put 60.5% of homes before 1940, and the median house dates to that same era. In houses that old we look for cloth-covered or knob-and-tube wiring still in the walls, two-prong outlets with no ground, and small fuse boxes or panels that later owners kept adding to. Two-family homes and attached houses are common too, and we go through each unit’s wiring the same way. We inspect the whole system, then quote any repair before starting.',
  commonIntro:
    'Six in ten Ludlow homes are pre-war, many of them two-families and attached houses. These are the findings that repeat:',
  localFaqs: [
    {
      q: 'Water came into our Ludlow basement when the Ohio rose. Is the panel safe?',
      a: 'Assume it isn’t until it’s tested. In April 2025, low-lying parts of the city’s north end were partly under water, and a panel or outlets that got wet can corrode and fail later, even if they seem fine today. Keep those circuits off, and we check and replace what needs it before power goes back on.',
    },
    {
      q: 'Does the Ludlow historic district affect electrical work?',
      a: 'Inside the house, no. Ludlow’s historic overlay covers exterior changes, which need a Certificate of Appropriateness first. Work on the outside, such as moving the meter base or adding an outdoor panel, may count, so we check with the city first. Duke Energy Kentucky owns the meter itself; we work from the meter base in.',
    },
  ],
  overrides: {
    ctaLine: 'Electrical inspections for Ludlow’s pre-war houses',
    band1Heading: 'Common Electrical Problems We Find in Ludlow Homes',
    commonSituations: [
      'Knob-and-tube wiring still live in the attic of a house from the early 1900s',
      'A fuse box in a two-family, with each unit sharing circuits it shouldn’t',
      'Two-prong outlets swapped for three-prong ones with nothing to ground them',
      'A basement panel in the north end that took on river water',
    ],
    proseSections: [
      {
        title: 'Signs You Need an Electrical Inspection, and When You Don’t',
        body: 'Not every dead outlet in an old Ludlow house means trouble. Walk around and press reset on the GFCI outlets in the kitchen, bath, basement and outside, because one of them may be feeding the dead one. A breaker that went once and has held since you reset it is doing its job, and a lamp on a switched outlet may only need the wall switch flipped. The signs that do call for us look different: a fuse box, ungrounded outlets throughout, or extension cords doing the work of wiring. Book us as well when a pre-war house is changing hands, or when nobody remembers the last electrician.',
      },
      {
        title: 'Inspection, Repair or Rewire in Ludlow?',
        body: 'In Ludlow, the year a house went up doesn’t decide this by itself; earlier owners may have rewired part of it, and the inspection shows how much original wiring is left. Tightening a loose terminal, replacing a breaker that won’t trip properly or adding GFCIs is repair work. An overloaded fuse box or a tiny early panel calls for a new panel. When cloth or knob-and-tube runs through most rooms, you see a full-rewire price alongside the patch-up price. Work under permit gets an official sign-off later, and we handle the permit. What gets done is your choice.',
      },
    ],
    whyTitle: 'Why Ludlow Homeowners Call Us',
    whyParagraph:
      'Three in four Ludlow homes are owner-occupied, many of them built more than 80 years ago. Our electricians hold licenses and insurance, clear background checks and drug tests, and give you the price before the work.',
    sharedFaqs: [
      {
        q: 'What does it cost to have a Ludlow house inspected?',
        a: 'A flat rate, given before we begin. It rises with the size of the house and with what you need the report for, so a two-family checked before a sale costs more than a small single home. Repairs, if any, come with their own quote.',
      },
      {
        q: 'What do you check in an older Ludlow home?',
        a: 'The fuse box or panel, grounding and bonding, outlets and switches, whether there is GFCI and AFCI protection where it belongs, the wiring we can see in the basement and attic, and whether the smoke alarms are powered. You get it all written down.',
      },
      {
        q: 'Do I need to use you for whatever the report finds?',
        a: 'You don’t. The report is yours, so take it to any licensed electrician for a second price. Should you hire us, each repair is flat-priced and waits for your yes, with no overtime fees, and a rewire can be financed.',
      },
    ],
  },
};
