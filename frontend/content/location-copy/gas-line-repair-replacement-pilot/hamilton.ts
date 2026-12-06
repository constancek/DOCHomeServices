import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const hamilton: LocationServiceCopy = {
  localParagraph:
    'Hamilton is unusual for gas work, because the City of Hamilton runs its own municipal gas utility and also issues its own gas permits, so every job inside city limits answers to the city from the meter onward. The median house was built in 1956, and a good share of the older streets predate the war, which is where black iron with tired threads and long-forgotten capped stubs turns up most. Census figures show about six in ten homes heat with gas, and nearly half are rented, so landlords make many of these calls. We trace the fault, hold the finished work on a gauge, and the price is settled with you before anything is unscrewed.',
  emergencyParagraph:
    'If you smell gas in a house or rental in Hamilton, get out before you touch anything, which means no light switches, no garage door opener and no phone calls indoors, and once everyone is outside, ring 911 or the gas department. The city won’t put gas back into piping that hasn’t been proven safe, so we fix the line and test it on a gauge before service comes back, and most of these calls get a visit the same day, weekends included.',
  commonIntro:
    'Across the older neighborhoods by the river and the newer streets on the edges of town, these signs account for most of the gas line calls we take in Hamilton.',
  localFaqs: [
    {
      q: 'Who turns the gas back on after a repair in Hamilton?',
      a: 'The city does, since gas in Hamilton comes from the city’s own utility, and the city also issues the gas permit for the work. Once our repair holds on the gauge and any required inspection has passed, the utility restores service. Its responsibility stops at the meter, so the piping from there into the house is the owner’s and ours to repair.',
    },
    {
      q: 'I own a rental house in Hamilton with old gas piping. What are my obligations?',
      a: 'Under ORC 5321.04, an Ohio landlord has to keep the heating and appliances supplied with a rental in good and safe working order, and the gas piping feeding them falls under that. We fix gas lines, not leases, but we can test the piping, tell you plainly what needs work and coordinate a time with the tenant so the repair happens quickly.',
    },
    {
      q: 'Did the old houses near the river in Hamilton get gas piping changes over the years?',
      a: 'Most did, piece by piece, as furnaces, ranges and water heaters were replaced and moved around over the decades. That is why older houses in the city often carry capped stubs and a patchwork of fittings of different ages. A pressure test shows whether that patchwork still holds, and we tell you which sections are sound before suggesting any replacement.',
    },
  ],
  overrides: {
    ctaLine: 'Gas line repair and new appliance lines for houses and rentals in Hamilton, permitted through the city and tested before service returns',
    band1Heading: 'Signs of a Gas Line Problem in Hamilton',
    commonSituations: [
      'A sulfur smell near a capped stub in a house from before the war',
      'Hissing at the range connector in a rental kitchen',
      'Soot streaks above a water heater burner in an older rental',
      'A gas bill that jumps from one winter to the next in a house with no new appliances',
    ],
    proseSections: [
      {
        title: 'Gas Line Repair or Replacement in Hamilton',
        body: 'For most gas trouble in Hamilton the answer is a targeted fix, because the leak usually traces back to a single weeping thread, a short piece of rusted black iron or a flexible connector that hardened and cracked behind an appliance. Once that part is replaced and the gauge stays steady, the house is ready for service again. Replacing a run starts to make sense when the test keeps losing pressure at a fresh spot each time, which means the metal itself is spent, or when a century of appliance changes has left so many capped branches that new pipe is cheaper than chasing every cap. We lay out both paths with the reasons behind them, and the owner picks.',
      },
      {
        title: 'New Gas Lines for Appliances in Hamilton',
        body: 'Adding a gas range, dryer, fireplace, generator or water heater in Hamilton runs through the city twice, once for the gas permit and again when the municipal utility restores service after inspection. Before that, we study how the existing piping is laid out and total up what every appliance will draw, because an older house’s line was often sized for a single furnace. With the load known, we choose the pipe and fittings, install the new branch to code and pressurize it until the gauge shows no drop. If the existing line in an older house looks doubtful, we tell you before adding to it rather than after.',
      },
      {
        title: 'What Causes Gas Line Leaks in Hamilton',
        body: 'In a city where so many houses are well past half a century old, the usual culprits are corrosion and threads loosened by decades of seasonal movement. Appliance connectors get bumped or kinked during kitchen and laundry remodels, contractors digging near a buried service can nick it, and roots occasionally squeeze an outdoor run. If a line or appliance in Hamilton ever sat in floodwater, it needs checking and a pressure test before gas flows again. Testing section by section is how we tell which cause we are facing.',
      },
    ],
    whyTitle: 'Why Homeowners and Landlords in Hamilton Call Us for Gas Line Service',
    whyParagraph:
      'Our licensed plumbers pin down a leak with a pressure test instead of a hunch, agree a flat price with you before a fitting turns, and watch every repair on the gauge before the city restores gas. A small repair gets called a small repair, and most calls are answered the same day.',
    sharedFaqs: [
      {
        q: 'What are the warning signs of a gas line problem in Hamilton?',
        a: 'A smell like rotten eggs is the main one, since that odorant is put into natural gas so people catch a leak early. Other signs are a hiss near a pipe or appliance, soot gathering around a burner, a pilot that keeps dying and a gas bill that keeps climbing without any change in how you live. Smelling gas means going outside before you make any call.',
      },
      {
        q: 'How do you decide between gas line repair and replacement?',
        a: 'The pressure test decides it. When one weeping joint, a corroded section or a failed connector explains the leak and the line holds after the fix, repair is enough. When an older run in Hamilton keeps failing at new spots, or capped branches outnumber working ones, replacing that section costs less over time. We show you the results before pricing either option.',
      },
      {
        q: 'What causes gas lines to leak in older houses in Hamilton?',
        a: 'Age does most of it, because threaded joints loosen through decades of heating seasons and older pipe rusts where it stays damp. After that come connectors disturbed by appliance swaps or remodels and buried lines nicked by digging. We isolate the piping in stages and watch the gauge so the repair goes where the leak actually is.',
      },
    ],
  },
};
