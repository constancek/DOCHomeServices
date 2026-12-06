import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const newtown: LocationServiceCopy = {
  localParagraph:
    'Newtown runs heavily on gas, roughly seven in ten homes by Census figures, and its houses span everything from pre-1940 places near Main Street to the many raised after 1980, so we meet two very different kinds of gas piping in the village. Older homes usually hide black iron with threads that have eased apart over the decades and plugged outlets from stoves or heaters retired long ago. Newer ones are more often run in yellow CSST, and there the typical inspection failure is a missing ground bond, not escaping gas. Either way, we explain what we found, agree a flat figure with you and leave only after the gauge holds.',
  emergencyParagraph:
    'Catch a gas smell in the house and the priority is getting everybody outside, with no light flicked and no phone used indoors, before anyone dials 911 or the gas utility from the yard or the sidewalk. The utility keeps the meter shut on piping it has no reason to trust, so our plumber repairs the fault and holds the line at test pressure until the needle settles, and most calls in Newtown are reached that day, weekends as well.',
  commonIntro:
    'Whether the house in Newtown dates from before the war or from the 1980s onward, these are the signs that usually start the conversation.',
  localFaqs: [
    {
      q: 'Does CSST in a newer house in Newtown need anything done to it?',
      a: 'Frequently it needs a bond, a heavy wire clamped between the flexible yellow tubing and the home’s electrical grounding, and without one the system flunks inspection even though nothing is leaking. We look for that bond whenever we work on gas in a newer house, install it where it’s absent and run a pressure test before packing up.',
    },
    {
      q: 'What should I do if river water got into the house and reached the gas piping?',
      a: 'Keep the gas off and relight nothing until the pipe, the connectors and any appliance that went under have been looked at, because floodwater carries silt into valves and can shove joints out of line. We go through everything the water touched, repair the damage, test the system, and the gas utility can then reopen service.',
    },
    {
      q: 'I rent in Newtown. Who should fix a gas line problem?',
      a: 'Your landlord arranges and pays for it, since the piping belongs with the property, but your first step on smelling gas is to get out and call the gas utility from outside. Ohio’s ORC 5321.04 obliges landlords to keep the heating and appliances they furnish safe and working, and while leases aren’t our business, we happily set a time that suits you both.',
    },
  ],
  overrides: {
    ctaLine: 'Gas pipe repair, CSST bonding and appliance hookups for houses in Newtown',
    band1Heading: 'Signs of a Gas Line Problem in Newtown',
    commonSituations: [
      'A furnace pilot in one of the pre-1940 houses that keeps going dark',
      'An inspector writing up unbonded CSST in a house from the 1980s or later',
      'A soft hissing near the meter or at the wall penetration',
      'A gas service line clipped by a spade during patio or fence work',
    ],
    proseSections: [
      {
        title: 'Gas Line Repair or Replacement in Newtown',
        body: 'How old the house is usually decides where we begin on a gas line in Newtown. In the older homes, a repair generally means remaking one loosened joint, cutting out a rusty piece of black iron or replacing a worn appliance connector, and once that single fault is corrected and the gauge holds, nothing more is needed. A line that keeps failing somewhere new on every test is nearing the end of its service, so renewing that run is the smarter spend, particularly if several plugged outlets branch off it. In newer homes piped with CSST, the answer is often just a proper ground bond, and we go through each choice with you before anything is decided.',
      },
      {
        title: 'New Gas Lines for Appliances in Newtown',
        body: 'With gas already serving most homes in Newtown, a new run is normally an addition to what’s there, perhaps a range for a redone kitchen, a dryer, a fireplace or a backup generator, and we begin by mapping the current piping and every appliance hanging off it so the branch is sized for the full demand. Then we choose pipe and fittings for the route, install to code and test the work under pressure. We take out the permit wherever one is required, the inspector signs off, and the utility switches service on. Older pipe in an older house may need testing before it carries another appliance, since added demand can reveal a tired joint.',
      },
      {
        title: 'What Causes Gas Line Leaks in Newtown',
        body: 'In the village’s older houses, leaks mostly start at black iron threads worked loose by generations of heating and cooling and at rust where the pipe has aged, whereas newer houses more commonly lose gas at a connector bumped while an appliance was being changed. A post hole or deck footing can catch buried pipe in any yard, and roots occasionally squeeze a line over the years. Isolating one length of pipe after another and watching the needle shows us precisely where pressure is escaping.',
      },
    ],
    whyTitle: 'Why Homeowners in Newtown Call Us for Gas Line Service',
    whyParagraph:
      'You get licensed plumbers who trace the real leak, quote one flat price before loosening any fitting and keep every repair and new run on a gauge until it’s tight, and who will say so when a modest repair is all the house needs. Most gas calls in the village are covered that day.',
    sharedFaqs: [
      {
        q: 'What are the signs of a gas line problem in Newtown?',
        a: 'An odor like rotten eggs or a faint hiss by a pipe means gas is escaping, so head outdoors and make the call from there. Subtler signs include a pilot that won’t keep burning, soot marks at a burner, a bare patch of lawn above buried pipe and a gas bill drifting up for no reason, and in the older houses here we also check every plugged outlet.',
      },
      {
        q: 'How do you decide between repairing and replacing a gas line?',
        a: 'The test decides, because the gauge reveals whether the system has one weak point or many. A single loose joint, rusty piece or bad connector calls for a repair that leaves the rest of the pipe in service, while failures popping up in several places or a run full of plugged outlets favor renewal, and you see both quotes before anything starts.',
      },
      {
        q: 'Is gas line work different from other plumbing jobs?',
        a: 'Very much so, because a failing water joint leaves drips and stains behind while a failing gas joint leaves no trace you can see, which makes the gauge reading, not the wrench work, the true finish line. Gas also comes with permits and inspections that routine plumbing skips, and for homes in Newtown, we take care of that paperwork wherever it applies.',
      },
    ],
  },
};
