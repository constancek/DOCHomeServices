import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const milford: LocationServiceCopy = {
  localParagraph:
    'Heating repair in Milford splits between gas and electric. Census figures show 47.2% of homes here heat with gas and 41.6% with electricity, so one day it’s a gas furnace in a 1950s house and the next an electric furnace in an apartment closet. Oil and propane furnaces turn up too, in a small share of homes. About half of households rent, which means a landlord often approves the work, so we diagnose the fault and quote it to whoever signs off before any repair starts.',
  emergencyParagraph:
    'January lows at the CVG station sit near 23 degrees in NOAA normals, so a dead furnace overnight is a real problem in Milford. Infants, elderly relatives and anyone who’s sick feel it first, and unheated pipes can freeze. Gas or electric, most furnace calls are fixed the day they come in, Saturday and Sunday included.',
  commonIntro:
    'Milford heat divides almost evenly between gas and electricity, in older houses and apartment complexes alike. The furnace faults we fix most often:',
  localFaqs: [
    {
      q: 'Our Milford home took on floodwater. Is the furnace safe to run?',
      a: 'Leave it off until it’s inspected. River flooding is a known risk here, and National Weather Service flood notes for the Little Miami at Milford say low areas between Main Street and the river take water at 21 feet. If your basement took some of that water, the gas valves, controls and blower motors that sat in it can fail in unsafe ways, so we check each of them before the furnace runs again.',
    },
    {
      q: 'I rent in Milford. Does my landlord have to fix the furnace?',
      a: 'Yes, if the landlord supplied it. Ohio’s ORC 5321.04 makes landlords keep supplied heating equipment in good and safe working order and provide reasonable heat. Tell the landlord in writing. We come out when the landlord books us, and anything about the lease stays between the two of you.',
    },
  ],
  overrides: {
    ctaLine: 'Milford furnace repair for houses and apartments',
    band1Heading: 'Common Furnace Problems in Milford Homes',
    commonSituations: [
      'A gas furnace in a 1950s or 1960s house that lights, then drops out',
      'An apartment electric furnace with a burned-out heating element',
      'Furnace controls and blower motor ruined by Little Miami floodwater',
      'An oil or propane furnace that won’t fire on the first cold night',
    ],
    proseSections: [
      {
        title: 'Signs Your Furnace Needs Repair, and When It Doesn’t',
        body: 'Plenty of no-heat calls end with a battery, so make sure the thermostat reads heat and its display is awake. Next, flip on the furnace service switch and look for a tripped breaker, then change a filter that’s gone dark and seat the front panel firmly, since most furnaces refuse to start with it ajar. If the heat comes back on, no visit is needed. If a gas smell hits you, don’t use a switch or relight anything; leave, then phone the gas company from outside, and for a carbon monoxide alarm, everyone goes out first. For anything else, we diagnose, explain, wait for your yes on the price and test the heat.',
      },
      {
        title: 'Repair or Replace Your Furnace in Milford?',
        body: 'Let the furnace’s condition settle it, not the house’s age. Census figures show 69.7% of homes in Milford predate 1980, but the equipment in one could be a few years old, and an igniter, inducer motor or element failure on that furnace is worth paying to fix. A crack in the heat exchanger is a safety finding, since carbon monoxide can reach the living space through it, so we leave that furnace off and advise replacing it, with the permit ours to handle. You can often spot trouble before either happens: a heating bill that climbs while the weather holds steady usually means the furnace runs too long.',
      },
    ],
    whyTitle: 'Why Milford Homeowners and Landlords Call Us for Heating',
    whyParagraph:
      'Milford splits roughly evenly between owners and renters. Whoever is paying, homeowner or landlord, hears what failed in plain terms and agrees to a fixed price first. If our repair doesn’t hold, you owe nothing.',
    sharedFaqs: [
      {
        q: 'How much does furnace repair cost in Milford?',
        a: 'No fair figure exists until the fault is found, because the work varies so much: a flame sensor cleaning is minutes of work, and an inducer motor swap takes noticeably longer. Once we know, customers in Milford see one flat price and approve it before we begin, and evenings or weekends don’t add an overtime charge.',
      },
      {
        q: 'Should I fix or replace an older Milford furnace?',
        a: 'Repair makes sense if one component quit and the heat exchanger passes inspection. Replacement makes sense if that exchanger is cracked or the furnace is back in trouble every winter. Many houses in Milford outlived their first furnace long ago, so the age of the house tells us little, and the label and our tests guide us instead. Either way, we quote both routes.',
      },
      {
        q: 'Why is my Milford furnace blowing cold air?',
        a: 'Check the thermostat first; it should be on heat, not fan. A gas furnace that blows cold usually tried to light, failed because of a dirty flame sensor or a weak igniter, and shut itself down. Electric models go cold with a burned element or a tripped breaker. Both types can overheat and stop behind a clogged filter.',
      },
    ],
  },
};
