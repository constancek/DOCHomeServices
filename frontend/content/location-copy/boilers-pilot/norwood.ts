import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const norwood: LocationServiceCopy = {
  localParagraph:
    'Boiler service matters in Norwood because so much of the city is old: two in three homes, 66.5%, were built in 1939 or earlier, against about a quarter across Hamilton County. Many of those brick houses and two-families were built to heat with radiators. The repairs we see most are lost pressure, air in upstairs radiators, worn circulator pumps and controls patched over decades. We find which one it is and give you a price before any part is changed.',
  emergencyParagraph:
    'When a boiler in Norwood stops on a night near January’s normal low of about 23F (NOAA, CVG station), a cold house is a real risk for babies, older parents and anyone recovering from illness, so we treat it as urgent. Most no-heat calls get a technician the same day, Saturday and Sunday included.',
  commonIntro:
    'Most Norwood boiler calls come from century-old single homes and the city’s two- to four-unit buildings. The usual problems:',
  localFaqs: [
    {
      q: 'I rent in Norwood and the radiators are cold. What is my landlord required to do?',
      a: 'Norwood is its own city, so Cincinnati’s 70F rental rule does not apply here. Ohio law (ORC 5321.04) still requires landlords to keep supplied heating equipment working and to supply reasonable heat. Report it in writing. We fix boilers, not leases, and bill whoever books the repair.',
    },
    {
      q: 'Does a Norwood house boiler need a state inspection?',
      a: 'No, for a private home or a building with five units or fewer. Ohio law (ORC 4104.04) exempts residential steam boilers up to 15 psi and hot water boilers up to 160 psi in those buildings. That covers Norwood’s single homes and two-families, so the yearly check is up to you.',
    },
  ],
  overrides: {
    ctaLine: 'Boiler repair for Norwood homes and two-families',
    band1Heading: 'Common Boiler Problems in Norwood Homes',
    commonSituations: [
      'A 1920s boiler with controls replaced piece by piece that now locks out at random',
      'Second-floor radiators in a two-family that go cool while the first floor stays warm',
      'A pressure gauge that drops again a day or two after refilling',
      'A zone valve stuck closed so one floor of the house gets no heat at all',
    ],
    proseSections: [
      {
        title: 'Signs Your Boiler Needs Repair, and When It Doesn’t',
        body: 'A radiator cold along the top is usually trapped air, so open its bleed screw with a key and shut it when water appears. On hot water heat, check the gauge after that and add water if the needle has dropped, since bleeding lowers the system pressure. Then see that the thermostat calls for heat and the boiler switch is on. If the rooms warm up, there is nothing for us to fix. Phone us if the needle slides down again, you find water at a valve or under the boiler, the flame turns yellow, or an error code stops the boiler. If you smell gas, get out and call the gas company from the street.',
      },
      {
        title: 'Boiler Maintenance or Replacement in Norwood?',
        body: 'The house’s build date won’t settle this; the boiler’s label shows when it went in. A 1930s home in Norwood may have a far younger boiler, and replacing its zone valve, igniter or expansion tank is ordinary repair work. A new boiler is worth pricing once the vessel or heat exchanger leaks, or a repair bill shows up every heating season, and we lay both quotes out side by side. Whichever way that goes, an early fall tune-up covers the pressure, expansion tank, relief valve, burner and venting, and bleeds every radiator. Where a two-family shares one boiler, that single visit keeps both floors warm.',
      },
    ],
    whyTitle: 'Why Norwood Homeowners and Landlords Call Us',
    whyParagraph:
      'Norwood is an older city inside a bigger one, with more renters than owners, so we often work for landlords as well as the people living in the house. Whoever books, the technician who comes is licensed, insured, background-checked and drug-tested, and no work starts until you agree to the price.',
    sharedFaqs: [
      {
        q: 'How much does boiler repair cost in Norwood?',
        a: 'The fault sets the price. Clearing air from radiators or replacing an igniter is small work; fixing a leaking section on an older cast-iron boiler is not. After we find the cause you get a flat-rate quote, and the work waits for your approval.',
      },
      {
        q: 'Repair or replace: which makes sense for my Norwood boiler?',
        a: 'Repair it when the vessel holds water and a single part has quit. A worn pump, valve or control doesn’t justify a new boiler. A leaking vessel, or the same boiler needing us winter after winter, is when you get a replacement quote next to the repair quote, with financing available.',
      },
      {
        q: 'Why do my Norwood radiators heat unevenly?',
        a: 'Most of the time it’s air or pressure, and that shows first in the radiators at the far end of the system, usually upstairs, which cool off before the rest. Let the air out, add water if a hot water boiler reads low, and wait an hour. When those same radiators are still cold, look for a stuck valve or a circulator pump that has weakened.',
      },
    ],
  },
};
