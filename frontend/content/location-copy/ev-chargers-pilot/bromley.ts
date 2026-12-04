import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const bromley: LocationServiceCopy = {
  localParagraph:
    'Bromley is small, mostly detached houses near the Ohio, and just over half of them went up in 1939 or earlier, per Census figures. Some of those still carry the modest service they were built with, which can leave little room for a 240-volt circuit, while others were updated long ago. Owners outnumber renters about three to one. Our visit starts with the panel and the load math, includes a plain word if the Level 1 cord suits your driving, and ends with a quote before any work.',
  commonIntro:
    'Older detached houses beside the Ohio make up most of Bromley, and charger calls there usually start like this.',
  localFaqs: [
    {
      q: 'Will a 1930s house in Bromley need new service for a charger?',
      a: 'Not always. Some houses that old still run on the small service they started with, and plenty were upgraded somewhere along the way. Only the load figures tell us which one you have. If it’s short, a charging controller usually costs less than heavier service, and we quote both.',
    },
    {
      q: 'Our basement took water in Bromley. Can a charger go in now?',
      a: 'Have the panel and any wiring that sat in water looked at first. Breakers and wire that got soaked can fail weeks later, so that check comes before anything new. Once the panel checks out, a charger install is ordinary work and priced like any other.',
    },
  ],
  overrides: {
    ctaLine: 'Level 2 home charging for older houses in Bromley',
    band1Heading: 'When a Home in Bromley Needs an EV Charger',
    commonSituations: [
      'A first EV at a pre-1940 house with a modest original service',
      'A 120-volt cord that can’t refill a week of commuting',
      'A breaker that drops when the dryer and the car charge at once',
      'An owner who’d rather charge late at night than drive to a public station',
    ],
    proseSections: [
      {
        title: 'Benefits of a Home EV Charger in Bromley',
        body: 'In Bromley, a Level 2 unit lets the car charge while you sleep and wake up ready. It runs well ahead of a household outlet, so each night banks more range and less of the day goes to waiting, and you stop looking around for an open public plug. Charging at home often costs less than a public station too, and a number of utilities cut the rate off-peak, which is worth a call to yours. Getting those savings safely is what the install is really about, because breaker size, wire and grounding have to match the charger to keep it from heating up. A charger also counts when you sell, since buyers of older houses have begun noticing one.',
      },
      {
        title: 'Level 1 or Level 2 EV Charging in Bromley',
        body: 'Some owners in Bromley can skip us altogether. A handful of short trips a day, plus a parking spot near a sound outlet, may be all the slow Level 1 cord ever needs to handle. Commuters and two-EV homes usually want more, which means Level 2 on its own 240-volt circuit. If you stay with the cord, check what that outlet shares a circuit with, because in older houses one breaker often feeds several rooms. Don’t ever run the cord through an extension cord or into a receptacle that’s worn, loose or warm. A car parked on the street is a hard case for any home charger, and we’ll say so.',
      },
      {
        title: 'Panel Capacity and Permits for an EV Charger in Bromley',
        body: 'A 1930s date on the house doesn’t settle it, but the load figures do. If they leave room, the charger gets a dedicated circuit. If they don’t, you see a controller that limits charging priced beside a larger panel or service, and the pick is yours. Should you choose the service upgrade, Duke Energy Kentucky has to be involved, and we coordinate that with them. Whichever way it goes, we pull the permit and set up the final inspection.',
      },
    ],
    whyTitle: 'Why Homeowners in Bromley Choose Us for EV Charger Installation',
    whyParagraph:
      'A licensed electrician checks your panel and the load first, tells you straight if it needs an upgrade or load control, and installs to code. The price is set before any work starts, and it holds.',
    sharedFaqs: [
      {
        q: 'What should I expect to pay for a charger install in Bromley?',
        a: 'You’ll get one flat rate once we’ve seen the panel, because three things move the number: the charger you want, how far the wire has to travel to where you park, and whether the panel needs work first. You approve that price before anything starts, and financing is available if you’d rather spread the cost.',
      },
      {
        q: 'How long will a charger install keep you at my house in Bromley?',
        a: 'Most installs take several hours. An awkward route through an older house adds some time, and panel work adds more. We go over the timing before starting, so the day holds no surprises and you know when the car can charge again.',
      },
      {
        q: 'Is a home charger something I can wire myself in Bromley?',
        a: 'Better not. Sizing the breaker and circuit, figuring the panel’s load and getting a permit and inspection are licensed electrician work. On an older service, a small sizing mistake becomes a hot wire under a charger that runs for hours.',
      },
    ],
  },
};
