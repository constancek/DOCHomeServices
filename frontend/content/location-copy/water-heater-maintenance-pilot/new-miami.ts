import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const newMiami: LocationServiceCopy = {
  localParagraph:
    'New Miami grew up around coke ovens and a steel mill, and its houses mostly date from the 1940s through the 1970s; Census figures put the median at 1960. Down in those basements, the gas tank usually sits beside a drain spigot nobody has cracked open since it went in, a flue pipe rusting at the seams and gas piping old enough to inspect, and a service looks over all of it. Renters fill 37.3% of homes, almost all of them detached houses, so the visit may be booked by an owner or a landlord. Either way, you hear our flat price first, plus an honest word if the tank isn’t worth the visit.',
  commonIntro:
    'In the older blocks of New Miami, a booking usually follows one of these:',
  localFaqs: [
    {
      q: 'My landlord owns the house I rent in New Miami. Who sets up water heater service?',
      a: 'Your landlord does; the heater is part of what they supply. Under ORC 5321.04, Ohio owners must keep appliances they provide in good and safe working order, (A)(4), and furnish reasonable hot water, (A)(6). Send them a written note about any trouble. We service water heaters, not leases.',
    },
    {
      q: 'Is servicing worth it on a 1950s basement setup in New Miami?',
      a: 'Usually. Those setups hide the cheap problems that turn expensive later: a spigot that weeps once turned, a flue joint rusting through, a flexible gas connector past its best. Everything we spot gets a price, and you pick what we do, if anything.',
    },
  ],
  overrides: {
    ctaLine: 'Annual water heater checkups for older houses in New Miami',
    band1Heading: 'Signs a Water Heater in New Miami Is Due for Maintenance',
    commonSituations: [
      'A gas heater in a 1950s cellar with no flush on record',
      'Crackling at the base of the tank each time the burner fires',
      'A rented house between tenants, history unknown',
      'A spigot at the bottom of the tank nobody dares to turn',
    ],
    proseSections: [
      {
        title: 'What Water Heater Maintenance Includes in New Miami',
        body: 'First we hook a hose to the spigot near the base and run the tank until the mineral grit stops coming out, since that grit is what the burner has been heating through. With spigots as old as many here, we warn you before opening if one looks likely to leak afterward. Next we pull the sacrificial rod and see how much is left; corroding is its job, and a worn one gets a quote. The pressure-relief lever gets lifted and its outlet pipe traced, and the burner, pilot, flue and gas fitting get inspected, followed by the shutoff. Anything that turns up is a repair you okay before we do it.',
      },
      {
        title: 'When Water Heater Maintenance Is Worth It, and When It Isn’t',
        body: 'A maintenance visit suits a heater that runs fine yet has never been drained, a house you closed on without paperwork, a tank whose crackling is new, or a landlord with a few rentals in New Miami. It does nothing for a tank seeping through its steel shell, which calls for a new heater, since no flush fixes a hole. The same goes for rust-tinted hot water or a heater plainly worn out; we’d tell you to bank the fee toward its replacement. Between visits, owners comfortable with a hose can let some water out of the spigot themselves.',
      },
      {
        title: 'Tank and Tankless Water Heater Maintenance in New Miami',
        body: 'Plenty of homes in New Miami have gas service, so gas tanks lead our schedule, and on those we work through the drain, the sacrificial rod, the burner and the flue. Electric models get continuity checks on each element and thermostat instead. Tankless heaters are rare here, and when we do find one it is descaled: we circulate a descaling solution through the exchanger and rinse the screen at the water inlet. Should a tank be close to retirement, we’ll mention tankless once and leave it there.',
      },
    ],
    whyTitle: 'Why Homeowners and Landlords in New Miami Book Water Heater Maintenance With Us',
    whyParagraph:
      'Cellar heaters beside old flue pipes are a regular job for us in New Miami. Our technicians are licensed and insured, pass background checks and drug tests, and quote one flat price you sign off on before any work.',
    sharedFaqs: [
      {
        q: 'What does water heater maintenance cost in New Miami?',
        a: 'One flat number, stated before we lift a tool. Three things move it: tank versus tankless, gas versus electric, and how hard the unit is to get at. A cellar heater with clear floor around it is quicker than one walled in by shelving. Saturdays cost the same as Tuesdays.',
      },
      {
        q: 'How often does a tank need servicing?',
        a: 'Yearly suits most households. Don’t hold out for the anniversary if crackling or rumbling begins; that’s the mineral layer thickening, and earlier is better. A heater you inherited with a house purchase deserves its first checkup now, regardless of season.',
      },
      {
        q: 'Can I flush the water heater myself?',
        a: 'Letting some water run out of the spigot into a bucket is fine for a handy owner, and it pulls loose grit out of the bottom of the tank. A few things are better left to us: a brittle old spigot that may never seal again once opened, the gas burner, and the relief lever, which sometimes refuses to reseat after it’s lifted.',
      },
    ],
  },
};
