import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const hydePark: LocationServiceCopy = {
  localParagraph:
    'Hyde Park sits on a plateau above the river valleys, and its plumbing is older than most of the neighborhood’s residents. By Census figures, just over half the housing was standing by 1939, and roughly a third of addresses are flats in buildings of five units or more. The water we chase wanders through lath and plaster, or seeps from one apartment into the one beneath. We locate it with listening gear and a thermal scan first, then you agree to a fixed figure before a tool touches the wall.',
  emergencyParagraph:
    'In Hyde Park, a pipe that gives way above plaster turns the lath to pulp fast, and the ceiling can drop in slabs. If the drip is near a light, kill the breaker, then close the main shut-off. Winter brings its share of these calls, with NOAA logging about 100 freezing nights a year, and most leak calls see a plumber that day, Saturdays and Sundays too.',
  commonIntro:
    'Lath, plaster and stacked flats shape every one of these four warning signs in Hyde Park.',
  localFaqs: [
    {
      q: 'Why does a ceiling stain sit away from the bathroom in an older house in Hyde Park?',
      a: 'Water dropping onto plaster and lath rarely falls straight. It follows a joist or a pipe run until it finds a low point, which can be a whole room away. We trace that path with a moisture meter, then open plaster above the source rather than under the stain.',
    },
    {
      q: 'Who arranges the plumber when the flat above mine in Hyde Park is leaking?',
      a: 'Put it in writing to your landlord or building manager that day, with a photo of the stain. Ohio requires landlords to keep the plumbing fixtures they supply in safe working order, so the owner sends us, and we check the flat above before anything below is opened.',
    },
  ],
  overrides: {
    ctaLine: 'Plaster-friendly leak tracing and repair around Hyde Park Square and beyond',
    band1Heading: 'Signs of a Hidden Leak in Hyde Park',
    commonSituations: [
      'A tea-colored ring spreading across plaster under a bathroom, in a two-story house',
      'A water bill climbing month after month with no new habits behind it',
      'Paint blistering on a flat’s wall where the kitchen next door shares the studs',
      'A faint hiss inside the wall at night with every faucet shut',
    ],
    proseSections: [
      {
        title: 'How We Find Hidden Leaks in Hyde Park',
        body: 'Before anything else, we hear the story, starting with when the stain appeared, whether it grows after showers and what the meter did overnight. Then the gear comes out. Pre-war plaster is dense, so we lean on an acoustic pickup that registers the whisper of a pinhole in a pressurized pipe right through it. An infrared camera adds to that by painting a wet joist as a cold stripe, and a pin-type moisture meter shows where the plaster turns from damp to dry, which marks the edge of the trouble. One small square of lath gets opened, and the rest of the ceiling keeps its plaster.',
      },
      {
        title: 'Leak Repair in Hyde Park',
        body: 'Threaded galvanized steel from the twenties and thirties rusts from the inside out, and its joints are where it finally weeps. Copper put in during later updates tends to fail at a soldered elbow instead. In the flats, a dishwasher hose or a toilet’s fill valve is the usual suspect, and those get swapped before we leave. Corroded runs are cut back to clean metal and a new piece spliced in, while bigger jobs get a written scope and an early slot on the calendar. Finally the line goes under test pressure, and we watch the gauge sit still before the plaster is patched.',
      },
      {
        title: 'Preventing the Next Leak in Hyde Park',
        body: 'If original galvanized steel still feeds the bathrooms of a house in Hyde Park, get it looked over before a joint lets go above a finished ceiling. A slow drip at a tap is worth fixing the week it starts, for much the same reason. Stains take more sorting out, because rain-only stains high on a top-floor ceiling usually trace to the roof or flashing, while a stain that keeps spreading through a dry spell below a bathroom is plumbing, and the meter tells them apart.',
      },
    ],
    whyTitle: 'Why Homeowners and Landlords in Hyde Park Call Us for Leak Detection and Repair',
    whyParagraph:
      'Licensed plumbers who listen and scan before they cut, fix the joint that actually let go, then hold the line at test pressure. You see the fixed price first, and most calls get a knock on the door that day.',
    sharedFaqs: [
      {
        q: 'How do you find a leak without cutting into plaster?',
        a: 'We pair three readings. The acoustic pickup hears escaping water, the infrared camera shows the cool trail it leaves, and the moisture meter confirms the wet patch. When all three point to one spot in a plaster wall in Hyde Park, that’s the only place we open.',
      },
      {
        q: 'What should I do the moment I suspect a leak?',
        a: 'Turn the main shut-off if water is moving across a floor or through a ceiling, and leave the nearby fixtures alone. For a stain or an odd bill, snap a dated photo so we can tell whether it’s growing, then give us a ring.',
      },
      {
        q: 'What happens during the repair itself?',
        a: 'We cut out the failed joint or corroded length, splice in new pipe and bring the line up to test pressure. If the gauge holds steady, we patch only the opening we made and show you the part that failed, so you know why it leaked.',
      },
    ],
  },
};
