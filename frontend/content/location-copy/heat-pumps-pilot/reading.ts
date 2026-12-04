import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const reading: LocationServiceCopy = {
  localParagraph:
    'In Reading, most heat pumps we repair work alongside a gas furnace, since gas heats the large majority of homes. Census figures show 70.8% of homes in Reading on gas and 26.6% on electricity, which also counts electric furnaces and baseboard. The median house was built in 1956, and a lot of homes sit in Mill Creek’s mapped floodplain, so basement air handlers and outdoor units in low yards are part of the job. We locate the fault and give you the price before any work starts.',
  emergencyParagraph:
    'NOAA’s 1991-2020 normals put January lows at the Cincinnati airport near 23F, cold enough that a house loses its warmth fast. When a heat pump in Reading quits and its backup gas furnace also fails to fire, infants, elderly relatives and anyone sick in the home feel it first. Our technicians repair heat pumps and dual fuel systems same day on most calls, weekends included.',
  commonIntro:
    'Reading heat pump calls mostly come from 1940s and 1950s houses with a gas furnace backing up the heat pump, plus apartments. These come up most:',
  localFaqs: [
    {
      q: 'Our Reading basement flooded from Mill Creek. Can we run the heat pump?',
      a: 'Not until it’s been checked. If water reached the air handler, the furnace or the outdoor unit, switch the system off at the breakers and leave it off. Flood water damages controls and motors, and running wet equipment can make things worse. We inspect it, tell you what can be saved, and price the repair.',
    },
    {
      q: 'Does Reading require a permit to replace a heat pump?',
      a: 'Yes. The City of Reading lists HVAC units among the work that needs a permit. Projects go to the city’s zoning official first, and then to XPEX, which runs the building department for the city. We take care of that filing when we replace a unit, so you don’t have to deal with either office yourself. If the heat pump you already have only needs a repair, we quote that at the house instead.',
    },
    {
      q: 'I rent an apartment in Reading and the heat pump isn’t keeping up. Who fixes it?',
      a: 'The owner of the building fixes it. Under Ohio’s ORC 5321.04, a landlord in Reading who provides the heating system must keep it in good and safe working order and supply reasonable heat. Check that your thermostat sits on heat, then write to the manager describing what the unit is doing. The owner books the call from there, since we fix heat pumps, not leases.',
    },
  ],
  overrides: {
    ctaLine: 'Heat pump and dual fuel repair for Reading homes and apartments',
    band1Heading: 'Common Heat Pump Problems in Reading Homes',
    commonSituations: [
      'A 1950s Reading house where the gas furnace has taken over the heating entirely',
      'An air handler in a basement that took on water from Mill Creek',
      'A heat pump outdoor unit in a low back yard sitting in ice that won’t melt',
      'An apartment heat pump stuck running backup heat around the clock',
    ],
    proseSections: [
      {
        title: 'Signs Your Heat Pump Needs Repair, and When It Doesn’t',
        body: 'Look at the thermostat first, since heat is the only mode that heats. Hold the filter up to a window, and if it’s matted gray, change it. In the panel, the outdoor unit and the furnace each have their own breaker; one reset is fine, but a second trip is our job. Rake leaves away from the outdoor unit and knock off snow, and don’t worry if it steams and frosts over a little while its fan rests, because that is defrost. Warm air back means you don’t need us. Ice that stays, a unit locked in cooling, a grinding fan, or a furnace that won’t light all need a visit, and we quote before we repair.',
      },
      {
        title: 'Repair or Replace Your Heat Pump in Reading?',
        body: 'A 1956 house can easily have a heat pump installed a few years ago, so judge the unit and ignore the deed. On a younger system, a burned-out fan motor or a failed defrost control is a straightforward fix. When an older outdoor unit loses its compressor or won’t hold refrigerant, the choice is less clear, so we write up repair and replacement prices side by side. Mill Creek is the wild card in Reading, because gear that sat in flood water often isn’t worth rebuilding whatever its age. If a unit is replaced, we handle the city permit. In a dual fuel house, the Duke Energy gas bill is your early warning: if it climbs on mild days, the furnace is picking up work and the heat pump is slacking.',
      },
    ],
    whyTitle: 'Why Reading Homeowners and Landlords Call Us',
    whyParagraph:
      'Reading has more renters than most suburbs, and Mill Creek flooding adds its own problems. We repair heat pumps for owners and landlords alike, with licensed, drug-tested technicians and a price approved before work starts.',
    sharedFaqs: [
      {
        q: 'How much does heat pump repair cost in Reading?',
        a: 'The failed part and the shape of the rest of the system set the figure. Replacing a pitted contactor is quick; a new blower motor or chasing a coil leak means more hours and more parts. Our technician pins down the fault, names one flat rate, and waits for your go-ahead.',
      },
      {
        q: 'Should I repair or replace a Reading heat pump?',
        a: 'If one part failed on a heat pump that’s otherwise sound, repair it. If an older unit needs a compressor, keeps leaking, or sat in flood water, we price replacement next to the repair so you can weigh them. Financing is available if you replace.',
      },
      {
        q: 'Why does my Reading heat pump blow cool air?',
        a: 'Heat pump air runs milder than the hot rush from a gas furnace, so a palm at the vent can call it cool when it’s fine. Truly cold air, with ice locked on the outdoor unit or the unit not running, is a breakdown. In a dual fuel house, the gas furnace should take over.',
      },
    ],
  },
};
