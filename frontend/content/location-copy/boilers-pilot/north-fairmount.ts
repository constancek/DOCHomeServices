import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const northFairmount: LocationServiceCopy = {
  localParagraph:
    'North Fairmount is mostly detached houses, 88.8% of homes by Census figures, and 63.9% of them were built in 1939 or earlier. Houses of that age on the hill above the Mill Creek valley were built to heat with radiators, and gas is the usual fuel. Boiler calls here tend to be one house at a time: a pump that has quit, a boiler that won’t hold pressure, or bedrooms upstairs that stay cool. You get the price before any part is changed.',
  emergencyParagraph:
    'January lows near 23F (NOAA normals at the CVG station) mean a North Fairmount house loses its warmth within a day once the boiler quits overnight. Infants, elderly parents and anyone unwell are the ones at risk, and a long freeze can endanger the radiator pipes. Most no-heat calls are reached the same day, Saturday and Sunday too.',
  commonIntro:
    'North Fairmount boiler work is mostly in pre-war single houses, with owners and renters in about equal numbers. Common calls:',
  localFaqs: [
    {
      q: 'I rent a house in North Fairmount and the boiler is out. What can I expect?',
      a: 'If your landlord supplies the heat, Cincinnati requires 70F or more inside once it stays below 60F outside for 24 hours, so report the outage in writing. Many North Fairmount rentals are whole houses, which often puts the boiler within your reach, so check its switch and bleed the radiators first. We fix boilers, not leases.',
    },
    {
      q: 'Does my North Fairmount boiler need a state inspection?',
      a: 'Almost certainly not. Ohio’s ORC 4104.04 exempts boilers in private homes and in buildings below six units, as long as steam stays at 15 psi or under and hot water at 160 psi or under. That covers nearly every North Fairmount house, so yearly service is your call.',
    },
  ],
  overrides: {
    ctaLine: 'Boiler repair for North Fairmount houses',
    band1Heading: 'Common Boiler Problems in North Fairmount Homes',
    commonSituations: [
      'Upstairs bedrooms in a pre-war house that stay cool while the front rooms heat',
      'A boiler that shuts down on a lockout code on the first cold night of the year',
      'An expansion tank that has lost its air charge, so pressure spikes and the relief valve drips',
      'A gas boiler with a flame that has turned yellow and soot near the burner',
    ],
    proseSections: [
      {
        title: 'Signs Your Boiler Needs Repair, and When It Doesn’t',
        body: 'Some no-heat calls end with a radiator key. If the top of a radiator is cold, open its bleed valve until water dribbles out, then check the gauge on a hot water boiler and refill it if bleeding pulled it low. Make sure the thermostat is set to heat and the boiler switch is on. If heat returns, you don’t need a technician. When the pressure won’t hold, a valve leaks, the boiler kettles, or the flame is yellow, book us. If you smell gas, leave, don’t touch switches or relight anything, and call the gas company from outside.',
      },
      {
        title: 'Boiler Maintenance or Replacement in North Fairmount?',
        body: 'Nearly every North Fairmount house is pre-war, so the date that helps is the one on the boiler’s label, along with how it looks inside. We repair a pump, zone valve, igniter or expansion tank when one fails. If water is coming out of a section or the vessel, or we’ve been out to this boiler every winter, we quote a new one beside the fix and the choice is yours, with financing available. Many of those failures show warning signs earlier, which is what a 60 to 90 minute tune-up before the cold months is for: it checks pressure and the tank, looks for leaks, tests the safety controls, goes over the burner and flue, and bleeds each radiator.',
      },
    ],
    whyTitle: 'Why North Fairmount Homeowners and Renters Call Us',
    whyParagraph:
      'Owners and renters split North Fairmount almost evenly, and nearly all live in detached houses. Every visit is a licensed, insured tech who passed a background check and drug test, and you approve the price first.',
    sharedFaqs: [
      {
        q: 'How much does boiler repair cost in North Fairmount?',
        a: 'There is no set figure because faults vary. Recharging an expansion tank is short work; a new circulator or a section repair takes more. After we find the cause you get a flat-rate quote, and we start only with your approval. No overtime fees apply.',
      },
      {
        q: 'Is repairing my North Fairmount boiler worth it?',
        a: 'Yes, when the vessel is sound and one part has worn out. No, when the vessel or heat exchanger leaks or it needs fixing every winter, and in that case we price replacement beside the repair so you can compare, with financing available.',
      },
      {
        q: 'Why are my North Fairmount radiators cold upstairs?',
        a: 'Air gathers in the highest radiators, so the upstairs goes first. Bleed them and check the boiler pressure. If they stay cold, the pressure may be too low to lift water that high, or the pump may be weak. Both are things we test.',
      },
    ],
  },
};
