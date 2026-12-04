import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const westEnd: LocationServiceCopy = {
  localParagraph:
    'In the West End, 87.1% of homes are rented, according to Census figures, so a property owner or manager books most of our mini-split repairs here. Buildings range from Italianate rowhouses older than 1940 to apartment blocks put up in the 1960s and 1970s. In the rowhouses, ductless heads were retrofitted into rooms that never had a duct, with copper run up a rear wall to a condenser in a tiny back lot. Whether the head hangs in a rowhouse bedroom or a 1970s apartment, we pin down the fault first, and the owner approves the price before any repair.',
  emergencyParagraph:
    'A top floor in a rowhouse soaks up heat, and the National Weather Service lists 86F as the normal July high, so a dead head up there turns the room hot quickly. Tell the landlord right away when it dies beside an older tenant, an infant or anyone sick. If water from the unit is heading for a neighbor’s ceiling, kill the breaker. We’re out that day on most calls, weekends too.',
  commonIntro:
    'Ductless repairs here land in rowhouses, two-flats and apartment blocks alike, and owners and tenants report the same handful of faults.',
  localFaqs: [
    {
      q: 'Who has to fix my mini-split if I rent in the West End?',
      a: 'Your landlord, if the unit came with the apartment. Ohio’s ORC 5321.04 (A)(4) makes the owner keep supplied air conditioning running safely. Write down what’s wrong, send it to the landlord and keep a copy. We fix mini-splits, not leases, so our visit is booked by the owner or manager.',
    },
    {
      q: 'Does the historic district matter if a mini-split is replaced in the West End?',
      a: 'It can. Exterior work in the Betts-Longworth district, which has local guidelines, goes before the Historic Conservation Board for a Certificate of Appropriateness. Nobody has ruled on whether a replacement condenser always counts, so we ask the city before we start. Repairing the unit that’s already mounted doesn’t touch the facade.',
    },
  ],
  overrides: {
    ctaLine: 'Fixing ductless heads in old rowhouses and newer apartments in the West End',
    band1Heading: 'Common Mini-Split Problems in West End Homes and Apartments',
    commonSituations: [
      'A top-floor rowhouse head that runs without cooling',
      'A drip from a head soaking through to the unit downstairs',
      'A back-lot condenser buried in blown trash and leaves',
      'Several heads in one building flashing codes after an outage',
    ],
    proseSections: [
      {
        title: 'Signs Your Mini-Split Needs Repair, and When It Doesn’t',
        body: 'Owners and tenants can rule out a few things before anyone sends for us. A remote with flat batteries, or one left on the fan icon, makes a healthy system look broken, and a tripped breaker or a pulled disconnect at the condenser does the same, though that check belongs to the owner. The screens behind the head’s front cover come clean under a tap, and clearing trash and leaves drifted against the condenser gives back the air they were starving it of. A leaking head, frosted copper, a code that refuses to stay cleared, or an outdoor fan sitting still is past those checks and needs a repair. We find the fault, the owner approves the price, and every head gets tested.',
      },
      {
        title: 'Repairing or Replacing a Mini-Split in the West End',
        body: 'An 1880s rowhouse can easily hold a mini-split fitted in the last few years, so the brick tells us nothing and the equipment tells us everything. We fix a flare nut that seeps, a tired blower motor, a misreading thermistor, a condensate pump or a coil matted with grime. Replacement joins the quote once the compressor has failed, the coil leaks, the unit breaks down every season, or its board has gone out of production. Owners see both prices. A replacement needs a mechanical permit from the City of Cincinnati Department of Buildings & Inspections, and we pull it.',
      },
    ],
    whyTitle: 'Why Landlords and Tenants in the West End Choose Us for Mini-Split Repair',
    whyParagraph:
      'Owners get one fixed price to approve and no overtime charge on weekends. Tenants get a licensed, insured, drug-tested technician who works carefully in tight rowhouses and tests every head before leaving.',
    sharedFaqs: [
      {
        q: 'How much does a mini-split repair cost in the West End?',
        a: 'Access drives it as much as the part does, because a head in a narrow rowhouse or a condenser in a back lot takes longer to reach. We read the fault code, find what failed and quote a single figure, and the owner signs off before work starts.',
      },
      {
        q: 'Should an owner repair or replace a mini-split in the West End?',
        a: 'Fix it if a single component has gone on a system that otherwise behaves. Replace it once the compressor or coil is finished, failures keep repeating, or nobody makes the parts. Both prices go to the owner, a replacement quote includes the permit, and the owner chooses.',
      },
      {
        q: 'Why is a mini-split dripping or blowing warm air in the West End?',
        a: 'Most heads that leak have a blocked drain line. A filthy screen can also ice the coil, and the melt spills out. Warm air is often the setting or the screens, and after that a refrigerant leak or a dead part. Frost on the copper means switch off and phone us.',
      },
    ],
  },
};
