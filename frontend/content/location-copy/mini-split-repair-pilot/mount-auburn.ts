import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const mountAuburn: LocationServiceCopy = {
  localParagraph:
    'In Mount Auburn, we see two very different mini-split jobs. The common one is the old house, since 56.6% of the housing dates to 1939 or earlier by Census figures, and there a head got squeezed into an attic room or a back addition, its copper clipped up the outside wall. The other is the newer apartment building, part of the 20.9% built since 2010. Two homes in three are rented, so owners and managers usually phone us. You hear what failed, and the cost, before we lift a cover.',
  emergencyParagraph:
    'The National Weather Service logs about 21 days a year of 90F or more, and attic flats here trap that heat, so a head that quits in summer leaves the top floor hot at night. Where an older tenant, an infant or someone chronically ill sleeps in that room, a dead head is urgent. If a head is leaking or smells scorched, shut it off at its breaker until we get there. We come the same day on most calls, weekends included.',
  commonIntro:
    'In Mount Auburn, the ductless faults split between old houses with added heads and newer apartment buildings. These four turn up most.',
  localFaqs: [
    {
      q: 'My mini-split stopped working and I rent in Mount Auburn. What should I do?',
      a: 'If the mini-split was part of the rental, the repair belongs to your landlord. Ohio’s ORC 5321.04 requires owners to maintain air conditioning they supply in good and safe working order. A dated letter or email, with a copy kept, is the right first step. We fix mini-splits, not leases, and can take instructions from the owner or manager.',
    },
    {
      q: 'Will you work with the property manager of a large building in Mount Auburn?',
      a: 'Yes, and that’s how most calls from bigger buildings reach us. The manager books the visit, we diagnose the head in your unit, and the manager approves the flat-rate price. Tenants help most by noting the error code and when the dripping or warm air started.',
    },
  ],
  overrides: {
    ctaLine: 'Ductless repairs for old houses and new apartments in Mount Auburn',
    band1Heading: 'Common Mini-Split Problems in Mount Auburn Homes and Apartments',
    commonSituations: [
      'A head in the converted attic of a 19th-century house that won’t cool',
      'Condensate leaking through the ceiling of the unit below in a split-up double',
      'A heat pump head in a newer apartment showing the same error after each reset',
      'A line set clipped to an old exterior wall with frost forming on it',
    ],
    proseSections: [
      {
        title: 'Signs Your Mini-Split Needs Repair, and When It Doesn’t',
        body: 'A faint display on the remote wants new batteries, and its mode should say cool, heat or dry, because fan alone only stirs room air. Look for a tripped breaker, and for a disconnect someone pulled out of its box by the outdoor unit. Under the head’s front panel, the mesh filters rinse off at the sink and need to air-dry. When the power has flickered, leave the breaker off a little while before restoring it. Book us for dripping, summer ice on the outdoor unit, a musty smell or grinding inside the head, or a code that keeps returning. We diagnose it, price it, get your yes and retest.',
      },
      {
        title: 'Repairing or Replacing a Mini-Split in Mount Auburn',
        body: 'Ignore the age of the house, which in Mount Auburn may go back to the 1800s, and look at the mini-split, which could be younger than the lease. A faulty thermistor, a seized indoor fan or a slimed-up drain line is ordinary repair work. Once the compressor is finished, the coil is leaking or the board is out of production, the owner gets a new-system price beside the repair. A replacement needs a mechanical permit from the city’s Department of Buildings & Inspections. In the Prospect Hill Historic District, exterior changes go to the Historic Conservation Board, so we ask the city before moving an outdoor unit.',
      },
    ],
    whyTitle: 'Why Residents and Landlords in Mount Auburn Choose Us for Mini-Split Repair',
    whyParagraph:
      'Italianate houses, split-up doubles and large new apartment buildings all land on our list in Mount Auburn. Each technician is licensed, insured and drug-tested, and owners see the flat price before any work, with no overtime fees.',
    sharedFaqs: [
      {
        q: 'How is mini-split repair priced in Mount Auburn?',
        a: 'It’s set by what failed. The technician pulls the code, confirms the part and allows for access, whether that’s a head three floors up or an outdoor unit squeezed behind a double. One flat rate goes to the owner for approval before work begins, and Saturday or Sunday visits cost no extra.',
      },
      {
        q: 'Should an old mini-split in Mount Auburn be repaired or replaced?',
        a: 'If one part has given out and the rest still works, repair it. A dead compressor, a coil that leaks, a board nobody stocks any longer or breakdown after breakdown is when a new system starts to make sense. Both prices go to the owner in writing, and the choice stays theirs.',
      },
      {
        q: 'Why does a mini-split drip inside the room or blow warm air?',
        a: 'Indoor drips usually trace to a drain line gummed up with slime, or to filters dirty enough that the coil frosts and then floods its pan. Warm air can be the mode setting, the filters, or a leak or worn part. If the copper lines are icing, shut the system down at the breaker and phone us.',
      },
    ],
  },
};
