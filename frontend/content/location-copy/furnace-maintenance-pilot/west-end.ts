import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const westEnd: LocationServiceCopy = {
  localParagraph:
    'Rentals make up 87.1% of homes in the West End, by Census figures, so the owner usually books the tune-up, and what we check depends on which era the building comes from. Italianate rowhouses from before 1940 keep the furnace in a basement venting into an old chimney, so the flue and heat exchanger get the closest look. Units from the 1960s and 1970s and newer townhouses usually have a closet furnace that needs the standard cleaning and control checks. Gas and electric heat run about even. We price first and say so if nothing’s needed.',
  commonIntro:
    'Across the rowhouses and apartment buildings of the West End, these usually lead an owner to book:',
  localFaqs: [
    {
      q: 'I live in a managed apartment complex in the West End. Can I book a furnace tune-up?',
      a: 'Report the problem to your management office instead; the furnace belongs to the property, and they schedule the service. Cincinnati requires landlords who control the heat to keep units at 70F or more in cold weather. We service furnaces, not leases, and we work with managers directly.',
    },
    {
      q: 'Do the old rowhouses in the West End need a different kind of tune-up?',
      a: 'The furnace work is the same; the venting takes longer. A rowhouse built before 1940 usually sends the flue into the original chimney, so we check the pipe, joints and draft with care. Basement stairs can be tight, and that’s figured into the flat price.',
    },
  ],
  overrides: {
    ctaLine: 'Fall furnace maintenance for rowhouses and rental buildings in the West End',
    band1Heading: 'Signs a Furnace in the West End Is Due for Maintenance',
    commonSituations: [
      'An Italianate rowhouse whose basement furnace has no service tag',
      'A 1970s apartment building with a closet furnace in every unit',
      'A tenant reporting a rattle or squeal when the blower starts',
      'A newly bought rental where the seller couldn’t say when the furnace was last serviced',
    ],
    proseSections: [
      {
        title: 'What Furnace Maintenance Includes in the West End',
        body: 'Age doesn’t change the checklist in the West End, only where we spend time. Rowhouse basements need a slow walk along the flue to the old chimney, and closet units need their vent run checked. After that comes the standard list: the dirty filter comes out and a new one goes in, the blower wheel is cleaned, the motor looked over, the thermostat and controls tested against a call for heat and the wiring tightened, and the pressure switch, limit switch and flame sensor each have to prove themselves. We watch the burners and igniter through a light-off and examine the heat exchanger for cracks. One full cycle ends the visit. Fixes come priced, and nothing is swapped without a yes.',
      },
      {
        title: 'When Furnace Maintenance Is Worth It, and When It Isn’t',
        body: 'In the West End, a fall tune-up is worth it for furnaces with no service history, for a building you just took over, or where tenants mention short cycling, a new rattle, or a burning-dust smell that sticks around, and booking all the units in a building on one day is the practical way to handle it. It’s not worth paying for on a furnace serviced in the past year that runs properly, or on one with a cracked heat exchanger we’ve already found, where the money should go toward replacing it. No heat at all is a Furnace Repair call rather than maintenance. Between visits, keep filters changed and registers clear, and plan on our visit once a year.',
      },
      {
        title: 'Gas and Electric Furnace Maintenance in the West End',
        body: 'Gas leads electricity only slightly as a heating fuel in the West End. On a gas furnace we test ignition and the flame sensor, look over each burner, check the gas connection, and inspect the heat exchanger and venting. Electric furnaces get elements and sequencers tested, wiring looked over and airflow checked. Some of the electric heat here is a heat pump or baseboard; heat pumps and boilers are separate services, so book those instead.',
      },
    ],
    whyTitle: 'Why Landlords and Managers in the West End Book Furnace Maintenance With Us',
    whyParagraph:
      'Rowhouse basements and apartment closets are familiar ground for us in the West End. Each technician holds a license and insurance and has cleared a background check and drug test, and we make it right or you don’t pay.',
    sharedFaqs: [
      {
        q: 'How do you quote furnace maintenance in the West End?',
        a: 'One flat rate per furnace, set before we start and shown to the owner. Whether the furnace is gas or electric, and whether it sits in a basement or a closet, changes that rate. If we turn up a worn part, it gets its own line on the quote and waits for the owner’s okay.',
      },
      {
        q: 'How often should rental furnaces in the West End be serviced?',
        a: 'Every year, in the fall, ahead of the National Weather Service’s normal first freeze around October 25. Getting through every unit before then means a weak part shows up on a mild day, when a tenant can manage, rather than once nights turn freezing.',
      },
      {
        q: 'Is there anything our building handyman can do between tune-ups?',
        a: 'Yes. Your handyman can change a dirty filter, keep vents and the return free of furniture, replace thermostat batteries and keep the closet or basement area around the furnace clear. Those small jobs keep air moving between visits and leave room to work at the next tune-up. Opening the burner compartment or touching the gas valve is another matter and is for a licensed technician only, so please leave both closed.',
      },
    ],
  },
};
