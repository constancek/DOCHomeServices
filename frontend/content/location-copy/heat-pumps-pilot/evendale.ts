import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const evendale: LocationServiceCopy = {
  localParagraph:
    'In Evendale a heat pump most likely shares the work with a gas furnace in a dual fuel setup. Census figures show 84.5% of homes heat with gas and only 14.2% with electricity. Every home in the village is a single-family house, most built between 1980 and 1999, so the original equipment has usually been replaced at least once. We check both halves of the dual fuel pairing and quote the fix before any work begins.',
  emergencyParagraph:
    'January lows at the Cincinnati airport average close to 23F, per the National Weather Service. If the heat pump stops and the furnace doesn’t step in, the house loses warmth quickly, hardest on a baby, a grandparent or anyone sick. We fix heat pumps and their dual fuel controls, often the day you call, weekends too.',
  commonIntro:
    'Evendale heat pump calls usually involve a dual fuel system in a single-family house from the 1980s or 1990s. These four come up most:',
  localFaqs: [
    {
      q: 'Does Evendale require a permit for a new heat pump?',
      a: 'Yes. The Village of Evendale Building Department requires a permit for HVAC work, using its mechanical permit application, and residential HVAC jobs need a site plan rather than drawings. We file the application for a replacement, so you don’t have to. Repairs to your existing heat pump are quoted on the visit.',
    },
    {
      q: 'My Evendale heat pump runs, but the gas furnace never kicks in. What’s wrong?',
      a: 'In a dual fuel system the thermostat or a control board decides when the furnace takes over from the heat pump. If that handoff fails, the heat pump keeps running on the coldest nights and the house falls behind. It can be the thermostat setup or the furnace itself, and we test both.',
    },
  ],
  overrides: {
    ctaLine: 'Evendale dual fuel and heat pump repair, priced first',
    band1Heading: 'Common Heat Pump Problems in Evendale Homes',
    commonSituations: [
      'A heat pump that won’t hand off to the gas furnace on a frigid night',
      'An outdoor unit on low ground along Mill Creek that took on water',
      'A 1980s house where the heat pump runs but the upstairs stays cold',
      'A heat pump stuck on cool after a reversing valve fault',
    ],
    proseSections: [
      {
        title: 'Signs Your Heat Pump Needs Repair, and When It Doesn’t',
        body: 'Try a few things before booking. Make sure the thermostat mode shows heat, and replace a filter that has turned gray. In a dual fuel house the condenser has its own breaker and the furnace has another, and a trip on either one stops the heat, so check both. Outside, clear leaves and snow from around the condenser. A thin layer of frost, a wisp of vapor and a fan that stops for a few minutes add up to a normal defrost, not a breakdown. If the house warms up again after those checks, we aren’t needed. Call us if the coil stays packed in ice or the fan never turns. If you smell gas by the furnace, get everyone out and call the gas company from the yard.',
      },
      {
        title: 'Repair or Replace Your Heat Pump in Evendale?',
        body: 'Read the date on the condenser label, because the age of the house is a poor guide here. The median house in Evendale was built in 1982, and many have had the heat pump swapped since. On a young unit, a bad capacitor or fan motor gets fixed. On an aging one, leaking refrigerant or a dead compressor gets a replacement quote written next to the repair quote. Gas backup can hide a struggling heat pump, since the furnace fires more often and the gas bill climbs while the electric bill barely moves. If Mill Creek water got into the condenser, leave the breaker off until we inspect it.',
      },
    ],
    whyTitle: 'Why Evendale Homeowners Call Us',
    whyParagraph:
      'Evendale is a village of owner-occupied houses with gas heat, and we repair the heat pumps paired with those furnaces. Family owned since 1993, we send licensed technicians and agree the flat-rate price before work.',
    sharedFaqs: [
      {
        q: 'What does heat pump repair cost in Evendale?',
        a: 'It depends on the fault we find, because the jobs range widely in time. Swapping a capacitor is quick, while sorting out a dual fuel handoff or chasing a refrigerant leak takes longer. Whatever it turns out to be, you see one flat price and approve it before any part is changed, and Saturday and Sunday calls cost the same as weekday ones.',
      },
      {
        q: 'Should I repair or replace my Evendale heat pump?',
        a: 'If the unit is young and one part went bad, fix it. If it is older, with a seized compressor or refrigerant that won’t stay in, look at a new one. With 84.5% of homes in Evendale on gas, most owners have a furnace carrying the house while they think it over, so nobody has to rush.',
      },
      {
        q: 'Why does my Evendale heat pump blow cool air in winter?',
        a: 'Usually it’s working as designed. You are used to furnace heat, which comes out hot, and a heat pump in mild weather sends milder air, which is how it should feel. Cold air while the condenser is frozen over or silent is different and means a part failed, and a furnace that won’t step in on a bitter night points to the dual fuel control.',
      },
    ],
  },
};
