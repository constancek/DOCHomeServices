import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const downtown: LocationServiceCopy = {
  localParagraph:
    'In Downtown, a drain call almost always comes from a unit in a large building, where the kitchen or bath line ties into a stack shared with other floors. Census figures show roughly seven in ten homes sit in buildings of fifty or more units, and close to nine in ten are rented. The buildings vary in age as well: some are pre-war conversions with cast-iron stacks, others towers finished since 2010. This page is for condo owners, associations and managers, and for tenants, who report clogs to management. Work starts after the flat rate is approved.',
  emergencyParagraph:
    'When a shared stack backs up, sewage can surface in a tub or toilet several floors down. That is a health risk, worst for small children and anyone with a weak immune system, and it spreads into drywall. The Metropolitan Sewer District asks for backups to be reported within 48 hours. Most are cleared the same day, weekends included.',
  commonIntro:
    'Nearly every home in Downtown is an apartment or condo, so these signs usually involve more than one unit.',
  localFaqs: [
    {
      q: 'I rent an apartment in Downtown Cincinnati. Can I call you about a clogged drain?',
      a: 'Report it to building management first, in writing, with the drain and when it started. Ohio law, ORC 5321.04 (A)(4), requires landlords to keep the plumbing fixtures they supply in good and safe working order. Management books the cleaning. We clear drains, not leases.',
    },
    {
      q: 'Who is responsible for a clogged stack in a condo building in Downtown?',
      a: 'Usually the association, because the stack serves every unit on it, while the line from your own sink to the stack is often yours. Your condo documents set the split. We camera the line, show the board or manager where the blockage is and price the work for whoever owns it.',
    },
  ],
  overrides: {
    ctaLine: 'Shared stacks and unit drains cleared for condos and apartments in Downtown',
    band1Heading: 'Signs You Need Drain Cleaning in Downtown',
    commonSituations: [
      'Water rising in a lower-floor tub when the units above run showers in the morning',
      'A kitchen sink in a converted pre-war building that clogs every few weeks',
      'Gurgling toilets on several floors of the same stack',
      'A sewer smell in a hallway or a ground-floor unit with no clog of its own',
    ],
    proseSections: [
      {
        title: 'Kitchen, Bathroom and Main Line Drain Cleaning in Downtown',
        body: 'In Downtown, kitchen lines clog first, from grease and food scraps rinsed down by many households over the years. Bathroom drains fill with hair and soap scum. Greater Cincinnati Water Works reports hardness of 126 to 140 mg/L, and in the older cast-iron stacks that scale gives hair and soap something to grab. When several units on one stack slow together, the blockage is in the stack or the building’s main line, not in any one sink. Clearing it properly restores full flow, ends the odor and cuts down on repeat calls to management.',
      },
      {
        title: 'Drain Snaking, Hydro Jetting and Camera Inspection in Downtown',
        body: 'In a high-rise or converted warehouse, we find where the clog is before touching it, often with a camera run down the stack from a cleanout. A snake clears a clog in one unit’s branch line. Hydro jetting, high-pressure water that scrubs the pipe walls, is how we take grease and scale out of a shared stack or main line and stop repeat clogs. If the camera shows a damaged or sagging section, that is a repair for the owner or association to decide on. We finish by running water on the affected floors and give management prevention tips and an optional yearly cleaning.',
      },
      {
        title: 'Why We Skip Chemical Drain Cleaners in Downtown',
        body: 'A chemical cleaner poured into one unit does not stay there. It runs into a stack shared with other units, where it burns a small channel through the clog and leaves the rest. In the pre-war buildings, it also corrodes cast-iron pipe that is close to a century old. Professional cleaning removes the buildup from the whole run, and nothing harsh is left behind.',
      },
    ],
    whyTitle: 'Why Condo Owners and Managers in Downtown Choose Us for Drain Cleaning',
    whyParagraph:
      'Licensed plumbers camera the stack so the board or manager sees what caused the backup. We clear the whole clog rather than a channel through it, reach most calls the same day and set the flat rate first.',
    sharedFaqs: [
      {
        q: 'How is drain cleaning priced for a building in Downtown?',
        a: 'By which line is clogged, how far down the stack the clog is and whether the job needs a snake, jetting or a camera. A shared stack is more work than one sink. The owner or manager approves a flat rate before work, and qualifying homeowners can use financing.',
      },
      {
        q: 'How often should a building in Downtown have its drains cleaned?',
        a: 'About once a year suits most homes, but a stack serving many units, older cast iron in a pre-war conversion or a history of repeat clogs calls for more. A manager can put the stacks on a schedule so they are cleaned before clogs start.',
      },
      {
        q: 'Why does the same stack keep clogging in my building in Downtown?',
        a: 'Usually because grease, hair, soap and food from many units build up faster than in a house. Sometimes a damaged, sagging section of pipe is catching debris. A camera inspection shows which, so the association knows whether jetting will hold.',
      },
    ],
  },
};
