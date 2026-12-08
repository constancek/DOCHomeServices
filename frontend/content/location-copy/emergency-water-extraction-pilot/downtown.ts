import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const downtown: LocationServiceCopy = {
  localParagraph:
    'Downtown Cincinnati stacks most of its households on top of one another, so a split line in one apartment is a problem for every ceiling beneath it until the water is pumped up. Census figures show close to nine in ten households here rent and more than seven in ten homes are in buildings of fifty units or more, split between converted prewar blocks and recent towers. The people who book us are building managers, owners and associations, while tenants help most by telling management exactly where the water is showing and keeping clear of it near outlets. Our plumber repairs the leak during the visit that clears the floor, at a price the owner signs off first.',
  emergencyParagraph:
    'Water left on one floor of a high-rise does not wait, because it soaks the subfloor, wicks up the drywall and finds the ceiling of the unit below long before it could dry on its own. Keep everyone out of a room where it touches outlets or cords until the unit breaker is off, and if that panel is in the wet, let building maintenance or our crew handle it. Most calls in Downtown Cincinnati see a crew arrive the same day, weekends included.',
  commonIntro:
    'Across the high-rises, converted lofts and older walk-ups of Downtown Cincinnati, these are the calls that send our pumps up the freight elevator most often.',
  localFaqs: [
    {
      q: 'Water is coming through my ceiling from the unit above in Downtown Cincinnati. What should I do?',
      a: 'Phone the front desk or the manager at once, say which room the water is entering and whether a light fixture or outlet is nearby, and then stay out of that room. Management books us, and our crew goes upstairs first to stop and repair the source, since pumping your unit while water still falls from above would get nowhere.',
    },
    {
      q: 'How do you get pumps and extraction equipment into a high-rise in Downtown Cincinnati?',
      a: 'We work through building management for elevator access, loading areas and entry to the units above and below the leak, so it helps if the manager makes the call. Our crew brings portable pumps and extraction equipment that fit through a standard doorway, and the same visit covers the repair, the pumping and the drying setup.',
    },
  ],
  overrides: {
    ctaLine: 'Water pumped out of apartments and the leak repaired for buildings in Downtown Cincinnati',
    band1Heading: 'When Apartments in Downtown Cincinnati Need Water Extraction',
    commonSituations: [
      'A supply line inside a unit wall that burst and ran through two floors',
      'A water heater in a converted loft that emptied its tank',
      'A tub overflowing upstairs while the tenant was at work',
      'Water from a fire crew working a few floors above',
    ],
    proseSections: [
      {
        title: 'How Water Extraction Works in Downtown Cincinnati',
        body: 'In a stacked building the leak upstairs is the first target, so the plumber on our crew tracks the burst supply, loose fitting or failed water heater to its unit and fixes it there. Portable pumps then clear the standing water from the affected floor, quick work that keeps the most from seeping down a level. Extraction tools draw what soaked in back out of the carpet, padding and subfloor, padding that is ruined or dirty is bagged and wheeled out through the service elevator, and drying fans and dehumidifiers stay behind running, all under the price the owner approved.',
      },
      {
        title: 'Why Fast Water Extraction Matters in Downtown Cincinnati',
        body: 'Gravity does the spreading in a high-rise, pulling water through subfloor, framing and ceiling drywall into the unit below for every hour it sits unpumped. Hard tile keeps it on the surface, but once it has gone into padding, subfloor or the base of a drywall sheet, a tenant’s mop and towels cannot reach it, and it returns as a stale smell in the hallway and floors that lift at the seams. What we could dry the first day is often torn out by the third, so we bring the plumber with the pumps rather than leave the leak for a later visit.',
      },
      {
        title: 'Clean and Contaminated Water Extraction in Downtown Cincinnati',
        body: 'The building’s plumbing tells us what to expect, so whoever phones should name the source. A burst supply or a water heater gives off clean water, and walls and floors it reached are usually dried where they stand. Water from a unit’s washer or dishwasher carries detergent and food, which normally costs the carpet padding. A sewer or drain backup into a lower unit, or storm water that came in from the street, is contaminated, so our people wear suits and gloves from the first step and strip more porous material rather than drying it.',
      },
    ],
    whyTitle: 'Why Building Managers and Residents in Downtown Cincinnati Call Us for Water Extraction',
    whyParagraph:
      'Licensed plumbers come on every extraction call, so the line that failed is fixed in the same visit that empties the unit, and managers coordinate one crew instead of a string of trades. The owner signs off on the price first, and we document the source with photos and moisture readings that day.',
    sharedFaqs: [
      {
        q: 'What should I do before you arrive?',
        a: 'Turn the unit shutoff if it sits somewhere you can reach on a dry floor, and switch the unit panel off only if the panel and the floor in front of it are both dry, otherwise leave that to maintenance. Pick laptops, papers, shoes and clothing up off the floor, keep any household vacuum away from the water, and tell us which floor it is on and whether it is still running.',
      },
      {
        q: 'How quickly can you get here?',
        a: 'Most extraction calls in Downtown Cincinnati get a crew on site the same day, weekends included, because active water in a stacked building is an emergency rather than a booking. Telling us which floor, how much water and whether it is still running lets us send the right pumps and line up building access before we arrive.',
      },
      {
        q: 'Is the standing water contaminated?',
        a: 'We judge it by where it started in the building. A pipe or water heater inside the unit leaves clean water, a clothes washer or dishwasher leaves water clouded with soap and scraps, and a sewer backup or rain blown in from outdoors leaves contaminated water. That last kind puts our crew in protective suits and sends more carpet, padding and lower drywall out to the dumpster rather than onto the drying list.',
      },
    ],
  },
};
