import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const downtown: LocationServiceCopy = {
  localParagraph:
    'Gas piping in Downtown Cincinnati is nearly always a landlord’s responsibility, because Census figures put renters in close to nine of every ten households, mostly in towers of fifty units or more, so this page speaks to owners, managers and residents alike. About seven in ten homes heat with electricity, so gas often reaches only some kitchens and water heaters. The stock splits between prewar buildings, where black iron has been altered through many renovations, and recent towers that may use CSST. In both, our plumber finds the joint that is actually leaking, sets a written figure with the owner before anything is unthreaded, and brings the system up to pressure to prove it before service resumes.',
  emergencyParagraph:
    'Residents who notice a sulfur smell in a unit or hallway Downtown should take the stairs out of the building, touching no switch or phone on the way, and once they are outside on the street, ring 911 or the gas company, then the office. The gas company keeps the supply off to any piping it has no reason to trust, so we mend the failed section and hold it under a pressure check before gas returns, typically arriving the same day, weekends included.',
  commonIntro:
    'In the apartment buildings and older walk-ups of Downtown Cincinnati, these are the gas line signs residents and managers usually report to us.',
  localFaqs: [
    {
      q: 'Who is responsible for a gas line in an apartment building in Downtown Cincinnati?',
      a: 'Whoever owns the building is, because the utility’s ownership ends at the meter and every foot of pipe past it belongs to the property. Under ORC 5321.04, Ohio landlords must keep supplied plumbing and appliances in good and safe working order, though we fix gas lines, not leases. Residents tell management, and management calls us in.',
    },
    {
      q: 'Does gas line work in Downtown Cincinnati need a permit?',
      a: 'Many jobs do, and since Downtown is a City of Cincinnati neighborhood, the Department of Buildings & Inspections handles that inspection before the gas company reopens anything. We file when the owner books and request the inspector the moment our pressure check passes, which keeps a tower of residents from waiting on paperwork longer than on the repair.',
    },
  ],
  overrides: {
    ctaLine: 'Gas line repair for apartment buildings and older walk-ups in Downtown Cincinnati, pressure-tested before service returns',
    band1Heading: 'Signs of a Gas Line Problem in Downtown Cincinnati',
    commonSituations: [
      'A tenant reporting a sulfur smell in a corridor or stairwell of an older building',
      'A gas range in a renovated unit with a connector disturbed during the remodel',
      'Hissing near a meter bank where old black iron branches to several units',
      'Gas cut off to part of a building after a failed pressure test during renovation',
    ],
    proseSections: [
      {
        title: 'Gas Line Repair or Replacement in Downtown Cincinnati',
        body: 'In the prewar buildings of Downtown Cincinnati, repairs often come down to one weak point on piping that has been rerouted many times, perhaps a loose union at a branch to a unit, a corroded section in a shaft or a range connector damaged when a kitchen was renovated. Fixing that piece and holding the system on a gauge lets the owner put units back in service quickly. When pressure tests keep failing in new places, or a riser is cluttered with capped branches from units that dropped gas years ago, replacing that run is usually cheaper than chasing each leak. In newer towers, the issue is more often CSST bonding. We give the owner both options and a flat price for each.',
      },
      {
        title: 'New Gas Lines for Appliances in Downtown Cincinnati',
        body: 'Owners converting or renovating units in Downtown Cincinnati sometimes add gas ranges, dryers or a fireplace, and in a building where most units heat with electricity, that means checking what the existing gas service can actually carry. We review the building’s piping layout and the load already on it, size each new branch so units on upper floors keep enough pressure when everything runs, and choose the piping and connectors for the route. The line is installed to code, the full system is pressure-tested, the city inspects where a permit applies, and the gas utility restores service afterward. In an older building, we check the original piping before tying anything new into it.',
      },
      {
        title: 'What Causes Gas Line Leaks in Downtown Cincinnati',
        body: 'In the older buildings Downtown, gas leaks usually start at joints worked loose by a century of seasonal expansion, at black iron corroding in damp shafts, and at fittings disturbed during the many renovations these buildings have seen. Newer buildings more often show connector problems after a unit turnover or missing CSST bonding. We isolate the piping floor by floor or branch by branch and watch each on a gauge until we find the drop, so the owner pays only for the real fault.',
      },
    ],
    whyTitle: 'Why Building Owners and Residents in Downtown Cincinnati Call Us for Gas Line Service',
    whyParagraph:
      'Our licensed plumbers follow a leak floor by floor rather than guessing, settle a written price with the owner before a union is opened, and leave every repair or new riser pressurized until it proves sound. A small fix is described as one, and most gas calls Downtown are answered the same day.',
    sharedFaqs: [
      {
        q: 'How can residents tell if there is a gas line problem in their building Downtown?',
        a: 'The rotten-egg odor added to natural gas is the main warning, whether it comes from a unit, a hallway or a utility room, and a hissing sound, soot around a burner or a pilot that keeps going out point the same way. Anyone who also feels dizzy indoors should get outside at once and call from the street.',
      },
      {
        q: 'What is the difference between gas line repair and replacement in Downtown Cincinnati?',
        a: 'A repair fixes the single failure, a loose union, a corroded section or a damaged connector, and returns the rest of the building’s piping to service. Replacement installs new pipe for a riser, a branch or a whole run, which makes sense when tests keep failing in different spots or old capped branches have built up over decades of renovation.',
      },
      {
        q: 'What happens during an emergency gas line repair in Downtown Cincinnati?',
        a: 'After the building is cleared and the gas company has closed its valve, we cut the damaged branch off from the rest, locate the escaping gas by testing it, and replace what failed. The riser is then brought up to pressure and watched until the reading stays still, the city inspects if a permit is involved, and the gas company reopens the supply last.',
      },
    ],
  },
};
