import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const amelia: LocationServiceCopy = {
  localParagraph:
    'Electricity heats about six in ten homes in Amelia, Census figures show, so losing gas on either side of the Pierce and Batavia township line usually means a lukewarm shower and a cold cooktop rather than a freezing living room, though houses that burn gas for warmth lose the furnace as well. Whatever the setup, the meter stays shut until a licensed plumber fixes the fault downstream of it and the lines hold under a pressure check. Much of Amelia went up after 2000 and plenty of it is apartments, so property managers call us often, and a tenant noticing gas should step outside, phone, then notify management. Diagnosis comes first, the written price next.',
  emergencyParagraph:
    'Whether you rent or own in Amelia, noticing gas means you leave the building first, skip the switches and keep the phone pocketed until you’re outside, then call 911 or the gas utility, even if service was already cut, because the piping can still hold a charge of gas. Most homes here stay warm through a gas shutoff, yet the water heater cools at once, and our plumbers reach most of these calls the same day, weekends included.',
  commonIntro:
    'Across Amelia, gas often feeds just the water heater and the cooktop, and the shutoffs we get called to usually trace back to one of these.',
  localFaqs: [
    {
      q: 'Who books the gas repair for an apartment in Amelia?',
      a: 'The building’s owner or its manager does, since utility notices go to them and the pipe past the meter belongs to the property. Renters who notice gas ought to exit and call from outdoors, then report it to the office, which schedules us. Under ORC 5321.04, an Ohio landlord must keep provided heating and appliances safe and working, and our job covers the gas alone, never the lease.',
    },
    {
      q: 'Does losing gas in Amelia matter when my furnace is electric?',
      a: 'It still cuts off hot water, and frequently the cooktop or dryer too, since those are what many houses here run on gas. Repairs proceed identically regardless of heating type, and after the piping passes its test and the utility restores supply, we relight the water heater and check each burner so nothing is left cold.',
    },
  ],
  overrides: {
    ctaLine: 'Hot water back and gas restored for houses and apartments in Amelia',
    band1Heading: 'Why Gas Service Gets Shut Off in Amelia',
    commonSituations: [
      'An apartment water heater tagged while the unit stood between renters',
      'A weeping flex connector behind the cooktop of a newer house',
      'A meter clipped by a car in a complex parking lot',
      'Lines in a 1970s house that refuse to hold their gauge test',
    ],
    proseSections: [
      {
        title: 'Getting Your Gas Turned Back On in Amelia',
        body: 'Bringing gas back to a house or apartment in Amelia begins at the meter, where our plumbers check each fitting along the way to the water heater, cooktop and any gas furnace until we spot whatever the utility spotted, and you hear what it is before approving the job. If the water heater itself gave out, we quote mending it and replacing it on the same sheet instead of nudging you toward the costlier option. The corrected lines then sit on a gauge for the pressure check the utility requires, and after they hold we pull a permit where one is called for, walk the inspector through, book the reconnect and relight each pilot.',
      },
      {
        title: 'Red-Tagged Gas Appliances and Meter Locks in Amelia',
        body: 'Utility techs tag a water heater in Amelia when its exhaust isn’t clearing or its connector looks untrustworthy, and they can tag a furnace over a split heat exchanger, which shuts down that one appliance while the rest of the house keeps gas. A padlocked meter signals trouble in the piping itself, or gas work done without a permit, and the padlock stays until the repair passes testing and any required inspection. Save the tag or door hanger, because it normally states the reason outright. Snapping the padlock is a criminal offense in Ohio, and relighting an appliance that was shut down for a leak pushes gas into a home you’re standing in.',
      },
      {
        title: 'Vacant Homes and Gas Restoration in Amelia',
        body: 'An apartment in Amelia left empty between leases, or a house that lingered on the market for a season, may have gas lines nobody has used in months, and dormant lines frequently fail their first pressurizing. The utility asks for confirmation of a tight system before restoring supply, so we run that check, which goes smoothly when the pipe is sound. When it isn’t, we track down the leak, fix it and test again so whoever moves in next gets hot water on day one.',
      },
    ],
    whyTitle: 'Why Residents and Landlords in Amelia Call Us After a Gas Shutoff',
    whyParagraph:
      'Owners and renters in Amelia hear from our licensed gas plumbers exactly why the gas went off and what the fix entails, get the price in writing up front, leave the testing and paperwork to us, and have the hot water running again quickly, with every pilot relit before we leave.',
    sharedFaqs: [
      {
        q: 'What does it take to bring gas back to my home in Amelia?',
        a: 'Schedule the repair with our plumbers, since the utility reopens a meter only once a licensed plumber has corrected the defect on the house side and the lines have held under pressure. We locate the fault, repair it, test the system, guide permitted work through inspection and coordinate the reconnect, then relight the water heater and remaining appliances.',
      },
      {
        q: 'Can I take the lock off the meter and restart the gas myself in Amelia?',
        a: 'No. Removing that lock is a criminal offense in Ohio, and when a leak caused the shutoff, opening the valve floods a system already known to leak while you and your household are indoors. Keep hands off the meter and appliance valves, hold onto any tag left behind, and let us fix the underlying problem.',
      },
      {
        q: 'What is a gas pressure test, and why does it decide things in Amelia?',
        a: 'Our plumber closes the house lines off from the meter, pumps them up to pressure and watches the gauge needle. A needle that holds steady means tight piping, and one that sags means a leak to chase down and fix before retesting. Because the utility waits on that result, a repaired house can still go without gas that afternoon.',
      },
    ],
  },
};
