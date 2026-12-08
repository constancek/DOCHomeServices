import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const mountAuburn: LocationServiceCopy = {
  localParagraph:
    'Mount Auburn asks a plumber to know two eras of gas piping at once. Italianate and Second Empire houses from the old Keys’ Hill days, part of a stock where most homes predate 1940, hide black iron that has been tapped, rerouted and plugged through every conversion into flats, while the apartment blocks finished since 2010 mostly run on yellow CSST tubing, where an inspector is more likely to find a missing ground bond than a leak. Census figures show a little over half of homes heat with gas, and renters comfortably outnumber owners. Either way, our diagnosis comes before the quote, the quote comes before the work, and the gauge decides when we are done.',
  emergencyParagraph:
    'Where gas is smelled inside a flat or a house in Mount Auburn, people should leave before anything else is tried, without switching a lamp, lighting the stove or dialing from indoors. Out on the street, call 911 or Duke Energy Ohio. Because the utility declines to refill piping it has no reason to trust, the damaged pipe is mended and checked under pressure first, and on most days we can be there before evening, weekends included.',
  commonIntro:
    'Between the 19th-century houses split into flats and the newer apartment blocks on the hill, Mount Auburn shows gas piping trouble in a handful of recognizable ways.',
  localFaqs: [
    {
      q: 'Why would an inspector flag the gas tubing in a newer apartment in Mount Auburn?',
      a: 'Usually because the flexible yellow CSST was never bonded to the building’s electrical grounding, a requirement even when the tubing itself is perfectly tight. Inspectors tend to catch it during a sale, a refinance appraisal or a renovation permit. Correcting it means adding the right bonding conductor and clamp, which in most units we can do without cutting into walls, and we test the gas at the same visit.',
    },
    {
      q: 'Who is responsible for a gas line repair in a rented flat in Mount Auburn?',
      a: 'The owner, because ORC 5321.04 requires Ohio landlords to keep the plumbing, heating and appliances they provide in good and safe working order. A tenant who smells gas should get out, phone from outdoors, and then notify the landlord in writing so there is a record. We repair gas piping and leave lease questions to others, so we book through the owner and price the job for them.',
    },
  ],
  overrides: {
    ctaLine: 'Gas piping repairs and new gas runs for old houses and new flats in Mount Auburn',
    band1Heading: 'Signs of a Gas Line Problem in Mount Auburn',
    commonSituations: [
      'An odor of gas near a plugged branch in an Italianate house divided into flats',
      'A failed inspection over unbonded CSST in an apartment block finished after 2010',
      'A pilot that keeps snuffing out on an older water heater serving several flats',
      'A heating bill on a pre-war unit creeping upward although nobody cooks or heats more',
    ],
    proseSections: [
      {
        title: 'Gas Line Repair or Replacement in Mount Auburn',
        body: 'In the older houses, black iron generally fails at a single location, a fitting that has backed off its threads, a corroded length against a cold exterior wall, or a connector stretched during one of the many renovations these buildings have seen, and correcting that one location is enough when the system then stays sealed on the gauge. Replacement gains the edge once every fix uncovers another failure further along, a sign the iron itself is spent, or when a house carved into flats has so many plugged branches that rebuilding the run costs less than resealing each one. With newer CSST, the remedy is frequently just the bond. Both routes come priced after testing.',
      },
      {
        title: 'New Gas Lines for Appliances in Mount Auburn',
        body: 'Adding a range, dryer, fireplace or water heater in Mount Auburn starts with mapping how the building is piped and how much it already feeds, since many of these houses were divided into flats decades after their gas was first installed and the original main was never meant for several kitchens. We size the new branch for the combined demand, pick pipe and fittings suited to the route, build it to code and hold it under pressure. The Department of Buildings & Inspections reviews permitted work, after which the utility restores service. If the old main cannot take more, we tell you before you buy.',
      },
      {
        title: 'What Causes Gas Line Leaks in Mount Auburn',
        body: 'Threaded fittings backing off and iron corroding against damp masonry lead the list in buildings this old, since each heating season nudges the joints a little further apart. Conversions into flats left branches and connectors that later remodels keep disturbing. On the slopes, soil can move as well, as the hillside near Alma Street did for years before the city built a retaining wall, straining a buried service. Testing section by section shows which cause applies.',
      },
    ],
    whyTitle: 'Why Homeowners and Landlords in Mount Auburn Call Us for Gas Line Service',
    whyParagraph:
      'Our licensed plumbers locate the escaping gas by testing instead of guessing, quote a flat figure before anything is unscrewed, and keep every repair or new run under pressure on a gauge until it is sealed. If one fix is enough, that is what we recommend.',
    sharedFaqs: [
      {
        q: 'How would I know that the gas piping in my building in Mount Auburn has a problem?',
        a: 'Any smell resembling rotten eggs should be treated as a leak, since mercaptan is blended into natural gas to make leaks noticeable, and the right response is to leave and call from the street. Subtler signs include a hiss near a fitting, soot on a burner, a pilot that drops out, or an inspection report on a newer building mentioning CSST bonding while nothing smells wrong.',
      },
      {
        q: 'What separates repairing gas piping from replacing it in Mount Auburn?',
        a: 'A repair corrects one failure, perhaps a fitting that backed off, a corroded length or a stretched connector, and it is the right choice if the rest of the system stays sealed under test. Replacement suits a run that keeps failing in new places or carries a string of plugged branches from appliances removed long ago. Testing comes first, then both options with prices.',
      },
      {
        q: 'Why do gas lines leak in the older houses of Mount Auburn?',
        a: 'Mostly time and handling, because threaded joints loosen after many decades of heating and cooling, bare iron corrodes against damp walls, and every conversion or remodel risks knocking a connector. Newer buildings tend to show a different issue, unbonded CSST rather than escaping gas. A gauge test on each section tells us which situation you are dealing with.',
      },
    ],
  },
};
