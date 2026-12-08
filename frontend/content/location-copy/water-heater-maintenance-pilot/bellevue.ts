import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const bellevue: LocationServiceCopy = {
  localParagraph:
    'Bellevue’s median home dates to 1938, and 63.7% of its housing was built in 1939 or earlier, per Census figures. That makes most services here a cellar job: a flue connector to examine, a drain fitting that may not have budged in years and gas piping we check by eye. Renters are 29.9% of households, and in those homes the landlord does the booking. Whoever books, we set a flat figure before any work, and we’ll say plainly when a heater isn’t worth the money.',
  commonIntro:
    'These are what usually get a heater in Bellevue on our schedule:',
  localFaqs: [
    {
      q: 'Our house in Bellevue has a cramped old cellar. Can the heater still be serviced?',
      a: 'Nearly always. We carry hose long enough to reach a floor drain or the yard, open the old fitting by hand, and swap it only if it won’t reseal and you say yes. Low beams and narrow steps slow us a little, and the flat quote already allows for that.',
    },
    {
      q: 'I rent in Bellevue. Who arranges heater maintenance?',
      a: 'Your landlord, because the heater belongs to them. If it pops, rumbles or runs short, write to them about it and keep a copy. When the owner wants us in, we arrange access through them. We service water heaters, not leases.',
    },
  ],
  overrides: {
    ctaLine: 'Heater tune-ups for pre-war houses in Bellevue',
    band1Heading: 'Signs a Water Heater in Bellevue Is Due for Maintenance',
    commonSituations: [
      'A cellar heater in a 1930s house that has never been emptied',
      'A house near Fairfield Avenue bought with no tank records',
      'Knocking and popping as the burner lights',
      'A drain fitting so old the last owner wouldn’t touch it',
    ],
    proseSections: [
      {
        title: 'What Water Heater Maintenance Includes in Bellevue',
        body: 'In Bellevue’s older cellars, step one is opening the drain fitting without snapping it. Then we empty the heater and rinse out the silt every tank gathers on its floor. The anode, a rod that gives itself up to rust ahead of the tank, gets checked, and a price comes with it if it’s worn through. We test the relief valve and look at its drop pipe; on gas heaters we inspect burner, pilot, flue and fitting, on electric ones the elements and thermostats. The cold shutoff gets a look last. You approve any repair before it happens.',
      },
      {
        title: 'When Water Heater Maintenance Is Worth It, and When It Isn’t',
        body: 'Booking is sensible when the heater works but has never been drained, when you’ve moved into one of the pre-war houses here without any records, or when popping or rumbling has just begun. It isn’t sensible on a shell already leaking, which needs replacing however clean it gets, or a tank with rusty hot water or nearly worn out; we’ll tell you to keep the money for a new heater. For a healthy tank we recommend a yearly visit, and between visits a handy owner can draw a bucket off the bottom.',
      },
      {
        title: 'Tank and Tankless Water Heater Maintenance in Bellevue',
        body: 'Gas heat is the norm in Bellevue, so most maintenance visits there start at a gas tank: we drain it, pull the anode, then inspect the burner and flue. On an electric tank the elements and thermostats get tested instead. A tankless unit gets a descaling solution flushed around its heat exchanger and its inlet filter washed. When a tank is due, we’ll mention tankless once and leave it there.',
      },
    ],
    whyTitle: 'Why Homeowners in Bellevue Book Water Heater Maintenance With Us',
    whyParagraph:
      'Cellar heaters under houses from before 1940 are the core of our work in Bellevue. Each technician carries a license and insurance and has cleared background and drug screening, and the flat figure comes first, with no overtime added on weekends.',
    sharedFaqs: [
      {
        q: 'How is heater maintenance priced in Bellevue?',
        a: 'You get a single flat figure before we start. It depends on the heater, tank or tankless, on gas versus electric, and on access. Working down a steep 1930s cellar stair takes more time than working beside a garage heater.',
      },
      {
        q: 'Does a heater really need servicing every year?',
        a: 'A yearly visit is our usual advice, especially for a tank that has never been drained. If it starts popping or rumbling sooner, that’s silt, and it’s worth us looking before the year is out. Tankless heaters get a yearly descale.',
      },
      {
        q: 'Can I drain silt from the heater myself?',
        a: 'A little, yes. If you’re handy, run a bucket from the drain fitting, or hose it to a floor drain, between visits. In a house this old the fitting may be brittle, so if it’s stiff, leave it. Gas burner checks and the relief valve test are ours.',
      },
    ],
  },
};
