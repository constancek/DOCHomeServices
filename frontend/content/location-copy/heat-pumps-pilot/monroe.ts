import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const monroe: LocationServiceCopy = {
  localParagraph:
    'More than half of Monroe’s homes were built in 2000 or later, 53.3% by Census figures, so plenty of heat pumps here went in with the house and have now run for two decades or more. Gas heats 60.8% of homes, so many heat pumps here work alongside a furnace as backup, while electricity, which also counts electric furnaces and baseboard, heats about a third. Monroe sits in both Butler and Warren counties, and we cover both sides. You see the price before we start.',
  emergencyParagraph:
    'NOAA normals show about 100 nights a year at or below freezing around Cincinnati. When a heat pump in Monroe stops on one of those nights, a newborn, an older parent or someone who’s sick is most at risk, so these calls don’t wait. We fix heat pumps, dual fuel systems and air handlers, usually the same day, weekends included.',
  commonIntro:
    'Monroe calls mostly come from subdivision houses built since 2000, where the first heat pump is reaching its later years. These four problems show up most:',
  localFaqs: [
    {
      q: 'Our Monroe house was built in 2003. Is the heat pump original?',
      a: 'Check the data plate on the outdoor unit; the manufacture date is usually printed there or coded into the serial number. If it matches the year the house was built, it’s likely original. Age alone isn’t a reason to replace it. We look at how it runs and what failed, then quote.',
    },
    {
      q: 'Who issues permits for heat pump work in Monroe?',
      a: 'The City of Monroe’s Development Department issues building permits across the city, on the Butler and Warren County sides alike, and National Inspection Corporation inspects for the city. If a replacement needs a permit, we handle it. Repairs to your current unit we price and fix on the visit.',
    },
    {
      q: 'I rent a house in Monroe. Can I book the heat pump repair myself?',
      a: 'Ask your landlord first, in writing. Under ORC 5321.04, an Ohio landlord who supplies heating equipment must keep it in good and safe working order, so the owner normally arranges and pays for the repair. We fix heat pumps, not leases, and we’re happy to work with your landlord directly.',
    },
  ],
  overrides: {
    ctaLine: 'Heat pump repair for Monroe’s newer and older homes',
    band1Heading: 'Common Heat Pump Problems in Monroe Homes',
    commonSituations: [
      'A 2000s subdivision heat pump whose compressor won’t start',
      'A dual fuel system where the furnace runs nonstop and the outdoor unit sits idle',
      'An outdoor coil that freezes solid and never clears',
      'A heat pump stuck in cooling mode on a January morning',
    ],
    proseSections: [
      {
        title: 'Signs Your Heat Pump Needs Repair, and When It Doesn’t',
        body: 'In a newer house in Monroe, the first suspect is usually the thermostat, so make sure it says heat, not cool or off. Then check the filter, both breakers (outdoor unit and indoor air handler) and the ground around the outdoor unit for snow or drifted leaves. It also helps to know what normal looks like: frost, a little steam and a fan that stops for a minute or two are part of defrost. If one of those fixes it, you don’t need us. Call us when the coil stays caked in ice, the auxiliary heat light won’t clear or the outdoor fan grinds. We diagnose and explain, and you approve the price first.',
      },
      {
        title: 'Repair or Replace Your Heat Pump in Monroe?',
        body: 'Go by the heat pump’s condition, not the year the subdivision went in. A unit in Monroe from the 2000s with a worn contactor or a weak fan motor can be repaired and keep going. A failed compressor, or a refrigerant leak that comes back, is where the math changes, and we write up two prices, repair and replace. Between visits, watch the electric bill: a sharp rise in an average winter month usually means the heat strips are doing the work the heat pump should. On a dual fuel system the furnace runs more instead. If replacement wins out, we handle the permit.',
      },
    ],
    whyTitle: 'Why Monroe Homeowners Call Us',
    whyParagraph:
      'Monroe grew fast after 2000, and the heat pumps installed then are now old enough to need real repairs. The technicians who handle that work are licensed, insured and background-checked, and they come from a company that has been family owned since 1993.',
    sharedFaqs: [
      {
        q: 'How is heat pump repair priced in Monroe?',
        a: 'By the job, after we find the fault. A stuck reversing valve or a leak takes more time than a bad contactor or a burned wire. We give you one flat-rate price, you approve it, and then we start. Weekend calls carry no overtime fees.',
      },
      {
        q: 'Should I repair or replace an older Monroe heat pump?',
        a: 'If the compressor runs well and the refrigerant charge holds, most single failures are worth repairing. If the compressor is gone or the system leaks again after a recharge, compare the repair price with replacement. We put both on paper, and financing is available if you replace.',
      },
      {
        q: 'Why is my Monroe heat pump blowing cool air?',
        a: 'If you moved from a gas-heated house, heat pump air will feel mild at the vent, and that’s how it works. If the air is cold, and the outdoor unit is frozen over or not running, something has broken. Check the thermostat mode first, then call us.',
      },
    ],
  },
};
