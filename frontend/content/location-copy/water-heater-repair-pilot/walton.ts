import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const walton: LocationServiceCopy = {
  localParagraph:
    'Walton has two kinds of water heater call. Census figures show one home in five went up before 1960, mostly in the old town around Main Street, where the tank sits in a basement corner with older venting and valves. Over half the homes were built in 2000 or later, and there the job is usually a failed part or a builder tank wearing out. About a quarter of homes are rented, including some duplexes, so the person we price with is sometimes the owner rather than whoever lives there. In either kind of house, we diagnose first and price the work before we start.',
  emergencyParagraph:
    'Water pouring from the tank needs action now, so turn the inlet handle up top, then the fuel or power. If you smell gas, get outdoors with switches untouched before calling the utility, and a beeping CO detector means everyone out. Little ones, grandparents and anyone sick feel it hardest, and most homes get a visit that day, weekends too.',
  commonIntro:
    'In Walton we work on old basement heaters near Main Street and newer tanks in the subdivisions. These calls come up most:',
  localFaqs: [
    {
      q: 'I rent half of a duplex in Walton. Who fixes the water heater?',
      a: 'Your landlord fixes it, since the heater is theirs. Report the problem in writing, and note whether each side of the duplex has its own tank or you share one, because that tells the owner which heater and which tenants are affected. We fix water heaters, not leases. When the owner calls us, we come the same day on most calls and quote before any work.',
    },
    {
      q: 'Part of Walton is in Kenton County. Does that change anything?',
      a: 'Not for the repair. We cover both the Boone County and Kenton County sides of Walton at the same flat-rate pricing. For a replacement, Kentucky’s state plumbing inspector handles plumbing, and we pull the permit where one is needed and check which office covers your address.',
    },
  ],
  overrides: {
    ctaLine: 'Walton water heater repair, old town and new',
    band1Heading: 'Common Water Heater Problems in Walton Homes',
    commonSituations: [
      'A basement heater near Main Street on an old flue showing scorch marks',
      'A builder tank from the 2000s leaking into a finished basement',
      'One duplex unit without hot water while the other side is fine',
      'An electric heater giving lukewarm water after a storm tripped the breaker',
    ],
    proseSections: [
      {
        title: 'Signs Your Water Heater Needs Repair, and When It Doesn’t',
        body: 'Some Walton calls are over before the van leaves. After a houseful of showers, the tank just needs time to heat again, and a dial bumped while someone stored things beside it will give tepid water until it is turned back. An electric heater stops when its breaker in the panel flips. A gas heater stops when the supply handle is closed or the pilot is out, and as long as there is no gas odor, the printed steps on the jacket explain relighting. Ring us when the floor under it gets wet, the tap runs rust-brown or the tank knocks and rumbles, and call too if the pilot keeps dying after you relight it. We test, give a fixed quote and repair only after your okay.',
      },
      {
        title: 'Repair or Replace Your Water Heater in Walton?',
        body: 'Go by the heater’s sticker, not the house. A pre-1940 house near South Main can hold a tank from last year, and a 2005 subdivision house may still run its original. Swapping a thermocouple, control valve, element or thermostat is routine, and so is a new relief valve, anode rod or dip tube. A shell that rust has eaten through can’t be saved, so we quote a new heater next to the fix. Older basements in Walton sometimes need a fresh vent connector or shutoff along with the tank, and we say so before quoting. Kentucky inspects plumbing statewide, and our office files any permit needed.',
      },
    ],
    whyTitle: 'Why Walton Homeowners and Landlords Call Us',
    whyParagraph:
      'Walton mixes pre-1960 houses near Main Street with new subdivisions, and we repair water heaters in both. Our technicians are licensed and background-checked, there are no overtime fees, and you approve a flat price first.',
    sharedFaqs: [
      {
        q: 'What does water heater repair cost in Walton?',
        a: 'The part and the fuel decide it. Swapping an element on an electric tank costs less than replacing a gas valve on a basement heater with old venting. We diagnose, quote a flat rate, and do the work only after you agree to it.',
      },
      {
        q: 'Should I repair or replace my Walton water heater?',
        a: 'One worn part on a dry shell is worth fixing, but a shell leaking through rusted steel isn’t, because the leak is in the tank itself. In old-town houses and new subdivisions alike, the heater’s own sticker tells you its year better than the house does. We hand you both quotes and you pick.',
      },
      {
        q: 'Why do we run out of hot water so fast, or get none?',
        a: 'Sediment in the tank, a broken dip tube, or a tank too small for the household all shorten the supply. No hot water at all usually means a gas pilot or thermocouple has failed, or an electric element has burned out.',
      },
    ],
  },
};
