import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const amelia: LocationServiceCopy = {
  localParagraph:
    'Amelia is mostly newer houses. Half the homes here postdate 1995 and more than four in ten went up after 2000, by Census figures, while about six in ten heat with electricity. What those panels lack is spare capacity once a heat pump, a car charger or a hot tub joins the electric heat. We check the panel, each breaker, the feeder wires and the meter base. A bad breaker gets swapped; a new panel gets a fixed price before the old one is unbolted.',
  emergencyParagraph:
    'Treat the panel as urgent if it smells burnt, runs warm, hums, sparks or has black marks, or if a breaker won’t hold. If a leak has reached it, keep your hands off entirely, and if you need to shut a breaker, do it from dry ground away from any heat. Smoke or flame means everyone out and a 911 call. For everything short of that, we’re usually there the same day, weekends too.',
  commonIntro:
    'Most houses in Amelia are young, so the signs usually point to load rather than age:',
  localFaqs: [
    {
      q: 'Who issues the permit for a panel replacement in Amelia?',
      a: 'Amelia is no longer a village. Since it dissolved, addresses fall in Pierce Township or Batavia Township, and Clermont County Building Inspection handles electrical permits for both. We file the permit for your address and book the inspection, so you don’t need to sort out which township you’re in.',
    },
    {
      q: 'I rent an apartment in Amelia and my breaker keeps tripping. What should I do?',
      a: 'Put it in writing to your landlord or the leasing office, saying which breaker trips and when. Ohio’s ORC 5321.04 (A)(4) requires the owner to maintain the electrical fixtures that come with the unit. We replace panels, not leases, so the complex arranges the visit and signs off on the price.',
    },
  ],
  overrides: {
    ctaLine: 'Panel upgrades for newer houses and apartments in Amelia',
    band1Heading: 'Signs a Home in Amelia Needs a New Electrical Panel',
    commonSituations: [
      'A heat pump’s backup heat dimming the lights on the coldest mornings',
      'No open spaces left in the panel for the car charger you just ordered',
      'A hot tub heater and the dryer that can’t run together without a trip',
      'Scorch marks or a warm spot on an older panel in a house from the 1970s',
    ],
    proseSections: [
      {
        title: 'Benefits of a New Electrical Panel for Homes in Amelia',
        body: 'For most houses in Amelia, a new panel is about headroom. Electric heat already takes a big share of what the panel can carry, so adding a car charger, a hot tub or a bigger heat pump on the old one invites trips on cold days, while a larger panel carries all of it at once. Each breaker gets a clear label, which helps when the person resetting it is a tenant or a babysitter, and apartments get the same benefit in each unit. A new panel also helps at sale time, since buyers’ home inspectors write up crowded or doubled-up panels.',
      },
      {
        title: 'Electrical Panel Repair or Replacement in Amelia',
        body: 'Judge the panel, not the house. Before calling, reset any tripped breaker and see if it sticks, and check the GFCI outlets in the kitchen, baths, garage and outside, since a tripped one can pass for a panel problem. Something built after 2000 usually has one specific fault, and we fix that fault, whether it’s a breaker that quit, a terminal that loosened and overheated, or a circuit with a short. We’d only suggest a new panel if every space is taken, if there’s scorching or heat damage, if a fuse box is somehow still running, or if breakers for it can’t be bought. You get both prices and make the call.',
      },
      {
        title: 'Sizing and Permits for a New Electrical Panel in Amelia',
        body: 'Sizing here starts with the electric heat, since it’s often the biggest load in the house, then adds what’s planned, a car charger perhaps or a room over the garage; the old panel’s rating doesn’t count. If the meter base or service line also needs attention, the scope grows, and the quote breaks that part out. On the day of the swap, Duke Energy Ohio handles the disconnect and reconnect, while we pull the permit and book the final inspection.',
      },
    ],
    whyTitle: 'Why Homeowners and Landlords in Amelia Choose Us for Electrical Panel Replacement',
    whyParagraph:
      'We see a lot of electric heat and newer panels around Amelia, and we size upgrades for houses and apartment buildings alike, based on the load each one actually carries. Licensed, insured electricians do the work, each background-checked and drug-tested, at a flat price set first.',
    sharedFaqs: [
      {
        q: 'How do you price a panel replacement in Amelia?',
        a: 'The figure comes after we’ve looked, as one flat rate. It rests on the panel, the service the house needs on top of electric heat, any meter base work and the permit. If a repair is all it takes, we quote only the repair. Weekend work costs the same.',
      },
      {
        q: 'What tells me my panel needs replacing in Amelia?',
        a: 'Here it’s usually load. You may see breakers that trip when the backup heat runs, lights that dim as it starts, no room for a new circuit, or a warm, buzzing or scorched panel. In the older houses, a fuse box or an original panel too small for central air counts too.',
      },
      {
        q: 'Can a homeowner do their own panel replacement in Amelia?',
        a: 'Not safely. The meter feeds stay hot until the utility pulls service, and that’s high-voltage work. It also takes a permit and an inspection. A licensed electrician should do it, and if one breaker is all it needs, we’ll say so.',
      },
    ],
  },
};
