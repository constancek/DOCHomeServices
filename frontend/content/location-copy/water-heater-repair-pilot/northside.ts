import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const northside: LocationServiceCopy = {
  localParagraph:
    'Northside is mostly owner-occupied single houses, and gas service is common, so plenty of calls here are a basement gas tank that quit. Census figures show 57.3% of the housing predates 1940, which often means an old flue connection and a shutoff valve that sticks when you need it. Another third went up between 1940 and 1979. We test the burner, the controls and the tank itself, then give you a flat price before any work.',
  emergencyParagraph:
    'If water is spreading across a Northside basement floor from the tank, shut the cold supply valve on top, then the gas valve or breaker. If you smell gas, leave without touching a switch and phone Duke Energy once outside. If a carbon monoxide alarm sounds, everyone gets out before anything else. Homes with babies or older relatives shouldn’t wait on a lost water heater, and we come the same day on most calls, weekends included.',
  commonIntro:
    'Northside water heater calls are mostly gas tanks in older single-family basements. These are the ones we see most:',
  localFaqs: [
    {
      q: 'My Northside basement flooded and the water heater sat in it. Is it safe?',
      a: 'Don’t use it until it’s checked. Floodwater can ruin a gas heater’s burner and controls or an electric heater’s wiring, and the June 2019 storm put water in basements around Kirby and Virginia Avenues. Keep the gas or power off, and we’ll inspect it and tell you whether to repair or replace.',
    },
    {
      q: 'Do I need a permit to replace a water heater in Northside?',
      a: 'Yes. The City of Cincinnati Department of Buildings & Inspections requires a permit and inspection for new and replacement plumbing, and an Ohio-licensed plumber has to do the work, so we pull the permit as part of the job. A straight repair to the heater you already have, like a new thermocouple, is a different matter and is handled on the visit.',
    },
  ],
  overrides: {
    ctaLine: 'Northside water heater repair, gas and electric',
    band1Heading: 'Common Water Heater Problems in Northside Homes',
    commonSituations: [
      'A gas tank in a pre-1940 basement rumbling as it heats',
      'A pilot that won’t stay lit after the thermocouple wore out',
      'Rusty hot water from a tank whose anode rod is used up',
      'A shutoff valve that won’t close when the tank starts to leak',
    ],
    proseSections: [
      {
        title: 'Signs Your Water Heater Needs Repair, and When It Doesn’t',
        body: 'Before booking, try the easy fixes, since a few of them cost nothing. Several baths or a laundry day can empty a tank, and it reheats with time. A box shoved against the heater in a crowded basement can turn the dial down, so check that it still sits where you set it. Electric heaters stop cold on a tripped breaker. Gas heaters need the valve on the gas line open and the pilot burning; the label shows how to relight it, but skip that if the basement smells of gas. Call when the tank leaks, the hot water turns brown or smells of sulfur, or the pilot won’t stay lit, and we test it and quote it before any repair.',
      },
      {
        title: 'Repair or Replace Your Water Heater in Northside?',
        body: 'A house in Northside may be from 1900, but its heater is a separate question; the label tells you when it went in. Thermocouples, gas valves, relief valves, dip tubes and anode rods are all repairs, and on a sound tank they’re worth doing. Rust and water seeping from the tank body mean it’s done. We price both ways and you decide, with no push toward a new heater. If a replacement needs gas line or vent changes, those are in the quote. And if your relief valve keeps opening, we check the pressure before blaming the valve.',
      },
    ],
    whyTitle: 'Why Northside Homeowners Call Us for Water Heater Repair',
    whyParagraph:
      'Basements in Northside hold plenty of older gas tanks, and we repair those and electric heaters alike. A licensed, background-checked technician quotes a flat price first, and if we don’t make it right, you don’t pay.',
    sharedFaqs: [
      {
        q: 'What does it cost to fix a water heater in Northside?',
        a: 'The part and the fuel, gas or electric, decide it. A thermocouple is a small job; replacing a gas control valve is a bigger one. We diagnose first and then quote one flat rate, which you approve before anything starts. Weekend visits come with no overtime fees.',
      },
      {
        q: 'Should I repair or replace my Northside water heater?',
        a: 'If the tank is dry and the heater is fairly new by its label, fix the part that failed. A leaking tank body means replacement. Rust weeping from the seams usually means the tank is going too. We quote both options and leave the choice to you.',
      },
      {
        q: 'Why does my Northside hot water run out fast or not show up at all?',
        a: 'Sediment is the usual cause of a gas tank running short; it settles on the bottom and you’ll hear popping. A cold tap with no hot water at all often means the pilot is out or the gas valve is closed. If the pilot won’t relight and stay lit, call us.',
      },
    ],
  },
};
