import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const newport: LocationServiceCopy = {
  localParagraph:
    'Nearly half of all homes in Newport were built in 1939 or earlier, by Census count, and renters outnumber owners. Those older houses may still carry fuses or a tiny first panel, while the ones from the 1950s through the 1970s tend to have panels too short on space for central air, an electric range and everything plugged in since. A converted double may have one panel per unit, so an owner can be dealing with more than one. We go through each one down to the meter base, say plainly if a breaker swap is enough, and quote a fixed figure.',
  emergencyParagraph:
    'A panel that smells hot, spits sparks, hums, feels hot or looks blackened needs someone today, and so does a breaker that won’t stay up. If a pipe has dripped into the panel, back away from it, and throw the breaker only if nothing wet or hot is in reach. If smoke appears, leave and dial 911. Most jobs get a visit that day, Sundays too.',
  commonIntro:
    'Between the tall brick houses of the East Row and the apartment blocks near Monmouth Street, these are the panel calls that come in most often from Newport:',
  localFaqs: [
    {
      q: 'Do I need historic approval to replace a panel in the East Row?',
      a: 'Swapping the panel happens indoors, so on its own it’s interior work. The meter base is another matter if it’s on the front wall and has to move. The city wants a Certificate of Appropriateness before many outside changes in its local districts, so in that case we check with the Historic Preservation office first.',
    },
    {
      q: 'Who books panel work in a rented apartment in Newport?',
      a: 'Whoever owns or manages the building. If you rent, tell the landlord in writing about the tripping, the heat or the smell, and keep your copy. We set the visit and the quote with the owner. We replace panels, not leases, so who pays is a question for your lease.',
    },
  ],
  overrides: {
    ctaLine: 'Panel replacements for brick row houses and apartment buildings in Newport',
    band1Heading: 'Signs an Apartment or Home in Newport Needs a New Electrical Panel',
    commonSituations: [
      'Glass screw-in fuses still in a basement box under a brick house from before 1940',
      'Second-floor lights dimming each time the window unit cycles on',
      'A converted double where the range and dryer in one unit keep knocking out a breaker',
      'A hot, electrical smell drifting from an old panel in a shared basement',
    ],
    proseSections: [
      {
        title: 'Benefits of a New Electrical Panel for Homes in Newport',
        body: 'Many houses here were wired for a few bulbs and a radio, then asked to carry central air and a kitchen full of appliances. On top of that, about four in ten homes in Newport heat with electricity, which puts the furnace on the panel too. A new panel takes that load without breakers giving up all evening. Fuses come out, breakers go in, and each circuit gets a typed label, handy when three tenants share a basement, so landlords field fewer complaints about dead outlets. Sellers gain as well, since a buyer’s inspector opens the panel early and fuses rarely escape the report.',
      },
      {
        title: 'Electrical Panel Repair or Replacement in Newport',
        body: 'We go by what turns up with the cover off. A single tired breaker, a terminal that worked loose and ran hot, or one circuit that failed gets repaired, and the panel stays on the wall. A fuse box, a panel packed to the last slot, scorch and heat damage, or an old unit with no parts on any supply shelf earns a replacement. Either way, the owner gets both numbers and picks. A couple of checks are worth doing first. Before booking, flip the tripped breaker fully off, then back on, and see if it holds. Also find the GFCI outlets in bathrooms, the kitchen, the basement and outdoors, since one tripped GFCI can kill outlets two rooms away.',
      },
      {
        title: 'Sizing and Permits for a New Electrical Panel in Newport',
        body: 'Panels get sized for the load the building pulls now and what the owner plans, perhaps a heat pump or a charger, instead of copying the old label. If the meter base or the line from the street needs work, the scope and the quote both change. Duke Energy Kentucky owns the meter and that line, and its crew drops and restores power on the day. Our office files with the Newport Building Department and books the inspection.',
      },
    ],
    whyTitle: 'Why Homeowners and Landlords in Newport Choose Us for Electrical Panel Replacement',
    whyParagraph:
      'We work in brick row houses, converted doubles and walk-up apartments all over Newport. Each electrician is licensed, insured and background-checked, and owners sign off on a flat price before the old panel leaves the wall.',
    sharedFaqs: [
      {
        q: 'What does a panel replacement cost in Newport?',
        a: 'Once we’ve looked, you get one flat rate. It rests on the panel, how much service the building should carry, any meter base changes and the city permit. A building with several units gets a line per panel on the same quote. Weekend visits cost the same, and financing is available.',
      },
      {
        q: 'How do I know my panel needs replacing in Newport?',
        a: 'Fuses where breakers should be are the plainest sign. Others include trips most weeks, lights that sag when a big appliance kicks on, a hot smell and black marks. Plenty of older houses here also have no space for the circuits central air wants. One weak breaker alone is usually a repair.',
      },
      {
        q: 'Why can’t I swap an electrical panel myself in Newport?',
        a: 'The line feeding the panel stays live until the utility cuts it, and the city requires an electrical permit and an inspection afterward. That makes it a licensed electrician’s job. Resetting a breaker or a GFCI is fine to try first, and now and then it saves you the visit.',
      },
    ],
  },
};
