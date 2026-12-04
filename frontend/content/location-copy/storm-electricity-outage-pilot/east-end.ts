import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const eastEnd: LocationServiceCopy = {
  localParagraph:
    'When the lights along Eastern Avenue come back after a storm and your house in the East End stays dark, the break is almost always on equipment you own. More than half the homes here were built before 1940, Census figures show, and many still have a mast through the roof, original entrance cable and an older panel, so a storm can do more than the obvious damage. Newer houses on Riverside Drive still catch limbs on the drop. Whatever the storm hit, we photograph it all and agree the price with you before the repair starts.',
  emergencyParagraph:
    'In the East End, storm outages shut off the furnace or the air conditioner and leave a basement sump pump idle at the worst moment, with rain still getting in. If a wire is down, dial 911, then Duke Energy Ohio, before anything else. Electricians are swamped by the next morning, yet we still get out to most callers here before nightfall.',
  commonIntro:
    'Prewar cottages, rowhouses and newer condos by the river share the same weak points when a storm drags on the service. These are the repairs we make most:',
  localFaqs: [
    {
      q: 'Does a flooded basement change a storm repair in the East End?',
      a: 'It can. River flooding is a real thing here, and the National Weather Service notes basement flooding in the East End at high river stages. Any panel or wiring that sat underwater stays off until we’ve checked it, and usually it gets replaced. Tell us on the phone, and the panel work is priced before we begin.',
    },
    {
      q: 'I rent out a house in the East End. Who books the storm repair?',
      a: 'The owner does. Ohio’s landlord law, ORC 5321.04, leaves the landlord holding the duty for whatever electrical system they supplied, which has to stay in good and safe working order. Tenants put the dark unit or damage in a dated note, photos attached. Wiring is our end of it, and we sort the reconnect out with whoever owns the place.',
    },
  ],
  overrides: {
    ctaLine: 'Storm damage repaired for homes in the East End',
    band1Heading: 'Storm Damage We Repair in the East End',
    commonSituations: [
      'A meter box peeled off the brick of a prewar cottage, conduit dangling down the wall',
      'A mast through an old roof bent over by a branch that landed on the service drop',
      'A cracked weatherhead letting rain run down the entrance cable toward the meter',
      'Breakers and the panel bus scorched by a surge while the outside looks fine',
    ],
    proseSections: [
      {
        title: 'When Your House Stays Dark After a Storm in the East End',
        body: 'Picture the porch lights coming on all down your block while your own rooms sit black. That tells us the storm broke something you own, not the utility. Duke Energy Ohio answers for its poles, its line up to your wall and the meter. From the box upward, mast and weatherhead too, plus the panel indoors, the gear belongs to you, and that box surprises most owners. It matters because linemen quit at the meter and leave a damaged box dead until someone repairs it. We photograph it, fix it, pull the permit through Inspections Bureau, Inc. (IBI), walk the inspector round and set up the reconnect.',
      },
      {
        title: 'Storm Safety Before the Repair in the East End',
        body: 'You can’t see current, so a wire on the ground gets a very wide berth. Kids and dogs come indoors, and a limb draped over a line is left right where it landed. Ring 911 and the utility first. If you run a portable generator, set it on open ground, nowhere near a door or window, with each appliance on its own extension cord. Feed it into a wall socket or the panel without a transfer switch and it pushes current out onto the street, which can kill the lineman fixing it. If the main breaker drops again after one reset, leave it down. When you call us, report damage to the meter or mast first, since the branches can wait.',
      },
      {
        title: 'Surge Damage After a Storm in the East End',
        body: 'Often the nastier bill after a storm turns up indoors. A strike near the service can ride the wiring into the house and finish off the furnace’s circuit board, the stove, a TV and the inverter in a heat pump all at once. Nothing we install costs less to protect a house than a whole-home surge protector at the panel, and with the service already opened up for storm work, it slots in easily.',
      },
    ],
    whyTitle: 'Why Homeowners and Landlords in the East End Call Us After a Storm',
    whyParagraph:
      'A storm that leaves you in the dark is treated as an emergency here. Licensed electricians take insurer-ready photos, rebuild the damaged mast, meter base or entrance cable, stand with the inspector and give a set price up front.',
    sharedFaqs: [
      {
        q: 'Why is the street back on but my house in the East End still dark?',
        a: 'Duke Energy Ohio’s crews put their own equipment right and hand back at the meter. Your box dangling off the brick, or the mast folded over, they leave alone, and the house waits for a licensed electrician to rebuild it and an inspector to pass it before the meter is set again.',
      },
      {
        q: 'What will my insurer need after storm damage in the East End?',
        a: 'Adjusters nearly always ask for two things, photos showing how the storm left your equipment and an invoice set out line by line. Anything broken on the owner’s side is a matter between you and your insurer, since the utility won’t pay for it. We hand over both, and qualifying homeowners can spread the cost with financing.',
      },
      {
        q: 'How soon can you get to the East End after a storm?',
        a: 'Ring us first and pick up branches later. The day after a big storm, phones go off across the city and inspectors’ calendars fill alongside ours, so the order of calls sets the order of visits. Even so, we get to most callers here the same day, weekends included, and finish most repairs in a single day.',
      },
    ],
  },
};
