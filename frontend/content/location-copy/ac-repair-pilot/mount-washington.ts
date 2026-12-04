import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const mountWashington: LocationServiceCopy = {
  localParagraph:
    'Most homes in Mount Washington are postwar, built from the 1940s through the 1990s, and many sit on hillside lots where a condenser pad can shift. Census figures put 35.8% of homes on electric heat, so plenty of calls here are heat pumps rather than a cooling coil on a gas furnace. With 40.6% of households renting, tenants should report a breakdown to the landlord first, and owners can call us directly. You hear what failed and its price before any work.',
  emergencyParagraph:
    'National Weather Service normals give the Cincinnati area 21 days of 90-plus heat in a typical summer, and a dead AC on one of those days turns a home hot fast. Many Mount Washington households rent, and top-floor tenants in apartment buildings often wait on a landlord while the heat builds. Once the call comes in, a technician usually reaches you the day you ask, Saturday and Sunday no different.',
  commonIntro:
    'Mount Washington runs from 1950s houses to homes and apartments built through the 1990s, much of it on hillside lots. The cooling calls that come in most:',
  localFaqs: [
    {
      q: 'Does Mount Washington’s hillside terrain affect AC equipment?',
      a: 'It can. WCPO has reported backyard slides in Mount Washington, and a 2018 landslide closed Beechmont Avenue, so the ground here does move. On a sloped lot, a condenser pad that shifts can tilt the unit and strain the refrigerant lines. If your pad has moved, have it leveled before a leak follows.',
    },
    {
      q: 'I rent in Mount Washington. Should I call you or my landlord?',
      a: 'Your landlord. Under ORC 5321.04, an Ohio landlord has to keep the air conditioning they supplied in good and safe working order, so the owner normally books and pays for the repair. Check the filter, the breaker and the thermostat mode first, then report what you found. We fix air conditioners, not leases.',
    },
  ],
  overrides: {
    ctaLine: 'Mount Washington AC repair for hillside houses and apartments',
    band1Heading: 'Common AC Problems in Mount Washington Homes',
    commonSituations: [
      'An apartment heat pump from the 1970s or 1980s that won’t leave heat mode',
      'A condenser pad on a sloped yard settling and straining the refrigerant lines',
      'A coil on the gas furnace of a 1950s house frosting over when a clogged filter starves it of air',
      'A rented unit’s air handler closet leaking from a blocked drain',
    ],
    proseSections: [
      {
        title: 'Signs Your AC Needs Repair, and When It Doesn’t',
        body: 'Set the thermostat back to cooling, slide in a fresh filter and flip a tripped breaker once. Heat pump owners should also confirm the thermostat hasn’t been left on emergency heat, a setting that feels exactly like a dead AC. If one of those fixes it, you don’t need us. Bring us in once the outdoor fan sits motionless or frost creeps along the fat copper line, and if the condenser is tilted, leave it switched off until we get there. We open up both units and point out what failed, with a fixed price in front of you, and after your yes, we repair it and read the supply air.',
      },
      {
        title: 'Repair or Replace Your AC in Mount Washington?',
        body: 'A 1950s house here may be on its third air conditioner, so the house date won’t settle it; the condenser’s manufacture date will. Younger than roughly 12 years, with one bad component, it deserves the repair. Past that age, a seized compressor or a coil that leaks refrigerant tips the math toward new equipment, and a heat pump raises the stakes, since its outdoor unit carries both seasons. On a slope, the new pad has to sit level and firm before equipment goes on it, and we pull the City of Cincinnati permit. Whatever you decide, keep the outdoor coil clean in the meantime, because grime stretches every cycle and Duke Energy Ohio meters each extra minute.',
      },
    ],
    whyTitle: 'Why Mount Washington Homeowners Call Us',
    whyParagraph:
      'Mount Washington swings between apartment heat pumps and gas furnace systems on sloping lots, so our technicians work on both kinds every week. They are licensed, pass background checks and drug tests, and they’ll tell you plainly when fixing an old unit is money poorly spent.',
    sharedFaqs: [
      {
        q: 'What does AC repair cost in Mount Washington?',
        a: 'Pricing comes after the diagnosis, because the jobs vary so much. Swapping a capacitor on a heat pump is quick work, while re-leveling a slid condenser and fixing the line leak it caused takes far longer. Either way, one fixed figure goes in front of you before any work, and Saturday or Sunday visits cost no more.',
      },
      {
        q: 'Should I repair or replace my Mount Washington AC?',
        a: 'Keep it if it’s younger than roughly 12 years and only one component quit, and retire it once an older compressor seizes or the indoor coil starts leaking. If the replacement is a heat pump, it has to carry winter too, so size it for heating as well. On sloped lots, include a firm, level pad in the plan for the outdoor unit.',
      },
      {
        q: 'Why is my Mount Washington AC blowing warm air?',
        a: 'Rule out a tripped breaker and a clogged filter on your own. Beyond those two, a bulged capacitor or a slow refrigerant leak explains most cases. Heat pumps add one more: a reversing valve stuck on the heating side sends warm air into the house in July. We find which one before quoting.',
      },
    ],
  },
};
