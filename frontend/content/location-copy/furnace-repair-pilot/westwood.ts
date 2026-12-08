import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const westwood: LocationServiceCopy = {
  localParagraph:
    'Westwood heating is half electric, which sets it apart from much of the west side. Census figures put 48.4% of homes on electricity and 48.0% on gas, and 44.5% of homes sit in buildings with five or more units. So a typical call is an electric furnace or heat pump air handler in an apartment, reported by the tenant and approved by the landlord. Gas furnaces fill the single-family streets. We find the fault and price it, and nothing starts until that price is approved.',
  emergencyParagraph:
    'NOAA records for CVG log about 100 nights a year at freezing or colder, and an apartment in Westwood that loses heat on such a night gets dangerous for babies, older relatives and anyone ill, while one frozen pipe can soak the units below it. We repair electric and gas furnaces and heat pumps, usually the day you call, weekends included.',
  commonIntro:
    'Westwood heating is split between electric systems in apartment buildings and gas furnaces in houses. These problems come up most:',
  localFaqs: [
    {
      q: 'The heat is out in my Westwood apartment. Who do I call?',
      a: 'Your landlord or property manager, and do it in writing. Since Westwood is part of Cincinnati, a unit whose tenant has no control over the heat must stay at 70 degrees or above after a full day of outdoor temperatures under 60. Westwood owners and managers can book us directly. We fix furnaces, not leases.',
    },
    {
      q: 'Do I need a permit to replace a furnace in Westwood?',
      a: 'Yes, for a replacement. Westwood falls under Cincinnati’s Department of Buildings & Inspections, which wants a mechanical permit whenever new heating equipment goes in. We file it ahead of the new furnace or air handler, and the Westwood owner never has to deal with the city’s office at all.',
    },
  ],
  overrides: {
    ctaLine: 'Westwood furnace and electric heat repair for owners and landlords',
    band1Heading: 'Common Furnace Problems in Westwood Homes and Apartments',
    commonSituations: [
      'An apartment electric furnace blowing air that never warms up',
      'A heat pump air handler running on backup heat all night',
      'A gas furnace in a mid-century house locking out after a few tries',
      'A tenant’s no-heat report that turns out to be a tripped breaker',
    ],
    proseSections: [
      {
        title: 'Signs Your Furnace Needs Repair, and When It Doesn’t',
        body: 'Plenty of Westwood no-heat reports end before we arrive. Confirm the thermostat reads heat and has live batteries, that the breaker feeding the furnace or air handler is still on, and that the unit’s service switch is on. A clogged filter or a furnace door left ajar will also stop the heat. In an electric apartment unit, a breaker that trips again after one reset is ours to find, not yours. A gas smell means hands off every switch and no relighting: walk out, then call the gas company. A carbon monoxide alarm means everyone outside first. For everything else, we inspect, explain, get approval and run the heat.',
      },
      {
        title: 'Repair or Replace Your Furnace in Westwood?',
        body: 'Look at the furnace, not the building around it. Most Westwood buildings date from the 1940s through the 1970s, yet the electric furnace or air handler inside may be far younger, and a burned element or dead blower motor is normally worth fixing. Gas furnaces get judged the same way. A heat exchanger that has cracked can leak carbon monoxide, so we call that a safety problem and recommend a new furnace. Landlords should watch for one unit whose electric bill climbs while the others hold flat; that often means a heat pump stuck on backup heat. We quote repair and replacement together.',
      },
    ],
    whyTitle: 'Why Westwood Landlords and Homeowners Call Us',
    whyParagraph:
      'Electric heat is as common as gas in Westwood, so the technician who comes out needs to know both, and ours fix either kind. Each one has cleared a background check and a drug test, and we stand behind the work: a repair here that doesn’t hold means you don’t pay for it.',
    sharedFaqs: [
      {
        q: 'How much does furnace repair cost in Westwood?',
        a: 'That depends on what broke, so diagnosis comes first. Resetting or replacing a limit switch on an electric furnace is quick, while a blower motor or a heat pump part takes longer and the price follows the time. Whatever the fault turns out to be, the owner or manager in Westwood okays one flat price up front, and evening or weekend visits cost no extra.',
      },
      {
        q: 'Should I repair or replace a furnace in a Westwood rental?',
        a: 'Repair when the furnace is sound and a single part let go, which is what we see most. Replace when the heat exchanger has cracked, because of the carbon monoxide risk, or when one unit keeps breaking down. The building’s age won’t decide it for you. Close calls get both prices.',
      },
      {
        q: 'Why is my Westwood furnace blowing cold air?',
        a: 'See whether the thermostat is set to heat instead of fan only, then check the filter and breaker. Cool air from an electric furnace usually traces to a burned element; from a gas furnace, to burners that never lit. A heat pump in defrost blows cool for a few minutes, and that’s normal.',
      },
    ],
  },
};
