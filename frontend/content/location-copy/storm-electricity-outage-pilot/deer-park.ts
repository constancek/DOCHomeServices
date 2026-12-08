import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const deerPark: LocationServiceCopy = {
  localParagraph:
    'In Deer Park, the one house left dark after a storm has nearly always lost a part the owner pays for, and the surge riding in behind the wind can cost more than the bent mast. By Census figures, nearly a third of homes here predate 1940 and most of the rest went up over the next two decades, so a roof-through mast, original entrance cable and an elderly panel often hide behind the obvious damage. You sign off on a price after seeing our photographs.',
  emergencyParagraph:
    'Power loss after a storm leaves the furnace and air conditioning dead and the sump pump idle while rain keeps falling. If a line comes down, call 911 and the utility before anyone else. The morning after fills our diary fast, but we still reach most callers before the day ends, weekend or weekday.',
  commonIntro:
    'Nearly eight in ten houses in Deer Park date from before 1960, and the storm damage we find on them tends to fall into four kinds:',
  localFaqs: [
    {
      q: 'I rent a house in Deer Park that went dark in the storm. Who fixes it?',
      a: 'Email or write to whoever you pay rent, with a few phone photos, and keep a dated copy. ORC 5321.04 requires an Ohio landlord to keep the electrical systems and fixtures they furnish in good and safe working order. Leases are between you and them; the owner hires us and gets our photographs.',
    },
    {
      q: 'Will a storm repair on a 1940s house in Deer Park run bigger than on a newer one?',
      a: 'It often does. Houses that age more often bring the mast up through the roof and still carry entrance cable from decades back, so one limb on the drop can damage the roof seal, the cable and sometimes the panel. If the panel needs replacing, you hear it before we start, never halfway through.',
    },
  ],
  overrides: {
    ctaLine: 'Storm-bent masts and surge-hit panels repaired for older houses in Deer Park',
    band1Heading: 'Storm Damage We Repair in Deer Park',
    commonSituations: [
      'A 1940s house whose mast through the roof bent back once a limb struck the drop',
      'Old entrance cable flattened or stretched by the pull on the drop, swapped out rather than taped',
      'A meter socket with scorch marks from heat, which can’t be put back into service',
      'A furnace board and the panel bus wrecked by a surge while the siding and meter look fine',
    ],
    proseSections: [
      {
        title: 'When Your House Stays Dark After a Storm in Deer Park',
        body: 'If next door’s porch light is burning while you hunt for candles in Deer Park, the trouble is on your own equipment. Duke Energy Ohio’s share ends at the meter and takes in the poles and the service line. From the weatherhead and mast down through the meter box to the panel, the homeowner owns it, and the meter box is the bit people never guess. Because of that split, utility crews fix their part and then leave a dangling box without power. We photograph the damage, rebuild it and file with Inspection Bureau, Inc. (IBI), the electrical inspector here, and after its sign-off the meter returns.',
      },
      {
        title: 'Storm Safety Before the Repair in Deer Park',
        body: 'Picture a wire curled across the driveway; it is live until the utility says it isn’t. Keep everyone, the dog included, inside the house, and leave any limb lying on it alone. The phone order is 911 first, the utility second. A portable generator sits on the patio or lawn, away from doors and windows, feeding a fridge and a lamp by cord. Never backfeed it into a socket or the panel without a transfer switch; that pushes power along the street and can electrocute a lineworker. If the main breaker has tripped twice, give up on it. Let us look at the mast or meter before anybody starts sawing.',
      },
      {
        title: 'Surge Damage After a Storm in Deer Park',
        body: 'Frequently the outage turns out to be the smaller bill. Lightning that lands near the line forces a spike through every plugged-in thing, and in these houses that can mean a dead furnace control board, heat pump inverter, range or television. With the service already open for storm work, adding a whole-home surge protector at the panel makes sense, and it’s the cheapest kind of protection we install.',
      },
    ],
    whyTitle: 'Why Homeowners in Deer Park Call Us After a Storm',
    whyParagraph:
      'Storm-dark houses jump our queue. Our licensed electricians take insurer-ready photos, fit a new mast, meter base or entrance cable where it’s needed, deal with the inspector and fix the price before a wire is cut.',
    sharedFaqs: [
      {
        q: 'Why does the street have power while my house in Deer Park is still dark?',
        a: 'Restoration crews work the utility’s side of the meter and nothing beyond it. If your meter box was ripped loose or the mast doubled over, energizing the house would be unsafe, so they leave it while the rest of the street comes back on. Your house stays dark until a licensed electrician’s repair passes inspection.',
      },
      {
        q: 'What will my insurer ask for after a storm damages my meter in Deer Park?',
        a: 'Most adjusters want photographs plus an itemized invoice. Storm damage to the homeowner’s side runs through your own policy, not the utility, and the insurer alone settles what it pays, so we photograph everything before the repair and itemize the bill to give the adjuster what it asks for. Financing is also available for qualifying homeowners who would rather spread the cost.',
      },
      {
        q: 'How soon after a storm can you come to Deer Park?',
        a: 'Ring at first light. Once a storm passes, it seems everyone on this side of town phones the same morning, so electricians and inspectors get booked in strict order. Even so, we reach most of those calls before the day is over, and the work itself seldom needs longer than a single day.',
      },
    ],
  },
};
