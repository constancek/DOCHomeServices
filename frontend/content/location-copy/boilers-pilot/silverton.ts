import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const silverton: LocationServiceCopy = {
  localParagraph:
    'In Silverton, a boiler call is the exception rather than the rule. Census figures date the median home to 1959, and only about one in ten, 10.6%, was built in 1939 or earlier. Most houses here heat with forced air, so a home with ducts belongs on our furnace repair page. The radiators we do see are in the oldest houses and in apartment buildings that run on one boiler. We find what has failed and give you the price before the repair.',
  emergencyParagraph:
    'The CVG station logs about 100 freezing nights a year (NOAA normals), and on any of them a home in Silverton without its boiler turns cold fast for a baby, an older relative or someone who’s sick. Days without heat can damage radiator piping as well, so most no-heat calls are seen that same day, Saturday and Sunday too.',
  commonIntro:
    'With more than half of Silverton households renting, many boiler calls come from landlords with a building on one boiler. The common ones:',
  localFaqs: [
    {
      q: 'The heat in my Silverton apartment building is out. Can I call you myself?',
      a: 'Call your landlord or manager first, in writing if you can. Under Ohio law (ORC 5321.04) the owner must keep supplied heating equipment in good and safe working order. We fix boilers, not leases, so the building owner books the visit and approves the price.',
    },
    {
      q: 'Does my Silverton building’s boiler need a state inspection?',
      a: 'Ohio’s boiler inspection law, ORC 4104.04, leaves out private homes and buildings with five units or fewer when steam pressure stays at 15 psi or under and hot water at 160 psi or under. Silverton’s bigger apartment buildings fall outside that exemption, so their owners schedule the state inspection.',
    },
  ],
  overrides: {
    ctaLine: 'Boiler repair for Silverton homes and apartment buildings',
    band1Heading: 'Common Boiler Problems in Silverton Homes and Apartments',
    commonSituations: [
      'A central boiler in a three- or four-unit building that leaves the top apartment cold',
      'A circulator pump that hums but no longer moves water to the radiators',
      'A relief valve dripping onto the floor beside an older boiler',
      'Tenants reporting banging pipes each morning as the heat comes on',
    ],
    proseSections: [
      {
        title: 'Signs Your Boiler Needs Repair, and When It Doesn’t',
        body: 'Owners in Silverton can rule out the simple causes in a few minutes. Put the thermostat in heat mode a few degrees above the room, and check that the on/off switch by the boiler hasn’t been knocked down. A radiator that’s cold across its top is air-bound, so crack the bleed screw until water comes, and on hot water heat refill if the dial falls short of normal. If the radiators warm up after that, save your money. We should come when the pressure drops again, a valve or the boiler drips, an error code locks it out, or one zone won’t heat. If you smell gas, leave, don’t touch switches, and call the gas company from outdoors.',
      },
      {
        title: 'Boiler Maintenance or Replacement in Silverton?',
        body: 'The date on the boiler’s plate is what counts, since many old Silverton buildings got a newer boiler. Wear parts get repaired: a worn circulator, a stuck zone valve, a dead igniter or a waterlogged expansion tank. A cast-iron section or heat exchanger that leaks, or a boiler we’ve visited every winter, gets two prices from us, repair and replacement, and financing is available. For a building where several units share one boiler, a fall service of about 60 to 90 minutes is worth booking, and it covers pressure, the expansion tank, safety controls, burner, venting, leaks, and bleeding the radiators.',
      },
    ],
    whyTitle: 'Why Silverton Landlords and Residents Call Us',
    whyParagraph:
      'Silverton has more renters than owners, and a boiler outage there usually means several households at once. Our licensed, insured techs pass background checks and drug tests, and the owner signs off on a flat price first.',
    sharedFaqs: [
      {
        q: 'How is boiler repair priced in Silverton?',
        a: 'What broke sets the price. Bleeding out air or freeing a sticky valve costs little; replacing a cracked section on an old cast-iron boiler costs a lot more. We find the problem, give you one flat price, and start only once you agree. Nights and weekends carry no overtime charge.',
      },
      {
        q: 'Should a Silverton landlord repair or replace an old boiler?',
        a: 'Repair while the vessel holds water and the failure is a single part such as a pump or control. Once the heat exchanger leaks, or the same boiler needs a call every heating season, we price both options so you can weigh them, with financing if it helps.',
      },
      {
        q: 'Why is one radiator cold in my Silverton apartment?',
        a: 'Air trapped at the top is the most likely cause, and bleeding the radiator usually clears it. If you can’t do that, ask the building manager. When a whole apartment or floor stays cold, the cause is more often low pressure, a zone valve or the circulator pump.',
      },
    ],
  },
};
