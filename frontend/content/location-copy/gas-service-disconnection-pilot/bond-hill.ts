import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const bondHill: LocationServiceCopy = {
  localParagraph:
    'Picture Duke Energy Ohio wrapping up a new main on your street in Bond Hill, relighting the neighbors one by one and then leaving your meter shut, which nearly always means your own house piping leaked when the gas came back, and it stays shut until a licensed plumber fixes that leak and the lines hold steady under test. Close to half the homes in this old railroad suburb were built in 1939 or earlier, and decades of remodels leave brittle joints and plugged branches behind. About seven in ten homes heat with gas, Census figures say, so a cold-season shutoff here takes the furnace down too, and we explain the leak and set a written price before any repair.',
  emergencyParagraph:
    'Anybody in Bond Hill who notices the rotten-egg smell of gas should walk out of the house at once, leaving switches alone and not dialing until they reach the porch or the street, then report it to 911 or the utility from outside, since an odor after a shutoff shows gas remains in the system. Most homes here rely on gas for both heat and hot water, so we get to the majority of shutoff calls before nightfall, weekends included.',
  commonIntro:
    'Bond Hill mixes pre-war single homes with doubles and a few apartment buildings, and the shutoffs that bring us there usually spring from one of these four situations.',
  localFaqs: [
    {
      q: 'Why did every neighbor in Bond Hill get gas back after the main work except us?',
      a: 'Once a new main goes in, each house is relit only if its own piping keeps the gas in, and older systems with a tired joint or a forgotten plugged branch often start seeping the moment fuel returns. The utility won’t reopen a meter feeding lines it can’t trust, so we locate that seep, fix it, run the required test and line up your reconnect.',
    },
    {
      q: 'Which office handles gas repair permits in Bond Hill?',
      a: 'Bond Hill lies inside Cincinnati, so the Department of Buildings & Inspections issues gas piping permits there and sends the inspector. Filing is part of our job, and while emergency work can generally begin ahead of the paperwork, the permit still gets filed and approved, because the utility looks for that approval before restoring service and skipping it gains nothing.',
    },
    {
      q: 'Who calls the plumber when a double in Bond Hill loses gas?',
      a: 'The owner, because both the notice and the piping are theirs, and Ohio’s landlord law, ORC 5321.04, expects owners to keep supplied heating and appliances safe and working. Tenants who smell gas get outside, phone from there and then alert the landlord. Our role is getting the gas back, and lease questions stay between owner and tenant.',
    },
  ],
  overrides: {
    ctaLine: 'Gas restored for pre-war homes and doubles in Bond Hill after a shutoff',
    band1Heading: 'Why Gas Service Gets Shut Off in Bond Hill',
    commonSituations: [
      'A pre-war home left dark after a main replacement exposed its own leak',
      'A seep found on one side of a double that shut gas to both units',
      'A furnace tagged over a cracked heat exchanger in a pre-war home',
      'A plugged-off branch behind plaster that let go once fuel returned',
    ],
    proseSections: [
      {
        title: 'Getting Your Gas Turned Back On in Bond Hill',
        body: 'Restoring a home in Bond Hill begins right at the meter, where our plumber tests and follows the lines inward through each elbow, shutoff and appliance hookup, and you hear exactly what’s leaking before anything is touched. The culprit might be one stiff connector behind the stove or a rusted section that calls for a gas line replacement, and where an aging water heater or furnace failed, you get a quote to fix it beside a quote to replace it. Afterward the system is closed off and brought to pressure on a gauge, and if the needle drifts we keep searching until it holds. Once the permit is approved and the inspector signs, we arrange reconnection and relight each appliance.',
      },
      {
        title: 'Red-Tagged Gas Appliances and Meter Locks in Bond Hill',
        body: 'Around Bond Hill, the old doubles and single homes off Reading Road earn red tags the way old houses do, with a furnace whose heat exchanger has opened a crack after decades of winters, a water heater whose draft hood spills fumes or a flex hose crimped flat behind the stove, and the utility clamps a lock on the meter itself when the escaping gas is in the pipe or somebody ran it without a permit. Gas stays shut off until that cause is cured, proven on the gauge and, where the city requires it, inspected. Tape the tag or door card somewhere handy, because the reason scribbled on it shortens our hunt. Leave pilots dark and the lock intact, since removing a utility lock is a criminal offense in Ohio and could feed gas right back into the leak.',
      },
      {
        title: 'Vacant Homes and Gas Restoration in Bond Hill',
        body: 'Buying or inheriting a home in Bond Hill that has sat unoccupied usually comes with a gas test attached. Pre-1940 piping that hasn’t carried fuel for a while is precisely the sort that leaks on first pressurization, and the utility refuses to restore a long-idle account until someone shows the system holds. Where the lines are tight, that showing is routine, and where they aren’t, we fix the leak ahead of move-in.',
      },
    ],
    whyTitle: 'Why Homeowners and Landlords in Bond Hill Call Us After a Gas Shutoff',
    whyParagraph:
      'Licensed gas plumbers lay out exactly why the gas stopped and what restoring it involves, put the price on paper before starting and take on the test, permit and utility forms. Here a shutoff usually means no heat, so we hurry and relight everything.',
    sharedFaqs: [
      {
        q: 'What gets gas service restored to a home in Bond Hill?',
        a: 'A licensed plumber has to locate and repair whatever failed past your meter, then the piping must pass a pressure test plus an inspection where a permit applies, since the utility restores nothing before that. We manage each piece, schedule the reconnect and relight the furnace, water heater and stove before leaving.',
      },
      {
        q: 'May I turn my own gas back on in Bond Hill?',
        a: 'No, and here’s the reasoning. A meter lock is the utility’s to remove, and breaking it counts as a criminal offense in Ohio, while reopening after a leak shutoff pumps fuel back into piping already known to leak, inside a house you’re occupying. Leave the meter and pilots for our plumber.',
      },
      {
        q: 'Does the utility relight our furnace and water heater in Bond Hill?',
        a: 'Typically not, since utility crews tend to open the meter and head to their next stop. Relighting pilots, checking burners and confirming the furnace and water heater operate safely falls to us, included in the job rather than charged as a return trip, and before going we point out your main shutoff valve.',
      },
    ],
  },
};
