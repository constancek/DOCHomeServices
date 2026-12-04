import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const california: LocationServiceCopy = {
  localParagraph:
    'Heat pumps are a smaller part of the picture in California. Census figures show 76.9% of homes on gas, 12.9% on electricity and 9.3% on propane, and the electric figure also includes furnaces and baseboard. Where we do find a heat pump, it’s usually backed by a gas or propane furnace in a mid-century single-family house. Location matters here as well, because low ground near the Little Miami and the Ohio means flood water can reach basement equipment. Whatever the setup, we find the fault and price the fix before any work.',
  emergencyParagraph:
    'January nights at the Cincinnati airport average lows near 23F, per NOAA normals. When a California house loses heat in that cold, babies, older relatives and anyone sick feel it first. We repair heat pumps and their furnace backups, with most calls handled the same day and weekend visits available.',
  commonIntro:
    'California heat pump calls usually mean a dual fuel system in a mid-century house, and sometimes equipment that has sat in river water. The four we see most:',
  localFaqs: [
    {
      q: 'The river reached my California basement. Is my heat pump safe to run?',
      a: 'Don’t turn it on yet. The National Weather Service says Little Miami backwater floods basements in California once the Ohio reaches 56.5 feet at Cincinnati. If the air handler or furnace sat in that water, keep its breaker off until we’ve inspected the wiring and controls.',
    },
    {
      q: 'Do I need a permit to replace a heat pump in California?',
      a: 'Yes. Even out along Kellogg Avenue you’re inside Cincinnati city limits, and the city’s Department of Buildings & Inspections issues the mechanical permit for new heating and cooling equipment. We file it when we replace a heat pump. Fixing the one you have now only needs your approval of the price.',
    },
  ],
  overrides: {
    ctaLine: 'Heat pump and furnace backup repair in California',
    band1Heading: 'Common Heat Pump Problems in California Homes',
    commonSituations: [
      'A heat pump backed by a propane furnace that won’t switch over',
      'An air handler in a basement that took on Little Miami backwater',
      'An outdoor unit iced solid after freezing rain',
      'A mid-century house where the gas furnace runs and the heat pump doesn’t',
    ],
    proseSections: [
      {
        title: 'Signs Your Heat Pump Needs Repair, and When It Doesn’t',
        body: 'Try the simple things before calling. Make sure the thermostat says heat, fit a clean filter and check both breakers, the one for the outdoor unit and the one for the indoor furnace or air handler. Outside, clear leaves, snow and ice away from the unit’s sides so it can pull air. During defrost you’ll see steam and some frost, and the fan may stop for a few minutes; that is normal, so leave it be. If the heat comes back, you don’t need us. Call when the ice never clears, the unit won’t switch out of cooling, or there’s a grinding noise outside. If you smell gas or propane, leave the house and call from outside.',
      },
      {
        title: 'Repair or Replace Your Heat Pump in California?',
        body: 'Weigh it on the heat pump itself, not on when the house was built. California’s houses are mostly mid-century, but the heat pump outside may be far newer, and a bad fan motor or defrost control on it is worth fixing. A refrigerant leak or a failed compressor on an older unit is when we price replacement next to repair. Flood exposure can tip that call too, since equipment that sat in water may not be worth saving. Because the furnace covers for a weak heat pump, a gas or propane bill climbing in an ordinary month is often the first clue that it’s failing.',
      },
    ],
    whyTitle: 'Why California Homeowners Call Us',
    whyParagraph:
      'We repair heat pumps paired with gas and propane furnaces, and we know what river water does to basement equipment in California. Licensed, drug-tested technicians come out the same day on most calls.',
    sharedFaqs: [
      {
        q: 'How much does heat pump repair cost in California?',
        a: 'It depends on the fault. A seized outdoor fan motor is one kind of job; a heat pump that sat in floodwater may need its controls tested part by part. We give you one flat-rate price to approve before starting, and weekend visits don’t carry overtime.',
      },
      {
        q: 'Should I repair or replace my California heat pump?',
        a: 'Look at the unit, not the house. A young heat pump with one bad part is usually a repair. If it’s older and the compressor has failed, the refrigerant keeps leaking or it’s been under water, we quote replacement too and you pick between the two prices, with financing available either way.',
      },
      {
        q: 'Why does my California heat pump blow cool air in winter?',
        a: 'Some coolness is normal, because heat pump air feels mild compared with a gas or propane furnace. Cold air is not. If the outdoor unit is frozen over or not running, or the furnace backup never kicks in, something has failed and we should look at it.',
      },
    ],
  },
};
