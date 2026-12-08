import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const stBernard: LocationServiceCopy = {
  localParagraph:
    'St. Bernard grew up around Procter & Gamble’s Ivorydale plant, and about a third of its homes, 32.6% by Census figures, were built in 1939 or earlier, when a boiler and radiators were the usual setup. Newer houses here, which pull the median to 1955, mostly run forced air, and those owners want furnace repair. Doubles make up a big share of the village, so we often work on one boiler serving two families. We find the fault and agree the price with you before work starts.',
  emergencyParagraph:
    'On NOAA’s normals CVG sees roughly 100 freezing nights a year. A double in St. Bernard that loses its boiler on one of them can leave two families cold, and the risk is highest for babies, older relatives and anyone ill. If the outage drags on, the radiator pipes themselves can freeze. Same-day service covers most no-heat calls, weekends too.',
  commonIntro:
    'St. Bernard boiler calls come from its older houses and its many two-family buildings. What comes up most:',
  localFaqs: [
    {
      q: 'I rent half of a St. Bernard double and the heat is out. What is the landlord required to do?',
      a: 'Cincinnati’s 70F rule ends at the village line, but ORC 5321.04 covers you: an Ohio landlord who supplied the heat must keep it in good and safe working order and provide reasonable heat. Send the request in writing. We fix boilers, not leases, and the owner of the double books us.',
    },
    {
      q: 'My St. Bernard basement took on water. Can I run the boiler?',
      a: 'Not until it’s checked. St. Bernard is one of the Mill Creek communities on FEMA’s flood maps, and a boiler whose burner or controls sat in water can fail in unsafe ways. Leave it off and call us; we inspect the controls, wiring and burner and tell you what has to be replaced.',
    },
  ],
  overrides: {
    ctaLine: 'Boiler repair for St. Bernard houses and doubles',
    band1Heading: 'Common Boiler Problems in St. Bernard Homes',
    commonSituations: [
      'A double with one boiler where the upstairs unit runs cold',
      'A pre-war house whose radiators bang as the heat comes up',
      'A basement boiler that needs checking after Mill Creek water got into the basement',
      'A hot water system that keeps losing pressure through a worn relief valve',
    ],
    proseSections: [
      {
        title: 'Signs Your Boiler Needs Repair, and When It Doesn’t',
        body: 'A cold double in St. Bernard may need nothing more than a radiator key. Any radiator whose upper half stays cool has an air pocket; open the bleed screw, let it hiss until water shows. Then read the boiler’s dial, and if a hot water system has fallen low, add water at the fill valve. Check that the thermostat is on heat and the service switch on. If both units warm up, there’s no bill. Pressure that drops again, damp spots under the boiler, banging, or a lockout code means booking us. Smelling gas means walking out, touching no switches, and calling the gas company or 911 outside.',
      },
      {
        title: 'Boiler Maintenance or Replacement in St. Bernard?',
        body: 'The boiler nameplate settles the age question, because the house can’t. On a boiler that’s otherwise sound, worn circulators, zone valves, igniters and expansion tanks are routine swaps. A seeping section or heat exchanger, or repairs every winter, is when a new-boiler price goes next to the repair quote. In a St. Bernard double, one boiler is two households’ heat, so the yearly tune-up earns its keep by catching those problems before they leave both units cold: about 60 to 90 minutes cleaning the burner, testing the expansion tank and pressure, tracing seeps, checking the flue, proving safety controls and bleeding radiators upstairs and down.',
      },
    ],
    whyTitle: 'Why St. Bernard Homeowners and Landlords Call Us',
    whyParagraph:
      'Most St. Bernard homes are owner-occupied, but the doubles mean plenty of landlords too, and both get the same standard from us. Each technician is licensed, insured, background-checked and drug-tested, and no work starts until you approve the flat-rate price.',
    sharedFaqs: [
      {
        q: 'How is boiler repair priced in St. Bernard?',
        a: 'By the fault, not the hour. A lockout reset or bleeding is small work; a circulator pump is more; a leaking cast-iron section is the biggest repair. We find the cause first, then quote a flat rate, and you approve it before anything is touched.',
      },
      {
        q: 'Should I repair or replace my St. Bernard boiler?',
        a: 'If the boiler isn’t leaking and a single part has failed, repair it. A leaking vessel or heat exchanger, or a repair bill every heating season, is when we quote replacement too. You see both prices side by side, and financing is available.',
      },
      {
        q: 'Why are some radiators cold in my St. Bernard home?',
        a: 'Air is the usual cause, and bleeding the radiator clears it. If the farthest radiators are cold, check the pressure gauge, since low pressure hits them first. When neither works, a stuck valve or worn pump is likely, and that’s a job for us.',
      },
    ],
  },
};
