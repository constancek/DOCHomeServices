import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const mountAuburn: LocationServiceCopy = {
  localParagraph:
    'Mount Auburn, known in its earliest days as Keys’ Hill, mixes some of the oldest houses in Cincinnati with apartment buildings finished in the last decade or so, and its sump pump trouble splits the same way. Census figures place more than half the homes at 1939 or earlier, and in those the pit and pump arrived generations after the walls, often powered by a cord draped to a borrowed receptacle and drained by a pipe that took the easy route outside. The newer buildings instead carry a builder’s pump that is quietly aging. About two in three units are rented, so owners usually call us, and we run their pump in its pit before quoting a flat figure.',
  emergencyParagraph:
    'Let a pump stall in a hard rain and the pit spills over, sending water first to the furnace and the water heater on the lowest floor. When that same storm knocks out the electricity, a pump with no standby on battery power just stops. Water bubbling from a floor drain instead of the pit is likely a sewer issue, reported by City of Cincinnati homes to the Metropolitan Sewer District within 48 hours, and we get to most failed pumps that day, weekends too.',
  commonIntro:
    'Century-old houses split into flats and recently built apartment blocks on the hill each give off their own warning signs, and these are the ones we hear most.',
  localFaqs: [
    {
      q: 'My sump pump in Mount Auburn runs off an extension cord. Should that worry me?',
      a: 'It should, because a cord laid across a damp floor gets kicked loose, soaked or tripped over, and a pump without power moves no water at all. Pumps in the oldest houses on this hill were usually wired in long after everything else, so our plumber checks how the motor is fed and where the discharge leads, and quotes any change before touching it.',
    },
    {
      q: 'Who books a sump pump repair for a rented flat in Mount Auburn?',
      a: 'The owner or managing agent does, so report standing water or a pump that won’t quit to them in writing and keep a copy. In Ohio, ORC 5321.04 (A)(4) requires landlords to keep the plumbing fixtures and appliances they supply in good and safe working order. Once they call, we come and run the pump; leases stay a matter between you and them.',
    },
  ],
  overrides: {
    ctaLine: 'Sump pump repair and standby pumps from the old houses to the new buildings of Mount Auburn',
    band1Heading: 'Signs You Need Sump Pump Service in Mount Auburn',
    commonSituations: [
      'A pump added generations after the house went up that hums yet moves nothing',
      'Damp plaster and a musty odor on the bottom floor of a converted house',
      'A builder’s pump in a recent apartment building that has started running nonstop',
      'A discharge pipe on an old house that chokes with leaves every autumn',
    ],
    proseSections: [
      {
        title: 'Sump Pump Repair or Replacement in Mount Auburn',
        body: 'In the oldest houses of Mount Auburn, repair usually means a float that sticks, a check valve that has quit closing, or a discharge pipe clogged somewhere along its improvised path, and each can be fixed without replacing a motor that still runs strong. The newer buildings call for a different conversation, since the builder’s pump has worked through every storm since the ribbon was cut and is beginning to grind or short-cycle. Once a motor runs without pause, rattles, or slips behind when rain is heavy, paying for parts seldom lasts, and a new pump is the wiser purchase. Our plumber prices the repair and the replacement side by side, and the owner decides with both numbers in hand.',
      },
      {
        title: 'Sump Pump Installation and Battery Backup in Mount Auburn',
        body: 'Installs on this hill often begin by undoing the shortcuts of the last one. We study the pit and the drainage, size the motor to the water that actually collects, because an undersized pump can’t keep pace, and steer the discharge away from the walls rather than letting it soak back toward the house, which matters on ground that has been known to slip near Alma Street. From there we set a submersible or pedestal model, connect the pipe through a check valve, and make sure the float rides freely. A standby pump on battery power earns its place in any building that has taken water, since the worst storms tend to cut power, and we finish by filling the pit and watching a full run.',
      },
      {
        title: 'Why Sump Pumps Fail in Mount Auburn',
        body: 'Breakdowns on this hill trace to five culprits, a float hung up on debris, an outlet pipe choked with silt or ice, electricity lost in a squall, a motor overmatched by its pit, and years of wear. In Mount Auburn, the oldest houses lean toward clogged pipes and power lost through makeshift cords, while the newer buildings lean toward age. In either kind of building, check that the cord is plugged in and the breaker or receptacle hasn’t tripped, then pour a bucket of water into the pit to see whether the motor responds.',
      },
    ],
    whyTitle: 'Why Residents and Landlords in Mount Auburn Call Us for Sump Pump Service',
    whyParagraph:
      'Our plumbers hold licenses and run each pump in its pit until the part that truly failed turns up. Owners approve a flat figure before anything new is opened, and we confirm the float and check valve work, suggest a battery standby where water has come in before, and fix most failures that day.',
    sharedFaqs: [
      {
        q: 'How long does a sump pump typically last in Mount Auburn?',
        a: 'Most give about 7 to 10 years, and one past that age that runs without pause, starts making new sounds or can’t keep up should be checked before the next big storm. That goes for builder’s pumps in the newer buildings as much as the replacements in older houses, because a motor wears with use rather than with the age of the walls around it.',
      },
      {
        q: 'Why do sump pumps fail in the older buildings of Mount Auburn?',
        a: 'Nearly every breakdown here comes from a float caught on grit, an outlet pipe packed with silt or frozen through, a squall that kills the electricity, an overmatched motor, or long years of service. Where the pump was added late, as in so many houses on this hill, the power supply and the drainage route are the weak links, and a battery standby carries the pit through outages.',
      },
      {
        q: 'How much water can a sump pump move in Mount Auburn?',
        a: 'That depends on the motor’s horsepower and on how high the water must be lifted to clear the building, so one pump does less on a tall lift than on a short one. Our plumber sizes the pump to what your pit actually collects, and a second pump on battery power adds capacity for the heaviest storms while covering outages too.',
      },
    ],
  },
};
