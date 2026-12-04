import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const burlington: LocationServiceCopy = {
  localParagraph:
    'Burlington is mostly recent construction. The Census median year built is 1998, and 46.3% of homes date from 2000 on, which means ductwork and central air were part of the original build almost everywhere. Ductless units are the add-ons, mounted over a bed in the bonus room, high on a sunroom wall, in a finished-basement office, or in a garage people now use as a gym. When the house is rented, the owner or manager arranges our visit, and whoever books it, we explain the fault and settle on one price before any repair.',
  emergencyParagraph:
    'Roughly 21 days a year reach 90F or more, by National Weather Service records, and a bonus room above a hot garage turns dangerous fast without its mini-split, with infants and grandparents feeling it first. If you smell burning or the breaker keeps snapping off, leave the system dead until we look at it. On most calls we’re there the same day, weekends included.',
  commonIntro:
    'In Burlington, a ductless call is usually about one add-on room that the ductwork doesn’t serve. These four turn up most.',
  localFaqs: [
    {
      q: 'My mini-split died after a power outage in Burlington. What now?',
      a: 'Once the lights are back, kill the mini-split’s breaker, wait a bit, and restore it so the board reboots cleanly. If the head still flashes or stays dark, a board or sensor may have taken a hit, and that’s our job. While the outage itself is still on, the call goes to your power company, which depending on the street is Duke Energy Kentucky or Owen Electric.',
    },
    {
      q: 'Who issues the permit for a mini-split replacement in Burlington?',
      a: 'State rules in Kentucky require a permit to replace a heat pump or condensing unit. Since Burlington is unincorporated, Boone County’s Building Department issues the building and HVAC permits here, and we apply for yours. Working on the system you already own needs no permit.',
    },
  ],
  overrides: {
    ctaLine: 'Ductless repairs for bonus rooms and garages in Burlington',
    band1Heading: 'Common Mini-Split Problems in Burlington Homes',
    commonSituations: [
      'The bonus room above the garage warming up with its mini-split running',
      'A builder’s condensate pump that quit and let water run down the drywall',
      'A sunroom head throwing the same code after every restart',
      'A garage unit with its screens and coil furred in dust',
    ],
    proseSections: [
      {
        title: 'Signs Your Mini-Split Needs Repair, and When It Doesn’t',
        body: 'Plenty of calls here end at the handset. Fresh batteries, and setting its screen to cooling or heating mode rather than fan, which only moves air, put a lot of systems back to work. If the handset isn’t the problem, check the panel for a tripped breaker and the outdoor switch box for a pulled disconnect. Airflow is the next suspect, and the filters behind the hinged cover of the indoor unit lift out so a rinse and a full dry can bring it back. Outside, keep mulch, leaves and drifted snow clear of the condenser, and after an outage, cycle the breaker. Water coming from the indoor unit, ice on the lines, an error that keeps coming back or a condenser fan that won’t turn are past those simple checks, and they need us.',
      },
      {
        title: 'Repairing or Replacing a Mini-Split in Burlington',
        body: 'Because the houses are young, many ductless units in Burlington are young too, and most faults on them get repaired, not replaced. Thermistors, fan motors, a control board still sold, a leaking flare connection, a stopped condensate pump and a grimy coil can usually be handled on the first visit. We bring replacement into the conversation for a failed compressor, a leaking coil, breakdowns that stack up, or a discontinued part, and a worn multi-zone system losing one head can tip it too. When you weigh it, go by the install date on the condenser label rather than the age of the house. The choice is yours either way.',
      },
    ],
    whyTitle: 'Why Homeowners in Burlington Choose Us for Mini-Split Repair',
    whyParagraph:
      'We fix the whole ductless setup here, from the head on the bonus-room wall to the condensate pump and the outdoor unit. Licensed, insured, drug-tested technicians quote one flat price, and you approve it before any work.',
    sharedFaqs: [
      {
        q: 'How much does it cost to repair a mini-split in Burlington?',
        a: 'We quote after diagnosing. A stopped condensate pump in a bonus room costs less than a condenser fan motor, and a head over a stairwell takes more setup than one beside a bed. Once the code’s read, you get one flat number, and we start only when you agree.',
      },
      {
        q: 'Is it worth repairing a fairly new mini-split in Burlington?',
        a: 'Usually yes, when a single part has given out. Lots of systems here are young enough that a thermistor, board or fan motor is money well spent. A dead compressor or a leaking coil is different, and then we put a new-system price next to the fix.',
      },
      {
        q: 'Why would a mini-split drip indoors or blow warm air?',
        a: 'Indoor drips usually come from a drain line gummed with sludge, a pump that’s stopped, or filters so dirty the coil freezes. For warm air, check the mode and the filters, and if those are fine, suspect a refrigerant leak or a dead part. Ice on the lines means turn it off and call.',
      },
    ],
  },
};
