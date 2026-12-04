import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const northgate: LocationServiceCopy = {
  localParagraph:
    'Northgate’s AC work is mostly in 1960s and 1970s houses, and a lot of them run on electricity. Census figures show 54.5% of homes went up between 1960 and 1979, and electric heat, at 50.3%, edges out gas, so the system we find is as likely a heat pump as a coil on a furnace. Most homes are owner-occupied houses in unincorporated Colerain Township, with some large apartment complexes mixed in where management books repairs. Whoever calls, you get the diagnosis and the price before a single part comes off.',
  emergencyParagraph:
    'Once a house in Northgate loses cooling, keep an eye on older relatives and infants first, because they feel the heat soonest. Cincinnati gets about 21 days a year of 90-degree-plus heat on National Weather Service records, and losing cooling on one of those days gets serious quickly. Heat pumps and gas-furnace central air are both ours to fix, normally the same day you get in touch, including weekends.',
  commonIntro:
    'Northgate is mostly 1960s and 1970s houses, split almost evenly between electric and gas heat. These are the repairs we make most:',
  localFaqs: [
    {
      q: 'My Northgate apartment AC stopped working. Who do I call?',
      a: 'Management first, in writing. In the large complexes, the owner controls the equipment and books the repair, and Ohio law (ORC 5321.04) requires landlords to keep the appliances they supply in good and safe working order. We fix air conditioners, not leases, and we work with managers who need a technician on site.',
    },
    {
      q: 'Is my 1970s Northgate house too old for a new AC?',
      a: 'No. Many houses built here in the 1960s and 1970s had forced-air ducts from the start, which makes replacing central air simpler than in prewar homes. What matters is whether the ducts are sealed and sized for the new unit, and we check that before recommending anything.',
    },
  ],
  overrides: {
    ctaLine: 'Northgate AC repair for heat pumps and central air',
    band1Heading: 'Common AC Problems in Northgate Homes',
    commonSituations: [
      'A heat pump that won’t switch out of heating once June turns hot',
      'Original 1970s ductwork leaking cool air into the attic',
      'A hall-closet electric air handler spilling water from its drain pan',
      'An apartment in a large complex that won’t cool, reported through management',
    ],
    proseSections: [
      {
        title: 'Signs Your AC Needs Repair, and When It Doesn’t',
        body: 'A heat pump house gets one extra check before anything else: the thermostat should read cool, not heat or emergency heat. After that, put in a new filter and look at the outdoor breaker. Chilled air returning means there’s nothing to pay for. Call us if the outdoor unit stays quiet while the thermostat is calling, or frost covers the coil in July, and if you live in one of the big complexes, go through the management office to book. When we come out, we test the heat pump or condenser, show you the failure and quote one flat amount, starting only on your approval, and we check vent temperatures before we go.',
      },
      {
        title: 'Repair or Replace Your AC in Northgate?',
        body: 'A house in Northgate built around 1969 may have gone through two or three outdoor units already, so trust the equipment label over the house’s age. Heat pumps work through winter too, which means they rack up running hours faster than an AC that rests half the year. A young unit that lost one component is worth repairing. An aging heat pump is worth swapping once its compressor or reversing valve gives up, and the permit paperwork for that is ours. Don’t let the decision drag, though: a low-charge heat pump leans on backup electric strips in winter and runs for hours in summer, and both habits land on the Duke Energy Ohio bill.',
      },
    ],
    whyTitle: 'Why Northgate Homeowners Call Us',
    whyParagraph:
      'Northgate owners with heat pumps need a technician who knows them in both modes, and ours do. They’re licensed and background-checked, and the price is set and approved before anyone picks up a tool.',
    sharedFaqs: [
      {
        q: 'How much is AC repair in Northgate?',
        a: 'There’s no honest number before diagnosis. Swapping a heat pump contactor tends to be a modest bill, and replacing a leaky evaporator coil indoors is a much bigger one. The flat rate comes first, you choose whether to go ahead, and weekends cost the same as weekdays.',
      },
      {
        q: 'Should I fix or replace my Northgate heat pump or AC?',
        a: 'If the unit is young and a single part broke, repair it. If it’s older and the compressor has gone, replace it, keeping in mind that a heat pump has also put in every winter. In Northgate the house’s age is rarely the deciding factor. The equipment’s nameplate is.',
      },
      {
        q: 'Why is my Northgate AC blowing warm air?',
        a: 'In a heat pump home, check first that the thermostat isn’t on heat or emergency heat. Then try a clean filter and the outdoor breaker. If it still runs warm, the reversing valve may be stuck or the refrigerant low, and either one needs a technician to diagnose.',
      },
    ],
  },
};
