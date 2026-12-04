import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const mountAiry: LocationServiceCopy = {
  localParagraph:
    'In Mount Airy, Census figures show 43.2% of the housing went up between 1960 and 1979, and 62.3% of homes are rented, so who calls us depends on the building. In the apartment buildings, a wall head that quits is a matter for the landlord or the management office. In the houses, a ductless unit tends to cool a finished lower level, a sunroom or a back bedroom that the furnace ducts starve of air. Either way, our tech names the broken part, and the cost of fixing it, before reaching for a screwdriver.',
  emergencyParagraph:
    'July’s normal high is 86F by National Weather Service figures, and a top-floor apartment with its head out gets hotter than that. If an infant, a grandparent or anyone short of breath sleeps up there, ring us, and most calls get seen that day, weekends too. Until we arrive, a wet wall or a hot-wire smell means shut the unit down.',
  commonIntro:
    'Apartments and houses from the 1960s and 1970s account for most of the ductless work we do in Mount Airy.',
  localFaqs: [
    {
      q: 'Who pays to fix a broken mini-split when I rent in Mount Airy?',
      a: 'Whoever supplied it pays. If the mini-split was there when you moved in, Ohio’s landlord law, ORC 5321.04, puts its upkeep on the owner, who must keep supplied air conditioning in good and safe working order. Email or write the request, and keep a copy. A building manager can then book us, and we handle the repair while the lease stays between you and the owner.',
    },
    {
      q: 'Can a mini-split heat a house in Mount Airy through the winter?',
      a: 'Yes. Most ductless systems are heat pumps, so they warm a room as well as cool it, and that matters in Mount Airy, where Census figures show electricity heats about half the homes. If your head blows cool in heat mode, look at the remote first, since a wrong setting is the easiest fix. After that, a grimy coil or a failed sensor is a common find.',
    },
  ],
  overrides: {
    ctaLine: 'Ductless repairs for apartments and 1960s houses in Mount Airy',
    band1Heading: 'Common Mini-Split Problems in Mount Airy Homes and Apartments',
    commonSituations: [
      'A wall head in a rented unit that blinks a code and shuts down',
      'A ductless unit in a finished lower level dribbling water down the drywall',
      'An outdoor unit packed with leaves blown in from the woods of Mount Airy Forest',
      'A back-bedroom head that hums all afternoon and never drops the temperature',
    ],
    proseSections: [
      {
        title: 'Signs Your Mini-Split Needs Repair, and When It Doesn’t',
        body: 'Before you book, rule out the cheap causes. A remote with tired batteries or a fan-only setting makes a healthy system look broken, so sort those first. Check the indoor breaker, then the switch box on the wall by the outdoor unit. Pop the front cover, slide out the screens, wash the dust off and dry them. Pull leaves and twigs from around the outdoor unit, which collects plenty near the forest. If none of that works, or you see water, frost on the pipes or an error that survives a reset, it’s a service call. We read the code, name the part, quote it and test every head.',
      },
      {
        title: 'Repairing or Replacing a Mini-Split in Mount Airy',
        body: 'A building from the 1960s tells you nothing about the ductless system inside it, so we read the unit’s own label and look at its condition. Sensors, blower motors, drain pumps and a weeping joint at the head are everyday repairs, and so is a circuit board the maker still supplies. A dead compressor or a coil that leaks is a bigger question, as are breakdowns that pile up or one head failing on a tired multi-zone system. We price both routes and you decide. For a replacement, the City of Cincinnati requires a mechanical permit through Buildings & Inspections, and we handle it.',
      },
    ],
    whyTitle: 'Why Landlords and Homeowners in Mount Airy Choose Us for Mini-Split Repair',
    whyParagraph:
      'From apartment buildings to post-war houses near the forest, we fix ductless systems all over Mount Airy. Licensed, insured technicians quote a flat rate before starting, and a weekend visit carries no overtime fee.',
    sharedFaqs: [
      {
        q: 'What does it cost to repair a mini-split in Mount Airy?',
        a: 'Price follows the fault. The tech pulls the code off the head, confirms which part has quit, and adds in the climb to an upper apartment or the walk out to a patio unit. That gives one flat figure for your yes, and weekend visits cost no more.',
      },
      {
        q: 'Should I repair or replace an older mini-split in Mount Airy?',
        a: 'If the system is sound apart from one part, repair it. Sensors, fan motors and drain pumps are routine. A seized compressor, a leaking coil, or repairs stacking up on an older multi-zone system make replacement worth pricing, and we show you both numbers before anything is ordered.',
      },
      {
        q: 'Why does a mini-split leak water indoors or blow warm air?',
        a: 'Water from a head nearly always means the drain line has clogged, or the screens are so dusty the coil drips past its tray. Warm air points to the remote’s mode, dirty screens, or lost refrigerant from a leak we have to trace. When frost coats the lines, kill the breaker and ring us.',
      },
    ],
  },
};
