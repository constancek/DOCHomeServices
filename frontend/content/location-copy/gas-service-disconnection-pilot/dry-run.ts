import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const dryRun: LocationServiceCopy = {
  localParagraph:
    'A shutoff in Dry Run is less often about aging pipe than about something recent, such as remodel gas work an inspector rejected, an appliance the utility tagged or a meter struck in the driveway, because Census figures put the typical home’s construction at 1986. Whatever the trigger, the gas company applies one standard here as anywhere, which is a licensed plumber fixing the house side and the lines keeping their pressure on a test before anyone reconnects. Practically every house is detached and owner-occupied, and about three in four heat with gas, so a winter shutoff costs a family its heat as well as hot water, and we diagnose quickly and price it in writing.',
  emergencyParagraph:
    'When the house smells of gas, everybody steps out the front door first without flipping a switch or tapping a phone, and someone calls 911 or the gas company from the driveway outside. Gas in the lines can carry an odor after the meter is closed. Most furnaces here run on gas and the area sees around 100 nights a year at or below freezing, so a winter shutoff can freeze pipes, and we reach most of these calls the same day.',
  commonIntro:
    'Owner-occupied houses across Dry Run, most of them built from the 1970s onward, usually lose gas service for one of these four reasons.',
  localFaqs: [
    {
      q: 'Why did the utility lock my meter in Dry Run after gas work failed inspection?',
      a: 'Gas won’t be sent into pipe that hasn’t passed, so the lock stays until the work is corrected, tested and approved. We read the inspector’s notes, bring the pipe up to code, file the permit if it was skipped, run the pressure test and request the reconnect once everything clears.',
    },
    {
      q: 'Can a plumber reach Dry Run on the day the gas gets shut off?',
      a: 'Usually yes, and weekends count too, because a gas-heated house with no hot water can’t sit long in cold weather. If an inspection or a replacement appliance carries the job past that first visit, you hear about it as soon as we have pinned down the fault.',
    },
  ],
  overrides: {
    ctaLine: 'Gas returned to owner-occupied houses in Dry Run after a shutoff, with every burner lit',
    band1Heading: 'Why Gas Service Gets Shut Off in Dry Run',
    commonSituations: [
      'Remodel gas work that an inspector refused to pass',
      'A furnace from the eighties tagged over a cracked heat exchanger',
      'A meter bent by a car swinging into the driveway or by nearby excavation',
      'A house bought after standing empty, awaiting its pressure test',
    ],
    proseSections: [
      {
        title: 'Getting Your Gas Turned Back On in Dry Run',
        body: 'Gas returns to a house in Dry Run in four stages. First we locate the fault, beginning at the meter and following the owner’s pipe past every joint, connector and appliance, and the source may be one failed connector behind the cooktop or a corroded stretch due for replacing, which you learn about before giving the go-ahead. Second comes the repair, and where a worn furnace or water heater is to blame, you see a price to fix it and a price to replace it. Third is the pressure test the utility waits on, read off our instrument, and fourth covers any permit we pull, the inspection, the reconnect we arrange and relighting every appliance.',
      },
      {
        title: 'Red-Tagged Gas Appliances and Meter Locks in Dry Run',
        body: 'Out in Dry Run, a red tag might hang from an eighties furnace whose heat exchanger split, a water heater whose flue drifted apart or a connector the crew wouldn’t sign off on, while a padlocked meter can follow escaping gas, remodel piping that flunked its inspection or a line someone ran with no permit at all. Tag or padlock, it stays put until the defect is corrected, the system passes its test and any required inspection carries a signature. Tuck away the card the utility left, because the reason scribbled on it spares you paying for diagnosis twice. Snipping the padlock is a criminal offense in Ohio, and lighting a tagged appliance just restarts the hazard the crew found.',
      },
      {
        title: 'Vacant Homes and Gas Restoration in Dry Run',
        body: 'Even in a newer suburb like this one, a house in Dry Run that sat empty before a sale or after an estate may fail its first pressure test, because pipe that has carried no gas for a long stretch tends to give up leaks once it is pressurized again. The utility won’t restart service at a long-idle property without confirmation that the system holds, so for sound pipe the test is routine, and for leaky pipe we repair and retest until it passes.',
      },
    ],
    whyTitle: 'Why Homeowners in Dry Run Call Us After a Gas Shutoff',
    whyParagraph:
      'Licensed gas plumbers give you a straight account of the shutoff and what the repair involves, and the price is fixed in writing before we start. Since most homes here heat with gas, we work quickly, manage the test and permit filings, and relight each appliance.',
    sharedFaqs: [
      {
        q: 'What is required to get the gas back on at my house in Dry Run?',
        a: 'Your gas company asks for two things, a licensed plumber’s repair of whatever failed on the homeowner’s side of the meter and lines that stay tight under a pressure test, and nobody in its offices can wave either one away. We handle the diagnosis, the repair, the test and any inspection, then arrange the reconnect and relight your appliances.',
      },
      {
        q: 'May I remove the meter lock in Dry Run and turn the gas on myself?',
        a: 'You may not, since taking off a utility’s meter lock is a criminal offense in Ohio, and if the lock went on over a leak, restoring gas would fill pipe known to leak inside the house you live in. The lock remains until repair and testing are finished and the utility removes it.',
      },
      {
        q: 'Who lights the furnace and water heater again once gas returns in Dry Run?',
        a: 'We do, because the utility typically opens the meter and leaves the appliances alone. Lighting pilots, checking every burner and making sure the furnace and water heater run safely are part of our job rather than a second paid trip, and before leaving we show you where your shutoff valve sits.',
      },
    ],
  },
};
