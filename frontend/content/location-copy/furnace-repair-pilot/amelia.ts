import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const amelia: LocationServiceCopy = {
  localParagraph:
    'Most Amelia homes heat with electricity, 60.8% by Census figures, so a large share of our calls here are electric furnaces and heat pumps rather than gas. And 43.1% of homes went up in 2000 or later, which means many systems are still the ones installed with the house and are reaching the point where elements, blower motors and boards give out. One local detail is worth knowing as well: Amelia is no longer a village, and since 2019 it has been part of Pierce and Batavia townships. Whatever the fault turns out to be, we find it and quote the repair before work starts.',
  emergencyParagraph:
    'NOAA normals at CVG count roughly 100 freezing nights a year, and on any of them a dead furnace in Amelia is hardest on infants, grandparents and anyone who’s sick. The longer the house sits unheated, the more its plumbing is at risk of freezing as well. Electric or gas, we usually get the heat in Amelia running again the same day, Saturdays and Sundays included.',
  commonIntro:
    'Amelia is mostly newer homes and apartments on electric heat, with gas in about a third. These furnace calls come up most:',
  localFaqs: [
    {
      q: 'Who issues the permit to replace a furnace in Amelia?',
      a: 'Clermont County Building Inspection. Amelia dissolved as a village in 2019, so homes now sit in unincorporated Pierce or Batavia Township, and the county issues HVAC replacement permits in both. Your township depends on which side of the old village line you live on, but the permit office is the same. We pull it before the install.',
    },
    {
      q: 'I rent an apartment in Amelia and the heat is out. Who fixes it?',
      a: 'Your landlord or property manager, so send them a written note today. ORC 5321.04 says Ohio landlords must keep any heating equipment they provide safe and working and give tenants reasonable heat. Owners and managers in Amelia can schedule us themselves for the repair, since we fix furnaces, not leases.',
    },
  ],
  overrides: {
    ctaLine: 'Amelia furnace repair for electric and gas homes',
    band1Heading: 'Common Furnace Problems in Amelia Homes',
    commonSituations: [
      'An electric furnace blowing lukewarm air with a failed heating element',
      'A heat pump leaning on backup heat all day in January',
      'A 2000s builder furnace with a worn blower motor',
      'A cold apartment the tenant has reported to management',
    ],
    proseSections: [
      {
        title: 'Signs Your Furnace Needs Repair, and When It Doesn’t',
        body: 'Plenty of no-heat calls in Amelia get solved on the phone. Start with the thermostat, set to heat mode with new batteries, then make sure the service switch on or beside the furnace cabinet is on. Electric furnaces pull a lot of current, so check the panel for a tripped breaker as well. A dusty filter gets swapped, and the furnace door gets pressed home, since a loose one keeps many units off. If the house warms up after that, keep your money. Two situations skip the checklist entirely: a gas smell means leaving without touching a switch and calling the gas company from the driveway, and a carbon monoxide alarm means everyone gets outside before you do anything else.',
      },
      {
        title: 'Repair or Replace Your Furnace in Amelia?',
        body: 'When deciding between repair and replacement in Amelia, size up the furnace rather than the house. One 2005 build may still run its original system while the house next door got a new one last year, and those two call for different answers. In a younger unit, one bad element, sequencer or blower motor is a sensible repair. A cracked heat exchanger in a gas furnace is different, because it can leak carbon monoxide indoors, so that one gets replaced regardless of the repair price, and we file the replacement permit with Clermont County Building Inspection. Until a part fails outright, the electric bill is the early warning: it climbs when a heat pump lives on its backup strips or a furnace never shuts off.',
      },
    ],
    whyTitle: 'Why Amelia Homeowners and Landlords Call Us',
    whyParagraph:
      'Electric furnaces and heat pumps make up as much of our work in Amelia as gas units, in houses and apartments both. Every technician is licensed and background-checked, prices get your approval first, and financing is there for replacements.',
    sharedFaqs: [
      {
        q: 'How much does furnace repair cost in Amelia?',
        a: 'In Amelia the fault sets the price, so we test before quoting. Replacing one burned element in an electric furnace is quick, and a control board or blower motor takes more time and parts. You approve a single flat figure before any work, and evening or weekend calls don’t carry overtime.',
      },
      {
        q: 'Should I repair or replace my Amelia furnace?',
        a: 'Base it on how the furnace itself is holding up. A healthy unit with one failed part is usually a repair, while a gas furnace with a cracked heat exchanger gets replaced because of carbon monoxide. If your system arrived with a 2000s house in Amelia, you see both prices on the same visit and can weigh them against each other.',
      },
      {
        q: 'Why is my Amelia furnace blowing cold air?',
        a: 'Often it’s something simple, such as the thermostat set to fan instead of heat or a clogged filter. Past that, the cause depends on how the house heats. Electric furnaces in Amelia most often have a tripped breaker or a dead element, a heat pump may have an iced outdoor coil or failed backup strips, and on gas, a dirty flame sensor tends to shut the burners down early.',
      },
    ],
  },
};
