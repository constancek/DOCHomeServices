import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const wyoming: LocationServiceCopy = {
  localParagraph:
    'Most houses in Wyoming are older than central air, so the system you have was fitted in afterward. By Census figures the median home was built in 1954, and nearly a quarter go back to 1939 or earlier. That usually means ducts snaking through closets, an air handler in the attic or a corner of the basement, and a condenser squeezed beside the house on a narrow lot. Those are the spots we check hardest. You hear a fixed price first, and if your AC is fine, we say so.',
  commonIntro:
    'Owners usually call us for a spring check in Wyoming after noticing something like this.',
  localFaqs: [
    {
      q: 'Does an AC tune-up need city approval in the Village Historic District in Wyoming?',
      a: 'A tune-up leaves the outside of the house untouched, so it’s an ordinary service call. Replacing equipment is different, because the city lists a zoning certificate or building permit for a new air conditioner and notes extra requirements in the Village Historic District, so we check with the city first.',
    },
    {
      q: 'Why should the attic AC drain in an old house in Wyoming be checked every spring?',
      a: 'An attic unit drains by gravity through a long line, and when that clogs, the overflow lands on the ceiling below, which in older houses is often plaster. We flush the line, check the pan and test any float switch, and confirm nobody rerouted the drain during later renovations.',
    },
  ],
  overrides: {
    ctaLine: 'Book a spring AC check for an older house in Wyoming',
    band1Heading: 'Signs an AC in Wyoming Is Due for Maintenance',
    commonSituations: [
      'An attic air handler above a Victorian staircase that nobody has climbed up to in years',
      'A faint ring on a plaster ceiling directly under the attic unit',
      'A 1950s ranch where the back bedrooms stay warm on summer afternoons',
      'A condenser in a narrow side yard with a hedge grown into it',
    ],
    proseSections: [
      {
        title: 'What AC Maintenance Includes in Wyoming',
        body: 'A clean filter goes in first. Then we climb to the attic, or go down to the basement, to check the evaporator coil, flush its drain and make sure the pan is dry and free of rust, which keeps the plaster below dry. In the side yard, we rinse the condenser coil and cut the hedge back so the unit can breathe. Low refrigerant readings point to a leak, which we price as a repair instead of recharging. We test the capacitor and contactor, tighten connections, measure airflow to the back rooms, try the thermostat and run a complete cooling cycle. Nothing is repaired before you agree.',
      },
      {
        title: 'When AC Maintenance Is Worth It, and When It Isn’t',
        body: 'Spend the money if the AC has never been serviced as far as anyone knows, if the house changed hands recently, if the attic drain has already overflowed once, or if a squeal or hum has crept in. Back bedrooms that lag, a classic sign of ducts squeezed into an old house, justify a look as well. Hold off if a technician went over the system within the past year and it behaves. Lost cooling or frosted lines call for AC Repair instead. Where we have already judged the unit worn out, AC Installation & Replacement is the better use of that budget. Window units never need our visit.',
      },
      {
        title: 'Central Air and Heat Pump Maintenance in Wyoming',
        body: 'Census figures put gas heat in 86.9% of homes in Wyoming, so most houses pair a gas furnace with a central air conditioner that only works through the summer. That pairing needs us once, in spring, before the cooling season starts. The few heat pumps in town heat as well as cool, so they get a second visit in the fall, when we test the reversing valve and defrost controls. Where a house has a ductless mini-split, its heads and filters get cleaned on the visit too.',
      },
    ],
    whyTitle: 'Why Homeowners in Wyoming Book AC Maintenance With Us',
    whyParagraph:
      'We climb into attics over Victorian stairwells and past hedges in side yards across Wyoming. Each technician who comes out is licensed and insured, has cleared a drug test and background check, and quotes one flat price up front.',
    sharedFaqs: [
      {
        q: 'How much does AC maintenance cost in Wyoming?',
        a: 'You’ll have one flat number before any work. What sets it is the kind of system and how hard it is to get to; a closet ceiling hatch into a hot attic slows us more than a unit by the basement stairs. If a part needs replacing, we price it on its own and wait for your answer.',
      },
      {
        q: 'How often should an AC be serviced, and in what season?',
        a: 'Once a year, and book it in spring, before summer, while the calendar is still open. About 21 days a year reach 90F or higher by National Weather Service records for Cincinnati, and those are the days an unchecked attic unit tends to quit. A heat pump should also be seen each fall.',
      },
      {
        q: 'Which parts of AC maintenance can I do myself?',
        a: 'A dusty filter can be swapped, the side-yard hedge clipped back a good arm’s length from the condenser, the registers and returns left uncovered and the thermostat given new batteries. The condenser’s covers and its refrigerant tubing stay shut and untouched until we’re there.',
      },
    ],
  },
};
