import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const hamilton: LocationServiceCopy = {
  localParagraph:
    'Hamilton has piped its own gas for well over a century and runs the largest city-owned gas system in Ohio, yet a padlocked meter here obeys the familiar rule, staying shut until a licensed plumber mends the household pipe and it holds steady on a gauge. Over a quarter of houses in the city were framed in 1939 or earlier, Census figures show, so their lines carry old threaded joints and dead-end stubs that a pressure test tends to find. Only about six in ten homes burn gas for heat, with electric heat common too, so one shutoff silences a furnace while the next just chills the taps. A flat written price follows our diagnosis.',
  emergencyParagraph:
    'Smell gas in a house in Hamilton and you leave on foot immediately, letting switches, garage doors and phones be until you stand outside, then call 911 or the city’s gas department from the curb. An odor that sticks around after the meter closed means fuel still fills part of the pipe. Roughly 100 nights a year dip to freezing or colder, so a gasless furnace endangers plumbing, and most shutoff calls see a plumber that same day, weekends included.',
  commonIntro:
    'From the oldest blocks along the Great Miami to the newer edges of town, gas in Hamilton tends to get shut off over problems such as these:',
  localFaqs: [
    {
      q: 'Does the gas department run by the City of Hamilton handle shutoffs its own way?',
      a: 'Its rule matches any other supplier’s, because the city owns the line up to the meter plus the meter itself, while every pipe past it belongs to the owner. The city will not pour fuel into pipe it cannot vouch for, so a licensed plumber mends the fault, the gauge test passes and then the city reopens.',
    },
    {
      q: 'Which office in Hamilton permits a gas pipe repair?',
      a: 'The City of Hamilton writes its own gas permits, and pulling one is part of our job. Emergency repairs can usually begin before that paperwork goes in, though it still has to be filed and signed off, because the city’s gas crews look for that approval before reopening any meter.',
    },
  ],
  overrides: {
    ctaLine: 'Gas reopened and burners relit for houses across Hamilton',
    band1Heading: 'Why Gas Service Gets Shut Off in Hamilton',
    commonSituations: [
      'A threaded joint behind the meter of a pre-1940 house seeping fuel',
      'A furnace tagged for a split heat exchanger in a home heated by gas',
      'A rental between tenants in Hamilton waiting on its gauge test',
      'Pipe added without a permit that kept the meter padlocked',
    ],
    proseSections: [
      {
        title: 'Getting Your Gas Turned Back On in Hamilton',
        body: 'When the city has closed your meter in Hamilton, the search begins right beside it and moves indoors room by room, checking threads, cocks and flex lines until the leak or failed part reveals itself, and you hear the finding before we reach for a wrench. Sometimes one perished cooktop connector is the whole story, and sometimes a corroded hidden run calls for replacing that stretch of pipe. If the water heater or furnace is what quit, two numbers land on the table, one to mend it and one to replace it. Then the household pipe is sealed off and pumped to pressure under a gauge, and once the permit is signed we hand results to the city, request the reconnect and relight each appliance.',
      },
      {
        title: 'Red-Tagged Gas Appliances and Meter Locks in Hamilton',
        body: 'Technicians in Hamilton tag an appliance they won’t let run, usually over a heat exchanger cracked along a seam, a flue shoving exhaust back indoors or a flex line worn paper thin. Meter padlocks come with heavier reasons, most often fuel leaking, piping that flunked inspection or work done without a permit. Whichever you have stays until that defect is put right, the gauge holds and permitted work has the city’s signature. Keep the tag or door hanger handy, since its stated reason trims our search time, and don’t take bolt cutters to the padlock or a match to a pilot, as interfering with a utility lock is a criminal offense in Ohio.',
      },
      {
        title: 'Vacant Homes and Gas Restoration in Hamilton',
        body: 'Plenty of houses in Hamilton are older than anyone living in them, and when one passes to an heir or a buyer after a long empty spell, its gas pipe is where hidden faults wait. Lines left without fuel that long often leak once pressure returns, and the city wants proof of a tight system before reopening. Tight pipe makes that a formality, and leaky pipe becomes a rescue we finish before move-in.',
      },
    ],
    whyTitle: 'Why Homeowners and Landlords in Hamilton Call Us After a Gas Shutoff',
    whyParagraph:
      'Owners and landlords in Hamilton get a plain explanation from our licensed gas plumbers of what shut the meter and what fixing it involves, a flat price written up front, and help with the gauge test, city permit and forms. Gas often means heat here, so we move quickly.',
    sharedFaqs: [
      {
        q: 'What steps bring gas service back to a house in Hamilton?',
        a: 'A licensed plumber mends whatever made the city close the meter, the household pipe holds pressure on a gauge, and an inspector approves work that required a permit. With that chain complete the city reopens, and we schedule that visit and then relight the furnace and water heater for you.',
      },
      {
        q: 'Can I cut the meter lock and get my own gas going in Hamilton?',
        a: 'No. Cutting a padlock the city placed is a criminal offense in Ohio, and if the gas came off because of a leak, reopening sends fuel into pipe already known to leak while you stand inside. The safe path is repair, then a gauge that holds, then the city’s reconnect.',
      },
      {
        q: 'How long before my gas comes back in Hamilton?',
        a: 'A simple leak repair and gauge test often finish the same day, so gas can return that afternoon. Two things stretch it, an inspection that follows the city building department’s calendar rather than ours, and an appliance that needs replacing rather than mending, and we say which applies once the diagnosis is done.',
      },
    ],
  },
};
