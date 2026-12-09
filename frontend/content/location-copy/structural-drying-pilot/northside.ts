import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const northside: LocationServiceCopy = {
  localParagraph:
    'Walk a block off Hamilton Avenue in Northside and most of the houses you pass were framed before 1940, which Census counts put at better than half the neighborhood. When one of them takes on water, the trouble sits where a mop can’t follow, in the subfloor under a rug, the bottom plate of a stud wall and the paper backing of the drywall. Any plaster or old plank flooring lets go of water at its own slow pace, so we quote the drying before unloading anything, and in the many rented houses on these streets that quote goes to the owner.',
  emergencyParagraph:
    'Soaked joists in a shut house in Northside won’t dry by waiting, and each day they sit wet pushes a floor closer to cupping and a back bedroom closer to a stale, sour smell. Where water rose to outlet height, kill that room at the breaker before you go in, and if getting to the panel means wading, leave it alone until we arrive. Our crews can usually be setting up the same afternoon, Saturdays and Sundays included.',
  commonIntro:
    'Whether it is a prewar house near Hamilton Avenue or a duplex farther up the hill, a wet home in Northside usually hides its water in these spots.',
  localFaqs: [
    {
      q: 'Why do the oldest houses in Northside hold onto water so long?',
      a: 'Heavier old framing, along with any plaster or plank flooring, holds water deeper in the material than modern drywall does, so it lets go grudgingly once it has soaked in. The method doesn’t change for a house built before the war, but the fans stay put longer, and comparison readings rather than a date on the calendar decide when those slow pieces are done.',
    },
    {
      q: 'I rent a flat in Northside, so what is my part in the drying?',
      a: 'Your part is small but it matters, which means telling the landlord which rooms took water and how far up the walls it climbed, then leaving every machine switched on, nights included, however tired you get of the hum. Under ORC 5321.04 (A)(2) an Ohio landlord has to keep the place fit to live in, and since the building is theirs, they book and approve the drying.',
    },
  ],
  overrides: {
    ctaLine: 'Water pulled from the joists, sill plates and wall cavities of houses across Northside, and proved gone with a meter',
    band1Heading: 'Where Homes in Northside Need Structural Drying',
    commonSituations: [
      'A rug-covered subfloor in a prewar double that stayed damp after the mopping',
      'The bottom plate and lowest studs of a wall the water ran along',
      'Plank flooring that has started to crown or lift at the seams',
      'A ceiling under an upstairs bathroom whose supply line let go',
    ],
    proseSections: [
      {
        title: 'How Structural Drying Works in Northside',
        body: 'Before any fan is set down in a house in Northside, we walk the rooms with a pin meter and a non-contact meter, plus a thermal camera when the pattern is unclear, because water that escaped a kitchen or bath line usually wandered farther inside the walls than across the floor. Anything wet behind a sealed surface gets a few small holes drilled near its base, sometimes with a baseboard pulled, so dry air can get in without the wall coming down. Then the setup goes in, high-velocity drying fans aimed at the wet framing and a dehumidifier pulling the moisture they free out of the room, and on every visit we return to the very same marked spots to record the numbers. When the last of them reads normal, the log is yours and the gear leaves, billed at the figure you approved on day one.',
      },
      {
        title: 'Structural Drying Below the Surface in Northside',
        body: 'A couple of floor fans and an open window will make a room in Northside feel fresh by evening, and that is exactly the trap, because the subfloor and the core of the drywall go on holding water the breeze never reaches. Drywall even drinks upward inside the sheet, so the wet band can sit a hand’s width above the stain on the paint, which is how a hallway that seemed fine in spring ends up smelling sour by summer. Restoration fans are built to pull water out of the material rather than skim its face, and the dehumidifier beside them grabs that water before it can soak back into the wood. They hum all day and all night and your electric bill notices, but a night switched off quietly undoes part of the day before.',
      },
      {
        title: 'When Structural Drying Is Finished in Northside',
        body: 'Finished, in a house in Northside, means the soaked areas read the same as matching material in a room the water never reached, a closet wall upstairs, say, or a dry stretch of subfloor across the hall, and still read that way on the following visit. Most houses get there in three to five days, while one with plaster walls or plank floors can need more. Pad under carpet and insulation that drank water rarely make it, wallboard that met only clean water usually stays and dries, and the full set of numbers is handed over before we pack up.',
      },
    ],
    whyTitle: 'Why Families and Landlords in Northside Call Us for Structural Drying',
    whyParagraph:
      'Nobody can see whether a joist is dry, which makes drying an easy job to stretch out, so we record meter numbers from the same marked spots every visit and go over them with you before a cord is pulled. Setup happens on the first trip, at a price you have already seen.',
    sharedFaqs: [
      {
        q: 'Can I switch the machines off while we sleep?',
        a: 'Please don’t, since the fans only pull water while they spin, and a quiet night lets the moisture still buried in the framing creep back into wood that had started to dry. In Northside as anywhere, an overnight shutoff is the single most common reason a job drags on twice as long, so put up with the hum and the bigger electric bill for those few days.',
      },
      {
        q: 'What number tells you the house is dry?',
        a: 'There is no universal number, since dry pine, dry drywall and dry plaster each read differently and a muggy week nudges all of them. We take our target from the same material in a part of your house that stayed dry, then call each wet area finished when it matches that target and still matches it a visit later.',
      },
      {
        q: 'Will my original floors and trim have to go?',
        a: 'Usually not when the water was clean, because old plank flooring and trim that are dried steadily and measured as they go tend to come back, and we would rather save original wood in Northside than rip it out and bill you for new. Carpet pad, insulation that soaked through and anything sewage reached are another matter, and those generally get removed.',
      },
    ],
  },
};
