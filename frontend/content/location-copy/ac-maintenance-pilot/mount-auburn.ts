import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const mountAuburn: LocationServiceCopy = {
  localParagraph:
    'Mount Auburn has two kinds of AC work. The bigger one is 19th-century houses split into flats; Census figures show 56.6% of homes built in 1939 or earlier, so central air was fitted later with long duct runs and an air handler tucked in an attic or cellar. The other is the newer buildings from the 2010s, which are a straightforward coil, drain and electrical check. Most homes are rented, so it is usually the owner who books, and we set the price with them before work begins and say plainly when nothing is needed.',
  commonIntro:
    'In the converted Victorians and newer apartment buildings up here, maintenance usually starts with one of these:',
  localFaqs: [
    {
      q: 'Who arranges AC maintenance for a rented flat in Mount Auburn?',
      a: 'Whoever owns or manages the building sets it up. Tenants should send them a written note about drips, rattles or weak cooling. Ohio’s ORC 5321.04 (A)(4) holds a landlord who furnishes air conditioning to keeping it in good and safe working order. Air conditioners are our trade; leases aren’t.',
    },
    {
      q: 'Does a tune-up on a house in the Prospect Hill district need city approval?',
      a: 'No, because routine service doesn’t change anything on the outside: cleaning and testing the existing system is ordinary maintenance. Prospect Hill is a local historic district where exterior changes go through the Historic Conservation Board, so approval only becomes a question if a repair would move or add outdoor equipment, and in that case we check with the city first.',
    },
  ],
  overrides: {
    ctaLine: 'Spring AC tune-ups for converted Victorians and apartments in Mount Auburn',
    band1Heading: 'Signs an AC in Mount Auburn Is Due for Maintenance',
    commonSituations: [
      'A Victorian cut into four flats, each with its own condenser and no service record',
      'A third-floor flat that stays warm because the duct run from the cellar is so long',
      'A stain spreading on a ceiling under an attic air handler',
      'A newer building where the closet units have never had their drains cleared',
    ],
    proseSections: [
      {
        title: 'What AC Maintenance Includes in Mount Auburn',
        body: 'A gray filter gets traded out to begin. Beside the house, the condenser coil is hosed and the weeds and litter that gather in those slim side yards are pulled. Up in the attic or down in the cellar, the evaporator coil is studied, its drain blown through and its pan inspected, because an attic spill lands on the ceiling of the flat underneath. Gauges show the refrigerant charge, and a short reading means a leak, quoted apart. Capacitor, contactor, terminals, blower, airflow and thermostat all get tested before one uninterrupted cooling run, and any parts that turn up needing replacement are the owner’s call.',
      },
      {
        title: 'When AC Maintenance Is Worth It, and When It Isn’t',
        body: 'Spend the money when nobody can produce a service record, the building has just been sold, a drain has spilled, a hum or rattle is new, or the top floor runs hotter than the bottom. Owners with several systems in one converted house save trips by grouping them. Hold off if a technician serviced it inside the year and it runs properly. Warm air or ice calls for AC Repair rather than a tune-up, and if we’ve already recommended a new system, put the money toward AC Installation & Replacement instead. Window units aren’t ours to service. For everything else, annual service is what we advise.',
      },
      {
        title: 'Central Air and Heat Pump Maintenance in Mount Auburn',
        body: 'Plain central air sits idle once summer ends, which makes a single spring service enough. A heat pump keeps the flat warm in winter as well, so it returns each fall for a heating test covering the reversing valve and defrost board. Which kind you have often follows the building: electric heat runs much higher in the newer buildings than in the old houses, and that’s where heat pumps mostly turn up.',
      },
    ],
    whyTitle: 'Why Landlords and Residents in Mount Auburn Book AC Maintenance With Us',
    whyParagraph:
      'Duct runs climbing three floors, attic blowers and condensers squeezed beside old brick are ordinary days for us here. Each technician holds a license and insurance, all hires pass background and drug screening, and one flat price gets approved first.',
    sharedFaqs: [
      {
        q: 'What does an AC tune-up cost in Mount Auburn?',
        a: 'One flat figure, named before we unpack our tools. It follows the system type and the climb to reach the blower and condenser, so an attic unit three flights up adds time and shows in the number. Anything the tune-up turns up that needs fixing gets its own quote for the owner to approve, separate from the visit itself.',
      },
      {
        q: 'Is once a year enough for AC maintenance?',
        a: 'For most equipment, yes. Aim for spring, ahead of the long hot spell and before the calendar crowds. Heat pumps want an autumn look too, because they warm the building through winter and so work both seasons. Owners with several units can line them all up on a single day.',
      },
      {
        q: 'Is there anything I can do for my AC myself?',
        a: 'A little. Swap a grimy filter, keep weeds and litter off the condenser, keep furniture away from registers and returns, and refresh thermostat batteries. The outdoor panels, the refrigerant tubing and any flattened coil fins stay with us.',
      },
    ],
  },
};
