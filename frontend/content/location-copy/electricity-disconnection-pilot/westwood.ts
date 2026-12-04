import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const westwood: LocationServiceCopy = {
  localParagraph:
    'A notice from Duke Energy Ohio saying it won’t reconnect a building in Westwood until an electrician fixes something means exactly that: a licensed electrician’s repair to the owner’s equipment and, usually, an inspector’s pass. The building stock here makes those repairs common. Census figures for the city’s largest neighborhood show roughly two homes in three rented and close to half inside buildings holding five units or more, most dating from the 1940s through the 1970s, and panels and grounding of that age often trail present code. We diagnose first, then write the price down.',
  emergencyParagraph:
    'When the service dies in Westwood, heating, cooling and the sump pump die with it, and damage grows by the day. Stay well back from a meter box wrenched loose. If a line is lying on the ground, phone 911, then the utility. Our electricians reach most of these calls the same day, weekends too.',
  commonIntro:
    'In Westwood, apartment buildings, two-families and mid-century houses usually lose their service for one of these reasons:',
  localFaqs: [
    {
      q: 'Who arranges the repair if my apartment in Westwood has no power?',
      a: 'The landlord or management company handles it. Write to them about the dead service and any notice, and save your copy. ORC 5321.04, Ohio’s landlord-tenant statute, puts the duty on owners to keep the electrical systems they supply safe and working. We repair services, not lease terms, so the owner calls us in.',
    },
    {
      q: 'Does a condo building in Westwood need approval before meter bank repairs?',
      a: 'Often it does, because the meter bank and exterior service feed every unit. The board or owner signs off, and we give them the diagnosis, repair and price in writing. Inspection Bureau, Inc. (IBI) reviews and inspects electrical work in Cincinnati, and we book that visit with the job.',
    },
  ],
  overrides: {
    ctaLine: 'Getting power back to apartments and houses in Westwood',
    band1Heading: 'Common Causes of Electricity Disconnection in Westwood',
    commonSituations: [
      'A burned socket on the meter bank of a mid-century apartment building off Werk Road',
      'A red tag on a two-family panel along Harrison Avenue with exposed conductors',
      'Half of a flat without power after a leg was lost in the panel',
      'A 1950s house left empty long enough that its service needs testing',
    ],
    proseSections: [
      {
        title: 'Getting Your Power Reconnected in Westwood',
        body: 'In Westwood, the order of work matters. Our electrician walks the service from top to bottom, weatherhead and mast first, then the run of cable to the meter can, then the panel, where grounding and bonding get tested. Whatever turns up picks the job, be it socket, mast or panel, and the matching permit. Older buildings get a close look from the inspector, so we take grounding and bonding to present code and ask for that inspection at the moment of booking. After the meter goes back, breakers close one by one, every circuit is labeled and the owner gets written notes, say on an overloaded subpanel.',
      },
      {
        title: 'Red Tags and Utility Disconnects in Westwood',
        body: 'Most owners in Westwood get it wrong when asked where their part starts. The utility’s share stops with its overhead conductors and the meter, and from the meter enclosure inward, mast, weatherhead, service cable and panel included, it’s the building owner’s. Red tags go on that equipment when someone spots danger, typically a failing panel, no ground or conductors left bare, and while one hangs the service stays dead. Tidying up around the problem changes nothing: our licensed electrician cures the cause, an inspector approves, and only then does the tag come off. Keep the tag, since the reason is written on it. Under Ohio law, meddling with a locked or pulled meter is a criminal offense.',
      },
      {
        title: 'Vacant Homes and Service Upgrades in Westwood',
        body: 'Units vacant between tenants and houses left empty after a sale in Westwood get tested before a single breaker closes, since mid-century panels and grounding may be well off code. Sometimes a short inspection is the whole story, and sometimes the panel must be replaced, which you hear after we look, not partway in. Whether it’s a refit or new correctly sized service, the labor, permit and inspection come to the same, so you see both quotes.',
      },
    ],
    whyTitle: 'Why Homeowners and Landlords in Westwood Choose Us for Disconnection Repair',
    whyParagraph:
      'Any building in Westwood that loses its service is an emergency to us, so our licensed electricians complete the fix the utility wants, pull the permit, wait with the inspector and price the job in writing first.',
    sharedFaqs: [
      {
        q: 'What does disconnection repair cost in Westwood?',
        a: 'The figure hangs on what failed. A single burned socket and a new service for an apartment building sit at opposite ends, so we diagnose before pricing and then put a flat rate in writing ahead of work, kept separate from the utility’s charges. Financing is open to qualifying homeowners.',
      },
      {
        q: 'How long will my building in Westwood be without power?',
        a: 'A single day often covers our repair. What usually stretches the outage is waiting for the inspector, whose calendar we don’t control. We book that inspection in the same breath as the repair, and no other step saves as much time.',
      },
      {
        q: 'Can I switch the service back on myself in Westwood?',
        a: 'No. The meter and its lock are the utility’s property, and Ohio’s criminal law covers anyone tampering with them. Separately, the service went dead because something was unsafe, so forced power lands straight on faulty equipment. We cure the fault and arrange the reconnect.',
      },
    ],
  },
};
