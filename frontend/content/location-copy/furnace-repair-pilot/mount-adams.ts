import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const mountAdams: LocationServiceCopy = {
  localParagraph:
    'Nearly every Mount Adams furnace we work on is a newcomer in an old building. Census figures put half the homes here at 1939 or earlier, so the current furnace replaced something long gone, and it’s often squeezed into a tight basement or closet, venting up an old chimney or out a side wall. Gas heats 58.3% of homes, and most of the rest run electric heat, common in the condo and apartment buildings. We track down the fault and quote it before any work starts.',
  emergencyParagraph:
    'A Mount Adams home with no heat is roughest on newborns, grandparents and anyone sick in bed. NOAA normals at CVG show the city reaching freezing or colder on about 100 nights a year, enough to threaten the plumbing in a house left cold. Gas or electric, we usually get your furnace running the same day, weekends included.',
  commonIntro:
    'Gas furnaces heat most of the older houses and doubles on the hill, and electric furnaces run in many of the apartment buildings. The calls that come in most:',
  localFaqs: [
    {
      q: 'Does my Mount Adams landlord have to keep the heat working?',
      a: 'For most rentals, yes. Cincinnati’s rule says a unit whose tenants can’t set their own heat must be kept at 70 degrees or above indoors once it has been under 60 outside for 24 hours. Put your complaint to the landlord in writing. We fix furnaces, not leases, and we’re glad to work for the owner.',
    },
    {
      q: 'My Mount Adams condo has electric heat. Do you repair that?',
      a: 'We do. Most of the electric heat here is in condo and apartment buildings. Rather than burners, an electric furnace heats air over elements that sequencers or relays switch on, so its breakdowns look nothing like a gas furnace’s. If the whole building shares one heating system, tell management before calling anyone.',
    },
  ],
  overrides: {
    ctaLine: 'Furnace repair for Mount Adams houses, doubles and condos',
    band1Heading: 'Common Furnace Problems in Mount Adams Homes',
    commonSituations: [
      'A gas furnace wedged into a small basement that fires and then cuts out',
      'Lukewarm air from the electric furnace in a condo',
      'A top-floor unit staying cold while the floor below is warm',
      'An old chimney flue or side-wall vent tripping the furnace’s safety switch',
    ],
    proseSections: [
      {
        title: 'Signs Your Furnace Needs Repair, and When It Doesn’t',
        body: 'Begin at the thermostat, which should be on heat, have working batteries and be set a few degrees warmer than the room. Next, check the furnace’s power switch, then the breaker, the filter and the front panel, because plenty of furnaces refuse to run with that cover loose. If the heat comes back after any of those, you don’t need us. Ring us when the flame catches and dies, the blower moves cold air, or the breaker flips again. Smelling gas means leaving, switches untouched, and phoning the gas company from the sidewalk. Once we’re there, we inspect, explain, agree a flat price with you and run the heat through a full cycle.',
      },
      {
        title: 'Repair or Replace Your Furnace in Mount Adams?',
        body: 'A house in Mount Adams from the 1890s may have a furnace that went in a few winters ago, so the equipment gets judged, not the address. On that furnace, a dead igniter, inducer motor or control board is routine work. A cracked heat exchanger changes everything: carbon monoxide can get into the rooms through it, so we turn the furnace off and talk about a replacement rather than a patch. Inside the city, a new furnace counts as mechanical work under the Department of Buildings & Inspections, and the permit is ours to pull. Until we get there, keep an eye on the gas bill, because a furnace that short-cycles burns more gas for the same warmth.',
      },
    ],
    whyTitle: 'Why Mount Adams Homeowners and Landlords Call Us',
    whyParagraph:
      'Tight basements and old buildings are normal work for us in Mount Adams. Our technicians are licensed, insured, background-checked and drug tested. One flat price gets your approval before we begin, and a repair that fails costs you nothing.',
    sharedFaqs: [
      {
        q: 'How much does furnace repair cost in Mount Adams?',
        a: 'Testing comes first, since the failed part drives the price: a sooty flame sensor takes a quick cleaning, while pulling an inducer motor out of a cramped Mount Adams basement takes more time. You see a single flat-rate figure and say yes before we begin, with no overtime on evenings or weekends.',
      },
      {
        q: 'Should I repair or replace my Mount Adams furnace?',
        a: 'Weigh the furnace’s condition against the cost of the fix, and leave the building’s age out of it. One failed part on a healthy furnace is worth repairing. A cracked heat exchanger can leak carbon monoxide, which makes replacement the answer. We put both numbers in front of you.',
      },
      {
        q: 'Why is my Mount Adams furnace blowing cold air?',
        a: 'Check the thermostat reads heat, not cool or fan on, and fit a fresh filter. With gas heat, cold air usually means the burners lit and then quit, typically over a dirty flame sensor or a blocked vent. With an electric furnace, a burned element or sequencer is the normal suspect.',
      },
    ],
  },
};
