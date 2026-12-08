import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const forestPark: LocationServiceCopy = {
  localParagraph:
    'Forest Park was planned from scratch, with the first houses opening in 1956, and Census figures put the median at 1969. That makes most homes here ranches and bi-levels from the 1960s and 1970s, each with a short mast on a low roof, alongside about a quarter of units in apartments and close to half of households renting. A short mast is no safer for its height: branches still bend it, and its original cable has been out in the weather a long time. Every job starts with an inspection and a price you approve.',
  emergencyParagraph:
    'Sparking at the top of the mast, a mast hauled off the roof by a limb or half the house losing power is urgent, because each one means the service feeding your home has been damaged. A wire on the ground can still carry current, so stay well back from it and report it to Duke Energy Ohio, whose crews handle the utility side. We cover the homeowner’s side of the repair and reach most of these calls the same day, Saturdays and Sundays too.',
  commonIntro: 'Ranch and bi-level owners in Forest Park usually notice one of these first:',
  localFaqs: [
    {
      q: 'Who reviews an electrical permit for mast work in Forest Park?',
      a: 'For Forest Park, electrical permits go to Inspection Bureau, Inc. (IBI), not the city’s Building Department, which looks after building permits. We send the application in when you book a mast job and schedule IBI’s visit, and the utility reconnects after the work passes.',
    },
    {
      q: 'I’m a landlord in Forest Park. Is a damaged mast my responsibility?',
      a: 'Yes. Ohio’s landlord law, ORC 5321.04, has owners keep the electrical fixtures and systems they supplied in good and safe working order, and a rental’s service mast counts. We fix masts, not leases. Ask tenants to tell you about leaning masts or flickering lights, then book us and we’ll arrange entry.',
    },
  ],
  overrides: {
    ctaLine: 'Service mast repair for houses and rentals in Forest Park',
    band1Heading: 'Signs You Need Service Mast Repair in Forest Park',
    commonSituations: [
      'A short mast on a bi-level roof leaning after a branch caught the service drop',
      'Flickering lights all through the house whenever the wind blows hard',
      'Rust streaks down the siding beneath the weatherhead fittings',
      'A meter box pulling away from the wall of a rental house',
    ],
    proseSections: [
      {
        title: 'Repair or Replace Your Service Mast in Forest Park',
        body: 'How far gone the mast is decides the job. If the pipe is straight and only a strap has slipped, the weatherhead seal has cracked or the flashing is thin, we repair that one part. A bent pipe, heavy corrosion or storm wreckage calls for a new mast. Cable whose jacket has turned chalky or split is replaced outright, and on houses in Forest Park from the 1960s and 1970s that’s often the first cable the house ever had. We go over the panel, meter socket and cable before planning, and home rewiring comes up only if the inside wiring needs it.',
      },
      {
        title: 'Storm Damage to Service Masts in Forest Park',
        body: 'Forest Park sees most mast repairs after rough weather. On a ranch here, the short mast is what gives when a limb settles on the service drop, because the pole is built not to, and long windy spells can bend it slowly as well. Either way, the bend cracks the flashing collar at the roof and tugs the drop’s anchor loose, letting water trickle in, and the utility leaves service off until both are fixed. For storm damage on the owner’s side, ask the company that insures the house, not the utility. Afterward, check from the street that the pipe is upright, the weatherhead hugs the siding and the meter box sits even.',
      },
      {
        title: 'The Utility’s Side and Yours in Forest Park',
        body: 'On a house in Forest Park, the utility’s wires run from the pole and stop at the connection on your wall, and the meter is theirs as well. Everything else outside, from the steel pipe to the meter box, is the owner’s responsibility. Our work, normally a single day, fits between the utility’s disconnect and its reconnect, and the inspector comes last. Service stays off until that inspection is passed, which is why our permit application goes in at booking.',
      },
    ],
    whyTitle: 'Why Homeowners and Landlords in Forest Park Choose Us for Mast Repair',
    whyParagraph:
      'Every quote comes after a licensed electrician has looked at the whole service entrance. We bring the mast to code, reflash where it meets the roof and file the permit on booking, and the approved price holds.',
    sharedFaqs: [
      {
        q: 'How much is mast repair for a house in Forest Park?',
        a: 'It’s quoted as a flat rate after the service entrance has been looked at. Resealing a weatherhead is a much smaller job than a new mast, and the cable, the flashing and the permit change the total too. Landlords and owners approve that number before work starts, and financing is available to qualifying homeowners who want to spread it out.',
      },
      {
        q: 'How long is a house in Forest Park without power for mast replacement?',
        a: 'We generally need a single day for the electrical side. How long the house goes without power is set by the utility, which disconnects first and reconnects only once the inspector has passed the work. Having the inspection booked from day one is what keeps that stretch short.',
      },
      {
        q: 'Can a falling branch bend my service mast?',
        a: 'It’s the classic cause. The pole is anchored to stay put, so the load from a branch on the drop goes to your mast, and strong wind can bend it over time. A bent mast opens gaps at the roof and the drop anchor, water gets down to the meter base, and the power stays off until it’s repaired.',
      },
    ],
  },
};
