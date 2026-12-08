import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const hebron: LocationServiceCopy = {
  localParagraph:
    'A Hebron furnace call is usually a builder-grade gas furnace in the basement or utility room of a 2000s house. Census figures show 61.7% of Hebron homes burning natural gas and 35.1% using electricity, so we also see plenty of electric furnaces and heat pumps, plus a few propane or oil homes past the gas lines. Close to 45% of local houses were finished between 2000 and 2009, so many original furnaces are wearing out together. Before any repair, we track down what broke and give you the price.',
  emergencyParagraph:
    'Hebron is about 3 miles from the CVG weather station, where NOAA normals put the January low near 23 degrees. A cold house at that temperature is risky for newborns, older parents and anyone who’s ill, and pipes in unheated spaces can freeze. Gas furnace, electric furnace or heat pump, most get fixed the day you call, weekends included.',
  commonIntro:
    'Most Hebron heating calls are about equipment the builder put in when each subdivision opened. The usual repairs:',
  localFaqs: [
    {
      q: 'Who issues the permit to replace a furnace in Hebron?',
      a: 'Hebron is unincorporated, so it’s the Boone County Building Department, not a city hall. Kentucky gives HVAC permits to a licensed master HVAC contractor, with an exception for homeowners doing their own work. Fixing the furnace you already own needs no permit. For a replacement, we pull it.',
    },
    {
      q: 'My Hebron house is all electric. What usually goes wrong with the heat?',
      a: 'On an electric furnace, the heating elements and the relays that switch them wear out, and one dead element leaves the air lukewarm. On a heat pump, look for a defrost problem or a stuck reversing valve. If the backup heat is carrying the house, the electric bill jumps before the rooms get cold.',
    },
  ],
  overrides: {
    ctaLine: 'Hebron furnace and heat pump repair for subdivision homes',
    band1Heading: 'Common Furnace Problems in Hebron Homes',
    commonSituations: [
      'An original 2000s furnace whose hot surface igniter has split',
      'An inducer motor that whines for a minute before the furnace gives up',
      'A heat pump leaning on backup strips through a cold January week',
      'A condensate line from a high-efficiency furnace frozen or clogged',
    ],
    proseSections: [
      {
        title: 'Signs Your Furnace Needs Repair, and When It Doesn’t',
        body: 'Run through a short list before booking. Make sure the thermostat is set to heat, with fresh batteries if the display looks faint. Check that the shutoff by the furnace, which looks like a light switch, is flipped on, and that no breaker has tripped. Put in a new filter and push the blower panel fully home, since a crooked panel trips the door switch and the furnace won’t fire. If the heat comes back, you’re done without us. If you smell gas at any point, get out of the house, leave switches alone, don’t relight anything, and phone the gas company from the yard or a neighbor’s porch. When a carbon monoxide alarm goes off, everyone goes outside first, and the calls come after.',
      },
      {
        title: 'Repair or Replace Your Furnace in Hebron?',
        body: 'Start with the furnace’s label, because the date on the cabinet matters more than the closing papers. Many Hebron homes still have the builder’s original furnace, while others have already had theirs swapped. On a cabinet that’s otherwise in good shape, replacing an igniter, inducer or flame sensor pays off. A crack in the heat exchanger takes the choice away, because carbon monoxide can get into the house through it. All-electric homes have no cabinet date to read first, but they get an early warning on the Duke Energy Kentucky or Owen Electric bill, depending on which serves your lot: big jumps during mild weeks usually mean backup heat is running too much.',
      },
    ],
    whyTitle: 'Why Hebron Homeowners Call Us for Heating Repair',
    whyParagraph:
      'We know the furnaces and heat pumps Hebron’s builders chose, gas and electric both. Every technician has passed a background check and a drug test, and the flat price is on paper before work starts.',
    sharedFaqs: [
      {
        q: 'How much does furnace repair cost in Hebron?',
        a: 'We quote after we’ve tested, because the failed part sets the price. A split igniter on a 2000s furnace is a short visit; a new blower motor or heat pump defrost board takes longer. You approve a single flat-rate amount up front, and evening or weekend calls cost the same as weekday ones.',
      },
      {
        q: 'Should I repair or replace the original furnace in my Hebron home?',
        a: 'A single worn part on a furnace whose heat exchanger passes inspection is normally worth fixing. A cracked exchanger is not, and neither is a furnace that wants a control board and a blower in the same winter. In those cases we lay out the repair cost and the replacement cost on one sheet.',
      },
      {
        q: 'Why is my Hebron furnace blowing cold air?',
        a: 'Start by making sure the thermostat fan says auto, then look at the filter. If the burners light and drop out in seconds, a dirty flame sensor is usually the reason, and high-efficiency furnaces will also shut down when their condensate drain backs up. On a heat pump, cool air for a short while is just the defrost cycle, and that’s normal.',
      },
    ],
  },
};
