import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const mountAuburn: LocationServiceCopy = {
  localParagraph:
    'Once a leak gets a meter padlocked in Mount Auburn, the padlock stays until a licensed plumber has sealed the leak in the owner’s piping and a gauge proves the whole system tight, and pleading with the utility won’t shift that. Over half the homes on this hill predate 1940 and about two in three are rented, Census figures show, and many of those nineteenth-century houses were cut into apartments generations ago, each new kitchen and furnace tapped off whatever line was nearest. Every tap is a joint that may have let go, so we follow them all, tell the owner which one failed and put the repair price in writing first.',
  emergencyParagraph:
    'Smell gas in a house or apartment in Mount Auburn and the right move is to get out on foot, flipping nothing and dialing nobody until you stand outside, then to reach 911 or Duke Energy from the curb, since that odor after a shutoff proves gas still lingers in the lines. Most homes up here run gas furnaces, so a shutoff means cold rooms through January lows near 23F (NOAA normals), and our plumbers reach most such calls on the same day, weekends included.',
  commonIntro:
    'Big old houses carved into several apartments hand the utility plenty of reasons to padlock a meter, and these four bring most of the calls we get on the hill.',
  localFaqs: [
    {
      q: 'What made the utility padlock the meter on my old house in Mount Auburn?',
      a: 'Most often their tech found gas escaping, at the meter or somewhere along lines that were tapped and extended as the house became apartments. That padlock comes off after the leak is sealed, the gauge holds and any permitted work is approved. Hand us the notice they left, because it shows where their tech started worrying.',
    },
    {
      q: 'Can some apartments in one building in Mount Auburn get gas back before the others?',
      a: 'Often they can, where every apartment has its own meter and the trouble sits on one branch. We close off that branch, mend it and gauge it, then ask the utility to reopen whichever meters are ready, which keeps most tenants from waiting on the single unit where gas was escaping.',
    },
  ],
  overrides: {
    ctaLine: 'Padlocked gas meters reopened for divided old houses in Mount Auburn',
    band1Heading: 'Why Gas Service Gets Shut Off in Mount Auburn',
    commonSituations: [
      'Gas escaping from a line tapped off for an added apartment kitchen',
      'A prewar furnace tagged because its heat exchanger has split',
      'Old gas work done without a permit that an inspector turned down',
      'A big old house bought after standing empty that must prove its lines',
    ],
    proseSections: [
      {
        title: 'Getting Your Gas Turned Back On in Mount Auburn',
        body: 'Bringing gas back to a divided house in Mount Auburn starts at the padlocked meter and fans out along every branch, through fittings, connectors and each apartment’s appliances, until we can point to the failure and explain it to the owner before any repair is approved. Sometimes a single split stove connector is to blame and sometimes a rusted branch has to be cut out and replaced, and if an exhausted furnace or water heater is the cause, both a repair figure and a replacement figure land on your desk. Next the system is closed off, charged and watched on a gauge, the City’s Department of Buildings & Inspections approves permitted work, and we book the reopening and light each pilot.',
      },
      {
        title: 'Red-Tagged Gas Appliances and Meter Locks in Mount Auburn',
        body: 'Utility techs working the older buildings of Mount Auburn tag furnaces whose heat exchangers have split, water heaters whose flues have shifted or rusted open and connectors gone stiff with age, and they padlock meters over leaks or over gas work that failed review or never had a permit. Nothing reopens until the problem is corrected, gauged tight and, where the law requires, inspected. Keep whatever tag or notice was left, since it usually names the trouble in the tech’s own words, and don’t touch the padlock or the pilots, because tampering with a utility lock counts as a crime in Ohio.',
      },
      {
        title: 'Vacant Homes and Gas Restoration in Mount Auburn',
        body: 'A nineteenth-century house in Mount Auburn that sat empty before someone bought or inherited it usually trips its first gauge test, because idle joints that old shrink and loosen. The utility wants that proof before reopening an address that has been dark for a good while. Sound lines turn the test into a quick formality, and tired ones become a repair we wrap up before your moving truck arrives.',
      },
    ],
    whyTitle: 'Why Owners and Landlords in Mount Auburn Call Us After a Gas Shutoff',
    whyParagraph:
      'Owners of divided houses here learn exactly what got the meter padlocked and what reopening it takes, with our figure written down ahead of time. Licensed gas plumbers take on the gauge test, the permit and the utility’s forms, then light pilots in every apartment.',
    sharedFaqs: [
      {
        q: 'What has to happen before a padlocked meter in Mount Auburn is reopened?',
        a: 'A licensed plumber seals or replaces whatever failed beyond the meter, the system holds on a gauge, and permitted work passes inspection. With those done, we pass the utility its paperwork, book the reopening and walk through each apartment lighting the furnace and water heater and making sure both run as they should.',
      },
      {
        q: 'Am I allowed to take the padlock off the meter myself in Mount Auburn?',
        a: 'No. In Ohio, removing a lock the utility fitted is a criminal act, and if escaping gas caused the shutoff, reopening the meter refills lines that are known to be leaking, in a building where you and your tenants live and sleep.',
      },
      {
        q: 'How soon can gas be back on in a house in Mount Auburn?',
        a: 'A simple sealed leak and a holding gauge often wrap up on the same day we arrive. The city inspection, which follows the inspector’s calendar, and any furnace or water heater that needs swapping rather than mending are what drag it out, and we tell you which applies as soon as the fault is found.',
      },
    ],
  },
};
