import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const wintonHills: LocationServiceCopy = {
  localParagraph:
    'Nearly every home in Winton Hills is rented, 97.0% by Census figures, and much of it is housing authority property at Winton Terrace and Findlater Gardens, where furnace upkeep runs through management. That leaves our work here mostly for owners of detached houses and two-family buildings. Electricity heats 58.4% of homes, a count that also takes in heat pumps and baseboard, so we confirm which system the house has before quoting. The price is set before we start, and we’ll say so if a furnace needs nothing.',
  commonIntro:
    'Owners of houses and doubles book a fall visit in Winton Hills after one of these:',
  localFaqs: [
    {
      q: 'I live at Winton Terrace. Can I book a furnace tune-up myself?',
      a: 'No, and you shouldn’t have to. The furnace belongs to the housing authority, so put in a work order with management and describe what you’re noticing: a smell, a noise, weak heat. Inside Cincinnati, rentals where tenants don’t control the heat must stay at 70F once cold weather settles in.',
    },
    {
      q: 'I own a two-family building in Winton Hills. What does a fall visit cover?',
      a: 'Both furnaces, on one trip, on one quote. Each gets the filter, blower, controls, safety switches and a full heating cycle, plus burners and venting on gas units or elements on electric ones. You decide on any repair after seeing its price. Leases are between you and your tenants; we keep to the furnaces.',
    },
  ],
  overrides: {
    ctaLine: 'Fall furnace tune-ups for owners of houses and doubles in Winton Hills',
    band1Heading: 'Signs a Furnace in Winton Hills Is Due for Maintenance',
    commonSituations: [
      'A two-family building where neither furnace has a service date written on it',
      'A tenant reporting a burnt smell from the vents after the first cold night',
      'A detached house bought this year with an electric furnace in a closet',
      'A blower that has started squealing on startup in a rental between tenants',
    ],
    proseSections: [
      {
        title: 'What Furnace Maintenance Includes in Winton Hills',
        body: 'Plenty of units here heat electrically, so a visit may open at the elements and sequencers, yet the base routine never changes. A dirty filter is swapped, the blower wheel cleaned and its motor checked, and the thermostat and low-voltage wiring tested. Every unit’s high limit is proven, and gas units also have the flame sensor and pressure switch proven. On gas we see the igniter light the burners, read the flame, look for cracks in the heat exchanger and confirm the flue drafts. Closet installs get a clearance check, and the visit wraps up with one full heat cycle. Repairs are priced for the owner’s yes before anything is replaced.',
      },
      {
        title: 'When Furnace Maintenance Is Worth It, and When It Isn’t',
        body: 'A fall visit pays an owner back here on a furnace with zero paperwork, in a building just bought, after a tenant mentions scorched air hanging on days into heating, with a squeal or rattle that wasn’t there before, or with cycles quitting early, and lining up several units for one trip stretches the value further. A furnace that had last fall’s tune-up and runs normally can skip this year’s. One that has stopped heating entirely needs Furnace Repair instead, and where we’ve flagged a cracked heat exchanger, set the money aside for replacing that furnace. Heat pump and boiler units fall under separate services. In managed housing, tenants report to management, not to us.',
      },
      {
        title: 'Gas and Electric Furnace Maintenance in Winton Hills',
        body: 'Electricity leads as the heating fuel here, though that count lumps heat pumps and baseboard in with furnaces. An electric furnace in Winton Hills gets each element metered, the sequencers checked for staging the elements on one after another, its wiring inspected for heat-darkened insulation, and airflow confirmed. The gas furnaces make up a big minority, and on those the visit turns to the burners, igniter, flame sensor, gas fitting, heat exchanger and vent pipe.',
      },
    ],
    whyTitle: 'Why Landlords in Winton Hills Book Furnace Maintenance With Us',
    whyParagraph:
      'Owners here want one trip, one quote and a straight word on each unit. Our technicians hold licenses and insurance and pass background and drug screening. Flat prices get approved first, and weekends cost no extra.',
    sharedFaqs: [
      {
        q: 'How is a furnace tune-up priced for a rental in Winton Hills?',
        a: 'Per furnace, at a flat rate you see before we start. Gas or electric and how easy the unit is to reach set it, and a building’s furnaces can share one quote. Anything we find that needs fixing is priced on its own and waits for the owner’s yes.',
      },
      {
        q: 'When should landlords schedule furnace maintenance?',
        a: 'Every fall, once a year. Aim for before the normal first freeze, which the National Weather Service puts around October 25 for Cincinnati. Checking every unit in the same month gives you one date to track and catches problems before tenants are depending on the heat.',
      },
      {
        q: 'What can a tenant or owner do between visits?',
        a: 'Swap a dirty filter, keep vents and returns unblocked, change thermostat batteries and keep the furnace closet free of boxes. In managed units, check the lease; management may want even filters left to them. Only a technician should open the burner section or work the gas valve.',
      },
    ],
  },
};
