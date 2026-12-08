import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const northside: LocationServiceCopy = {
  localParagraph:
    'A furnace in Northside wearing a red tag, or a meter with a lock clamped over its valve, stays that way until someone holding a plumbing license mends whatever is wrong past the meter and the pipes keep their pressure on a gauge, and no supervisor at the utility can waive it. Census figures put more than half the housing in Northside at 1939 or older, so the piping between meter and furnace has had decades to loosen at its threads. Roughly seven in ten households here warm their rooms with gas, so a January shutoff means a cold house, and our first visit ends with the cause named and a written number for the fix.',
  emergencyParagraph:
    'Anybody in Northside who catches a whiff of gas indoors should walk straight out with the kids and the dog, leaving every switch alone, and ring 911 or Duke Energy Ohio from the sidewalk. With the meter already closed, that odor means some gas is still hanging in the pipes. Our crews answer most shutoff calls on the day they come in, Saturdays and Sundays too, because the region averages about 100 nights a year at or below freezing.',
  commonIntro:
    'Old threaded pipe and a neighborhood that mostly cooks and heats with gas account for nearly every shutoff we visit in Northside, and the trouble tends to look like one of these:',
  localFaqs: [
    {
      q: 'Why would a gas technician red-tag the furnace in a century-old house in Northside?',
      a: 'Usually because something at the furnace itself crossed a safety line, such as a split heat exchanger, a flue pipe spilling exhaust back into the room or a supply connector that has gone stiff and cracked. Gas to that unit stays closed until the defect is cured, and on a house that old we also look over the pipe feeding it before anyone relights.',
    },
    {
      q: 'Which office signs off on gas pipe work for a home in Northside?',
      a: 'Because Northside lies within Cincinnati city limits, gas piping jobs go through the Department of Buildings & Inspections, and pulling that permit is simply part of what we do. Urgent repairs may begin ahead of the filing, yet the inspector still has to approve them afterward, since the reconnect hinges on that approval.',
    },
  ],
  overrides: {
    ctaLine: 'Tagged furnaces and locked meters in Northside brought back to life and relit',
    band1Heading: 'Why Gas Service Gets Shut Off in Northside',
    commonSituations: [
      'A red tag hung on a tired furnace in a prewar house',
      'Seepage at threaded fittings a few feet past the meter',
      'An estate house that sat idle and now faces a pipe test',
      'New mains under the street, with this one house still dark',
    ],
    proseSections: [
      {
        title: 'Getting Your Gas Turned Back On in Northside',
        body: 'Picture the meter on your house in Northside closed and tagged. We open the job right beside it and follow the pipe fitting by fitting, connector by connector, out to every burner the house owns, and you are told what we found before a wrench turns. Some days the culprit is one kinked flex line behind the stove, other days it is a rotted length beneath the kitchen floor that needs new pipe. When a worn-out furnace or tank heater turns out to be the weak link, both choices get priced so you can decide. Next the system is capped off, filled to test pressure and watched on a gauge, which is the evidence the utility asks to see, and with the inspector satisfied we call in the reconnect and light every pilot ourselves.',
      },
      {
        title: 'Red-Tagged Gas Appliances and Meter Locks in Northside',
        body: 'Utility crews hang a tag in Northside when an appliance would hurt someone if it kept running, typically over a split heat exchanger, a flue venting backward or a brittle supply line, and they clamp a lock on the meter for a leak or for gas work an inspector rejected or never saw. That tag or lock is not coming off until the defect is repaired, proven tight on a gauge and, for permitted work, approved by the city. Tape the paper they left to the fridge, since the reason scribbled on it usually tells us where to start. Snipping a utility lock counts as a criminal act under Ohio law, and lighting a tagged furnace simply hands the gas back to the defect that caused all this.',
      },
      {
        title: 'Vacant Homes and Gas Restoration in Northside',
        body: 'Plenty of homes in Northside change hands after a long empty spell, and pipe that sat with no gas moving through it for years tends to fail on the very first gauge reading. Before the utility will feed such a property again, it wants a passing result, which takes little time when the pipe is sound and turns into a leak search when it is not.',
      },
    ],
    whyTitle: 'Why Homeowners in Northside Call Us After a Gas Shutoff',
    whyParagraph:
      'People in Northside get a straight account from our licensed gas plumbers of why the meter went quiet and what reviving it involves, plus a firm written figure before the work. We run the gauge test, file the permit, move quickly since most homes here lose heat, and relight each pilot before leaving.',
    sharedFaqs: [
      {
        q: 'What has to happen before gas flows again to my house in Northside?',
        a: 'Somebody licensed has to correct the defect on the owner’s side of the meter, and then the whole run must keep its pressure on a gauge, a rule nobody at the utility will bend however many times you phone. We locate and cure the problem, run that gauge test, get the city sign-off and then book the reconnect.',
      },
      {
        q: 'Is it legal for me to cut the meter lock and reopen the gas?',
        a: 'It is not, because removing that lock is against Ohio law, and it can also hurt you badly. A meter shut over a leak is shut because gas was escaping somewhere in the house, so reopening it lets fuel pour back toward that same escape while your family sleeps upstairs.',
      },
      {
        q: 'How is the bill figured for bringing gas back to a home in Northside?',
        a: 'The bill follows the repair, which might mean one fresh connector, several yards of replacement pipe or a tagged furnace, so we diagnose before quoting and then commit to a flat figure on paper. Should the utility bill you for its reconnect trip, that line sits apart from ours on the estimate.',
      },
    ],
  },
};
