import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const union: LocationServiceCopy = {
  localParagraph:
    'Most of the gas piping we see in Union was put in by subdivision builders, because Census figures place the median house at 2007 in a Boone County town that was mostly rural before the 1990s. Builders of that era often ran CSST, the bendable tubing in a yellow jacket, and our usual discovery on it is no bond at all to the electrical ground, which an inspector rejects even when not a whiff of gas escapes. A little over half of households heat with gas, and kitchen redos or added appliances bring most calls. We gauge-check whatever we touch and agree the cost with you beforehand.',
  emergencyParagraph:
    'If there’s any hint of gas in a home in Union, get everyone out into the yard first, and nobody flips a light or taps a phone screen until everyone stands outside. Dial 911 or the gas utility from the lawn. Supply won’t be reopened to tubing the utility has no reason to trust, so the damaged length must be fixed and must hold its test pressure beforehand, and on most such calls we arrive within the day, Saturdays and Sundays included.',
  commonIntro:
    'Because Union is so young, trouble here mostly starts with something added later, such as a remodel, a new appliance or a backyard project, and these four signs show up most.',
  localFaqs: [
    {
      q: 'Is unbonded CSST a problem in newer houses around Union?',
      a: 'It can be, because plenty of houses built across Union since 2000 were plumbed with CSST, and the bonding clamp that ties it to the grounding system was occasionally forgotten or later removed by another trade. That missing clamp lets no gas out, yet it will fail an inspection, so we look for it on every gas visit and install one wherever it’s absent.',
    },
    {
      q: 'After a gas repair in Union, who restores the supply?',
      a: 'The utility reopens it, though only once the piping proves tight. We mend the fault and hold the system at test pressure until the reading stays put, and if a permit was involved, the state plumbing inspector signs off first, since the utility’s ownership ends at the meter and everything downstream into the house belongs to you.',
    },
  ],
  overrides: {
    ctaLine: 'CSST bonding, gas leak repair and new appliance runs for newer houses in Union',
    band1Heading: 'Signs of a Gas Line Problem in Union',
    commonSituations: [
      'A sulfur odor behind a gas range installed after the builder finished',
      'An inspector writing up yellow tubing with no bonding clamp',
      'A monthly gas charge rising in a young house where routines never changed',
      'A brown stripe of lawn tracing the buried run after a fence went up',
    ],
    proseSections: [
      {
        title: 'Gas Line Repair or Replacement in Union',
        body: 'Young piping seldom wears out, so a house in Union usually needs one targeted fix rather than new runs. Most often it’s a hookup that got bumped while cabinets were swapped, or a fitting some other contractor disturbed, and once that piece is redone we raise the system to test pressure and wait for the reading to stay flat. Missing bonding on CSST is another matter entirely, since nothing gets cut out and the cure is attaching a proper bond so the house passes. Renewing a run is reserved for tubing that keeps failing its test in fresh locations, and we would explain that choice, with both prices, after diagnosing.',
      },
      {
        title: 'New Gas Lines for Appliances in Union',
        body: 'Lots of families in Union moved into an all-electric kitchen and later decided they’d rather cook on gas, or they want a standby generator or a fireplace in the family room. First we look at the existing layout and what it already supplies, because tubing sized for one furnace plus a water heater can leave something starved once another big burner joins it. Then come the choice of tubing and connectors, an install to code, a pressure test, and a permit wherever required, so the work gets inspected before the utility turns things back on.',
      },
      {
        title: 'What Causes Gas Line Leaks in Union',
        body: 'Corrosion rarely figures in houses this new. Far likelier culprits in Union include a connector kinked when a dryer was slid out, a buried run nicked by a fence auger or patio crew, and fittings loosened during a remodel, while CSST bonding sits alongside them as a separate inspection issue. Isolating sections one by one and watching the test reading tells us which it is, without any guesswork.',
      },
    ],
    whyTitle: 'Why Homeowners in Union Call Us for Gas Line Service',
    whyParagraph:
      'Our licensed crew locates the actual fault before quoting, and you approve one flat price ahead of any wrench turning. New runs and repairs alike must hold test pressure before supply returns, we say so when a small fix covers it, and most calls are seen that day.',
    sharedFaqs: [
      {
        q: 'Which signs point to gas piping trouble in a house in Union?',
        a: 'Natural gas is scented on purpose with that rotten-egg smell so people catch a leak early, and if you notice it, get outdoors before calling. Subtler hints include a faint hiss near an appliance hookup, a pilot that won’t keep burning, dark smudges at a burner and a monthly bill that keeps rising while household habits stay the same.',
      },
      {
        q: 'How does repairing gas piping differ from replacing it in Union?',
        a: 'Repair addresses one fault, perhaps a loose fitting or a damaged connector, and with piping this young that usually settles it. Replacement suits a run that keeps losing pressure in new places, which shows the material itself is finished, and we explain which situation you’re in after testing, so the decision stays yours.',
      },
      {
        q: 'Does gas work in Union follow different rules than other plumbing?',
        a: 'It does, partly because a failing water fitting drips where you can spot it while a failing gas fitting stays invisible, which is why test pressure rather than the wrench work decides when a gas job ends. Permits and inspections also apply, and in Kentucky those run through the state plumbing code instead of a city building department.',
      },
    ],
  },
};
