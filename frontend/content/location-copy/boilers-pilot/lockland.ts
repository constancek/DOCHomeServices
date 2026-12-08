import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const lockland: LocationServiceCopy = {
  localParagraph:
    'Lockland has plenty of boiler work because nearly half its homes, 47.9% by Census figures, were built in 1939 or earlier, when radiators were how a house got its heat. Houses from that era were built for hot water or steam, and plenty still run on it. Typical calls are a pump that has stopped, pressure that won’t hold, or upstairs rooms running cold. We trace it to the failed part, and you hear the price before we start.',
  emergencyParagraph:
    'When a Lockland boiler fails and the night drops toward January’s normal low of about 23F (NOAA, CVG station), the people most at risk are babies, older relatives and anyone already sick. The house itself is at risk too, since radiator piping in an unheated house can freeze in a long cold spell. Most no-heat calls are answered the same day, including weekends.',
  commonIntro:
    'Lockland’s boiler calls come mostly from pre-1940 houses, with some from apartment buildings on a single boiler. These are the usual ones:',
  localFaqs: [
    {
      q: 'Is a state boiler inspection required for my Lockland house?',
      a: 'No. ORC 4104.04 exempts boilers in private homes and in buildings with fewer than six units, provided steam stays at or under 15 psi and hot water at or under 160 psi. A yearly service is still your call, and we recommend one before the cold sets in.',
    },
    {
      q: 'My Lockland landlord hasn’t fixed the radiators. What are my rights?',
      a: 'Ohio landlords must keep the heating equipment they provide in good and safe working order and supply reasonable heat, under ORC 5321.04. Put your request in writing and date it. We fix boilers, not leases; the owner arranges and approves our visit.',
    },
  ],
  overrides: {
    ctaLine: 'Boiler and radiator repair for older Lockland homes',
    band1Heading: 'Common Boiler Problems in Lockland Homes',
    commonSituations: [
      'Second-floor bedrooms in a pre-1940 house that never get as warm as the rooms downstairs',
      'A steam boiler whose sight glass shows low water and keeps shutting the burner off',
      'A circulator pump that has seized after sitting idle all summer',
      'Radiator valves weeping at the stem in a house where nobody has serviced them in years',
    ],
    proseSections: [
      {
        title: 'Signs Your Boiler Needs Repair, and When It Doesn’t',
        body: 'Start with a radiator that’s cool along its top: open its small valve with a radiator key until water shows, then close it. On a hot water boiler, bleeding can leave the pressure low, so read the dial and feed in water if it needs it. Then set the thermostat above room temperature and check the boiler’s power switch, and if the rooms warm up, you’re done. Book us if the dial sinks again, it kettles or bangs, water collects at it or a radiator valve, it locks out on a code, the flame burns yellow, or one zone stays cold. If you smell gas, walk out, touch no switches, don’t relight, and call the gas company from outside.',
      },
      {
        title: 'Boiler Maintenance or Replacement in Lockland?',
        body: 'The install date printed on the boiler’s label is the number to go by, more than when your Lockland house went up. A healthy boiler keeps working with new pumps, zone valves, igniters and expansion tanks as those parts wear out. A cracked section, a vessel or heat exchanger that leaks, or a fresh repair bill every winter changes the talk, and at that point we write up replacement next to the fix, with financing there if you need it. To keep a good boiler on the healthy side, have it serviced in early fall. The 60 to 90 minute visit covers pressure, the expansion tank, relief valve and safety controls, burner and flue, a leak check, and bleeding every radiator.',
      },
    ],
    whyTitle: 'Why Lockland Homeowners Call Us',
    whyParagraph:
      'Older radiator systems take patience, and in Lockland we see a lot of them. Your technician is licensed and insured, has passed a background check and drug test, and gives you the flat price before any work.',
    sharedFaqs: [
      {
        q: 'How much will my Lockland boiler repair cost?',
        a: 'That depends on what failed. A lockout reset or bleeding air is quick; replacing a circulator or a leaking cast-iron section is a longer job with more parts. We tell you the cause and a flat-rate price, and only start once you say yes.',
      },
      {
        q: 'Repair or replace an old boiler in Lockland?',
        a: 'If one part failed and the boiler isn’t leaking from the vessel, repair makes sense, since controls, pumps and valves are routine parts to replace. When the heat exchanger or a section leaks, or you are calling us every winter, we show you a replacement quote next to the repair.',
      },
      {
        q: 'Why do the upstairs radiators in my Lockland house stay cold?',
        a: 'In a house that age the top floor is the last stop for the hot water, so trapped air or a low fill shows up there first. Let the air out of each upstairs radiator, then refill if the dial sits low. If they stay cold after that, usually a radiator valve has seized or the circulator is wearing out.',
      },
    ],
  },
};
