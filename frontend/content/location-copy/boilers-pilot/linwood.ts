import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const linwood: LocationServiceCopy = {
  localParagraph:
    'Eight in ten Linwood homes went up in 1939 or earlier (82.1%, by Census figures), and almost all of them heat with gas. Houses of that age were usually built with radiators, so a gas boiler in the basement is a common setup in Linwood’s single houses and two-families. Most of our calls here are cold radiators, pressure that won’t hold, and pumps or valves that have worn out. We find the cause and quote the repair before anything is replaced.',
  emergencyParagraph:
    'Linwood families with infants, elderly parents or someone sick at home feel a boiler failure first, and January’s normal low near 23F (NOAA) makes that serious. If the boiler stays off for long, water in the radiator lines can freeze. We send a technician the same day for most Linwood no-heat calls, weekends included.',
  commonIntro:
    'Linwood is small and old, with single houses, many two-families and a few small apartment buildings. The boiler problems we see:',
  localFaqs: [
    {
      q: 'I rent in a Linwood two-family and the heat is out. What should I do?',
      a: 'Start with the thermostat, then put the problem to your landlord in writing. Because Linwood is inside the city, Cincinnati’s rule holds: landlord-controlled heat must give 70F indoors after 24 hours of outdoor temperatures below 60F. Repairs are the owner’s to book; we fix boilers, not leases.',
    },
    {
      q: 'My Linwood house has an old gas boiler with a standing pilot. Is it still safe to run?',
      a: 'Age alone doesn’t make it unsafe. What matters is the burner, the venting and the safety controls. A yellow flame or soot near the boiler means shut it down and call us. If a carbon monoxide alarm goes off, get everyone outside first. A yearly service checks all of this.',
    },
  ],
  overrides: {
    ctaLine: 'Boiler repair for Linwood houses and two-families',
    band1Heading: 'Common Boiler Problems in Linwood Homes',
    commonSituations: [
      'A pre-1940 two-family where both units share one boiler and one floor runs noticeably colder',
      'A cast-iron radiator that weeps at its valve and stains the floor below',
      'Steam radiators that spit and knock as the boiler comes up to pressure',
      'A gas boiler that lights, runs briefly and then locks out',
    ],
    proseSections: [
      {
        title: 'Signs Your Boiler Needs Repair, and When It Doesn’t',
        body: 'Radiators that are hot near the floor and cold near the top are air-locked. Fit a radiator key to the small square valve, turn it and close it when a bead of water follows the air. Hot water boilers can lose a little pressure doing this, so refill if the needle sits below its usual spot. Then make sure the thermostat is on heat and that the boiler hasn’t been switched off. If the rooms warm up, you can skip the call. Ring us when the needle keeps dropping, water pools by the boiler, it kettles or knocks, the flame shows yellow or a code shuts it down.',
      },
      {
        title: 'Boiler Maintenance or Replacement in Linwood?',
        body: 'Find the sticker or plate on the boiler; its install year guides the decision far more than the age of a Linwood house. Circulators, zone valves, igniters and expansion tanks wear out and get swapped on boilers that are otherwise healthy. It’s different when water seeps from a cast-iron section, the vessel or the heat exchanger, or when you’ve had us out three winters running; then you see a replacement quote beside the repair quote. The yearly fall visit is where most of those worn parts get caught, and it runs 60 to 90 minutes. We test the safety controls, check the pressure and expansion tank, look at the burner and flue, trace any leaks and bleed the radiators.',
      },
    ],
    whyTitle: 'Why Linwood Homeowners and Landlords Call Us',
    whyParagraph:
      'More Linwood homes are rented than owned, and close to a third sit in two-families. You get a licensed, insured technician who has cleared a background check and drug test, plus a flat price agreed up front.',
    sharedFaqs: [
      {
        q: 'How much does a boiler repair cost in Linwood?',
        a: 'We can’t price it until we know what failed. A new thermocouple or clearing an air lock is a small bill, while a leaking section on an old cast-iron boiler is a large one. So we diagnose first, quote a flat rate and start only when you agree, and that rate carries no overtime fees.',
      },
      {
        q: 'Should I repair or replace my Linwood boiler?',
        a: 'Repair if the boiler body is tight and one part failed; that is most calls. If the vessel or heat exchanger leaks, or you have had a breakdown each of the last few winters, we write both quotes so you can compare, and financing is available for a new boiler.',
      },
      {
        q: 'Why are some radiators cold in my Linwood house?',
        a: 'Usually trapped air, which bleeding clears. If the cold ones are all on the top floor, low pressure is likely; top up a hot water system to its normal reading. A radiator that stays cold after that has a stuck valve or a weak circulator, and we can find which.',
      },
    ],
  },
};
