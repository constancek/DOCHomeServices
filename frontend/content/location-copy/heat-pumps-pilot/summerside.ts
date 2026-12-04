import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const summerside: LocationServiceCopy = {
  localParagraph:
    'Nearly every Summerside home went up between 1960 and 1999, so the heat pump outside is rarely the house’s first system. Census figures show 38.2% of homes heat with electricity, which takes in electric furnaces and baseboard too, and most of the rest use gas. About a third of homes are in apartment buildings of five or more units, where the call often goes through management rather than the person living there. Whoever books, we find the fault, explain it and give a price before any work.',
  emergencyParagraph:
    'Freezing nights are routine here: NOAA’s Cincinnati airport normals show close to 100 a year at 32F or lower. If a heat pump in Summerside dies on one, keep an eye on infants, grandparents and anyone unwell while the rooms cool. We fix heat pumps and their electric or gas backup, same day on most calls, weekends too.',
  commonIntro:
    'Summerside calls come from houses and townhomes off Summerside Road and from the larger apartment buildings. These four lead:',
  localFaqs: [
    {
      q: 'Who issues heat pump permits for a Summerside address?',
      a: 'Summerside isn’t a city or village; it sits in unincorporated Union Township in Clermont County. That means county rules rather than a city building department. We confirm the requirement for your address and handle the permit for any replacement, so you don’t have to chase the paperwork.',
    },
    {
      q: 'I rent an apartment in Summerside and the heat pump won’t keep up. What should I do?',
      a: 'Report it to the leasing office or landlord in writing and keep a copy. Ohio law (ORC 5321.04) requires landlords to keep the heating they supply in good and safe working order. Management decides who does the repair, and if they send us, we fix it. We fix heat pumps, not leases.',
    },
    {
      q: 'Our Summerside townhome’s heat pump sits right next to the neighbors’. Could theirs be causing my problem?',
      a: 'Rarely. Each outdoor unit runs its own system, so a neighbor’s unit won’t stop yours. Make sure you’re looking at the right one, though: in rows of matching units, owners sometimes reset or clear the wrong one. We confirm which unit is yours before testing it.',
    },
  ],
  overrides: {
    ctaLine: 'Heat pump repair for Summerside houses, townhomes and apartments',
    band1Heading: 'Common Heat Pump Problems in Summerside Homes',
    commonSituations: [
      'A 1980s house with a replacement heat pump losing refrigerant',
      'A townhome outdoor unit in a row of identical units, iced over and not defrosting',
      'An apartment closet air handler with a filter nobody has changed in months',
      'A dual fuel system where the gas furnace kicks on too early and runs up the gas bill',
    ],
    proseSections: [
      {
        title: 'Signs Your Heat Pump Needs Repair, and When It Doesn’t',
        body: 'A Summerside owner or tenant can rule out the easy stuff first. Switch the thermostat to heat if someone left it on cool or off, then slide out the filter and replace it if it’s gray. Next, look at the panel: the outdoor unit and the air handler are on separate breakers, so check both. Outside, kick snow and leaves away from the outdoor cabinet. Steam and light frost with the fan resting a few minutes is the defrost cycle at work, not a fault. When heat comes back, you don’t need us. A unit that stays iced or a fan that won’t spin means call, and since we price first, nothing starts until you approve.',
      },
      {
        title: 'Repair or Replace Your Heat Pump in Summerside?',
        body: 'The heat pump’s condition decides it, not the house’s age. A house in Summerside from 1975 may have a heat pump installed recently, and a failed capacitor or reversing valve coil on that unit is a repair. A dead compressor, or refrigerant leaking again after a recharge, is when we price replacement next to repair so you can compare, and if you replace, we handle the permit. Your bill can tip you off early: if your Duke Energy Ohio bill climbs during a month of ordinary weather, the electric backup heat is probably doing what the heat pump no longer can.',
      },
    ],
    whyTitle: 'Why Summerside Homeowners and Residents Call Us',
    whyParagraph:
      'Summerside homes are mostly 1960s to 1990s houses and apartments, and close to four in ten heat with electricity. We repair those heat pumps, price each job before starting and charge no overtime.',
    sharedFaqs: [
      {
        q: 'How much does heat pump repair cost in Summerside?',
        a: 'It comes down to the fault. A worn contactor is quick to replace; a refrigerant leak in an older coil takes more time to find and fix. We diagnose, quote a flat rate and only start once you approve it. Weekend calls carry no overtime fees.',
      },
      {
        q: 'Should I repair or replace my Summerside heat pump?',
        a: 'Repair it when one part has failed on an otherwise healthy unit, because a single fix buys more years from equipment that still runs well. Replacement is worth pricing when the compressor fails or refrigerant keeps leaking on an older system. Houses here mostly date from 1960 to 1999, but the age of the house says little about the equipment, so we read the heat pump’s own label and quote both.',
      },
      {
        q: 'Why does my Summerside heat pump blow cool air?',
        a: 'Many Summerside families moved to a heat pump after years of gas heat, and its supply air runs lukewarm by comparison, which on its own is fine. With dual fuel, the gas furnace ought to kick in on the coldest days to make up the difference. Truly cold vents while the outside unit sits frozen or silent point to a fault.',
      },
    ],
  },
};
