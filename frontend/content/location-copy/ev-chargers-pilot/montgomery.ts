import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const montgomery: LocationServiceCopy = {
  localParagraph:
    'In Montgomery, more homes date from the 1970s than from any other decade, and nine in ten have their owners living in them, Census figures show. Breaker panels installed between the 1950s and the 1970s have often been filled to the last slot, so fitting a 240-volt charger may take load management or panel work. Newer houses usually have space. We size up the panel with a load calculation first, admit it when the cord in your trunk is enough, and set the number before anyone touches the panel.',
  commonIntro:
    'Most houses here went up between the 1950s and 1970s, and these are the four charger requests we hear most often in Montgomery.',
  localFaqs: [
    {
      q: 'Does the panel in my 1970s house have room for a charger in Montgomery?',
      a: 'The load calculation settles that. Plenty of panels from that decade look packed yet still have capacity, and some honestly don’t. With room, the charger gets a circuit of its own. Without it, we price load management beside a service upgrade arranged with Duke Energy, and you decide which way to go.',
    },
    {
      q: 'Does a charger help when we sell our house in Montgomery?',
      a: 'It can. A home charging station is turning into something future buyers look for, and a permitted, inspected install is easier to point to than a cord hanging on a hook. We won’t promise it lifts the sale price, but it rarely counts against a house.',
    },
  ],
  overrides: {
    ctaLine: 'Level 2 home charging for established houses in Montgomery',
    band1Heading: 'When a Home in Montgomery Needs an EV Charger',
    commonSituations: [
      'A 1970s panel without an open space and a new EV on the way',
      'Two EVs in the family and nothing but the cords they came with',
      'A daily I-71 or I-275 commute that a 120-volt outlet can’t keep up with',
      'Breakers already tripping when the air conditioner and the kitchen run together',
    ],
    proseSections: [
      {
        title: 'Benefits of a Home EV Charger in Montgomery',
        body: 'A Level 2 charger restores a battery at a rate a wall outlet can’t approach, so a single evening connected becomes a full day of driving with little downtime. Overnight is usually all it needs, which means the car is ready when you head out along Montgomery Road and no public station enters the picture. Power drawn at home often costs less than public charging, and many utilities discount late-night electricity, so the charging can shift into those hours. A licensed electrician matches breaker, wire and grounding to the unit, keeping an older panel from overheating or straining. Since buyers increasingly expect a charger, it helps at resale too.',
      },
      {
        title: 'Level 1 or Level 2 EV Charging in Montgomery',
        body: 'Honesty first, because some drivers here don’t need us. Light mileage and a healthy outlet beside the car can be covered by the 120-volt cord, which charges at a crawl but does charge. Long interstate commutes, or a couple of EVs under one roof, are the real case for Level 2 on a circuit run just for it at 240 volts. If you stay with the cord, look into two things first: find out what else is wired to that outlet’s breaker, and never route the cord through an extension cord or into a receptacle that’s cracked, loose or warm. Where the car sleeps matters as well, since a car that spends nights on the street seldom suits a home charger.',
      },
      {
        title: 'Panel Capacity and Permits for an EV Charger in Montgomery',
        body: 'The decade a house went up hints at whether the panel can take a charger, though only the load calculation gives the answer. If it shows spare capacity, the charger gets a dedicated circuit. If there is too little, you get two quotes, one for load management and one for a panel or service upgrade, and you pick between them. On the paperwork side, building permits come from the city’s Community Development Department, and an agency the city contracts inspects electrical work. We file the paperwork and book the visit.',
      },
    ],
    whyTitle: 'Why Homeowners in Montgomery Choose Us for EV Charger Installation',
    whyParagraph:
      'Each job starts with a licensed electrician reading your panel and working through the load. You hear plainly whether it calls for an upgrade or load management, and the wiring goes in to code at the figure you okayed.',
    sharedFaqs: [
      {
        q: 'What goes into the price of an EV charger in Montgomery?',
        a: 'Three things, folded into one flat figure once we’ve opened the panel, namely the charger, the length of the run from the panel out to your car, and whatever the panel itself requires. A crowded 1970s panel usually moves the total most. Once you approve the quote it doesn’t change, and financing is available if you’d rather spread it out.',
      },
      {
        q: 'How long does a Level 2 install take in Montgomery?',
        a: 'Several hours for most houses, though panel or service work lengthens the job. Before anything begins, you hear the timeline, the window when power will be off and when the charger goes live, so you can plan the day around it.',
      },
      {
        q: 'Can a handy homeowner install a charger in Montgomery?',
        a: 'We’d advise against it. Circuit sizing and the load calculation call for an electrician’s training, and the work goes through a permit and an inspection either way. Hire it out to someone licensed, and file the inspection record with the house papers, since a buyer may ask to see it.',
      },
    ],
  },
};
