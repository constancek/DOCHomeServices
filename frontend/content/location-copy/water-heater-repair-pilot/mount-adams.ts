import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const mountAdams: LocationServiceCopy = {
  localParagraph:
    'On Mount Adams the heater is usually in an older home, a double or a small apartment building on the hill. Census figures show 50.2% of homes here were built in 1939 or earlier and 66.1% are rented. Older houses keep the tank in a basement or under the stairs, with aging flue pipe and shutoff valves, while doubles often have two heaters side by side. Gas service is common. We pin down what failed and give you a flat price before the work begins.',
  emergencyParagraph:
    'If the tank is leaking, shut the cold-water valve above it, then the gas valve or breaker. If you smell gas, go outside, touch nothing electrical, relight nothing, and phone the gas company. If a carbon monoxide alarm sounds, get everyone out of the house first. Once everyone is safe, a home with a baby, an older relative or someone ill needs hot water back, and most calls are same day, weekends too.',
  commonIntro:
    'Mount Adams has old houses, doubles and small apartment buildings, each with its own heater setup. These calls come up most:',
  localFaqs: [
    {
      q: 'Do I need a permit for a new water heater on Mount Adams?',
      a: 'For a replacement, as a rule, yes. The address is in the City of Cincinnati, and permits there run through Buildings & Inspections. We file it where one is needed and meet the inspector, so you never deal with the office. Swapping a thermocouple or element on the heater you have doesn’t usually call for one.',
    },
    {
      q: 'I rent on Mount Adams and the hot water stopped. What now?',
      a: 'Write to your landlord and keep the message. Ohio’s ORC 5321.04 holds owners to keeping supplied appliances in good and safe working order and to providing reasonable hot water. Many doubles on Mount Adams have a heater per side, so say which unit is out. We fix water heaters, not leases, so the owner is the one who books us.',
    },
  ],
  overrides: {
    ctaLine: 'Water heater repair for Mount Adams homes, doubles and flats',
    band1Heading: 'Common Water Heater Problems in Mount Adams Homes and Apartments',
    commonSituations: [
      'A gas heater under a basement stair with a rusted vent connector',
      'Two heaters in a double, one leaking from the bottom',
      'Rusty hot water from a tank nobody has drained in years',
      'A pilot on a gas heater that lights and then goes out',
    ],
    proseSections: [
      {
        title: 'Signs Your Water Heater Needs Repair, and When It Doesn’t',
        body: 'On Mount Adams, the easy checks come first. A tank that several showers emptied reheats on its own, so give it time. The temperature dial on a heater squeezed under a stair gets knocked by whatever is stored there, and an electric heater can lose its breaker. On a gas heater, the supply valve may be shut or the pilot out; relight from the label’s directions, never with any gas smell. Beyond those checks, book us for water collecting at the base, rusty or sulfur-smelling hot water, a rumbling tank, scorched metal near the burner, or a relief valve discharging repeatedly. We diagnose, quote, repair on approval and retest.',
      },
      {
        title: 'Repair or Replace Your Water Heater in Mount Adams?',
        body: 'The label on the heater tells you its install date; the hillside house around it doesn’t. Most of what fails is a single part, from the thermocouple and gas control to the electric elements, anode rod and dip tube, and on a tank that still holds water we swap that part. Once the steel shell leaks, the tank is beyond repair and gets replaced. Both prices come to you together. Stair closets and small Mount Adams basements are tight, so we measure clearance and check the vent before suggesting a new tank.',
      },
    ],
    whyTitle: 'Why Mount Adams Homeowners and Landlords Call Us for Water Heater Repair',
    whyParagraph:
      'Old basements, stair closets and side-by-side doubles are normal work for us on Mount Adams. Licensed, insured technicians quote one flat price, you approve it, and we make it right or you don’t pay.',
    sharedFaqs: [
      {
        q: 'How much does water heater repair cost on Mount Adams?',
        a: 'The part that failed and the heater’s fuel set the price. A gas pilot problem is usually quicker than replacing electric elements, and a tight stair closet can add time. We quote a flat rate after diagnosis and begin only when you say yes.',
      },
      {
        q: 'Should I repair or replace my water heater on Mount Adams?',
        a: 'A dry tank with one dead part gets repaired. Water seeping from the shell means replacement, and with heaters tucked under stairs here, it pays to catch it before it reaches the floor. Reading the label date for us when you call helps, and we explain the fault and give you a price for each route.',
      },
      {
        q: 'Why is my hot water running out early, or missing completely?',
        a: 'Early run-out tends to come from a crust of sediment in the tank bottom, a cracked dip tube, or one electric element gone. A heater giving nothing at all has usually lost its pilot, its thermocouple or gas control, or, on electric, its breaker. Check the breaker and pilot before calling.',
      },
    ],
  },
};
