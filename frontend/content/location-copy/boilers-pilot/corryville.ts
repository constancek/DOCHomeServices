import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const corryville: LocationServiceCopy = {
  localParagraph:
    'Boiler calls in Corryville come from the older part of the housing, not the big apartment blocks. Census figures show 40.2% of homes here were built in 2000 or later, and most of the neighborhood heats with electricity, so the newer buildings rarely have a boiler at all. The ones we work on sit in the third of buildings from 1939 or earlier: brick houses and three- and four-unit buildings near Short Vine. If your place has ducts and vents, you want furnace repair instead. For boilers, we diagnose the problem and price the job before any work starts.',
  emergencyParagraph:
    'With January lows near 23F at the CVG weather station (NOAA normals), an older Corryville building with a failed boiler gets cold within hours. Babies, older relatives and anyone who is ill feel it first, and radiator pipes along outside walls can be at risk in a hard freeze. We reach most no-heat calls the same day, weekends included.',
  commonIntro:
    'Corryville boiler calls nearly always involve a rented unit in an older building on one shared boiler. The usual faults:',
  localFaqs: [
    {
      q: 'I rent near UC in Corryville and my radiators are cold. Who do I call?',
      a: 'Call your landlord or property manager first and follow up in writing; they book and pay for the repair. Corryville is inside Cincinnati, where heat the landlord controls must hold 70F indoors once outdoor temperatures stay below 60F for 24 hours. We fix boilers, not leases.',
    },
    {
      q: 'My Corryville apartment has vents, not radiators. Is this the right page?',
      a: 'Probably not. Most newer Corryville buildings heat with electric or a forced air system, which means ducts and vents. For those, our furnace or heat pump repair pages fit better. If you see cast-iron radiators or baseboard with a boiler in the basement, this page is for you.',
    },
  ],
  overrides: {
    ctaLine: 'Boiler repair for older Corryville buildings',
    band1Heading: 'Common Boiler Problems in Corryville Homes and Apartments',
    commonSituations: [
      'A shared boiler in a four-unit building near Short Vine that leaves the top-floor tenants cold',
      'Radiators in a brick rental that heat on one side of the building and not the other',
      'A hot water boiler that keeps losing pressure through a dripping relief valve',
      'A boiler that kettles and rumbles as scale builds up on the heat exchanger',
    ],
    proseSections: [
      {
        title: 'Signs Your Boiler Needs Repair, and When It Doesn’t',
        body: 'If you rent, bleed any radiator that is cold at the top and confirm your thermostat is set to heat before reporting a fault. Owners can go a step further and check the boiler switch and the pressure gauge, then top up a hot water system that reads low once the air is out. If the heat returns after that, there is no repair to pay for. When the pressure drops again, or you see a puddle at the boiler, hear rumbling or kettling, get an error-code lockout or notice a yellow flame, the boiler needs a technician. A carbon monoxide alarm is different: get everyone outside before anything else, then call 911.',
      },
      {
        title: 'Boiler Maintenance or Replacement in Corryville?',
        body: 'Look at the boiler’s label for its install date; the building’s age tells you less. Many old Corryville buildings have newer boilers, and a bad pump, igniter or expansion tank on one is a repair, nothing more. When the vessel or a section leaks, or the boiler has needed a call every heating season, we quote replacement beside the repair, and financing is available. For landlords, a 60 to 90 minute service in early fall covers pressure, the expansion tank, safety controls, burner, venting and bleeding, and it is the simplest way to head off tenant complaints in January.',
      },
    ],
    whyTitle: 'Why Corryville Landlords and Property Managers Call Us',
    whyParagraph:
      'Nearly every Corryville home is rented, so our customer is usually the owner or manager, and what they get is a licensed, insured technician with a clean background check and drug test, plus a flat price agreed before any work.',
    sharedFaqs: [
      {
        q: 'How is boiler repair priced in Corryville?',
        a: 'By the fault, not the hour. A reset or a new igniter is light work, while a leaking section on an old cast-iron boiler is a much bigger job. We find the cause, then give the owner a flat-rate quote to approve before we start.',
      },
      {
        q: 'Repair or replace the boiler in my Corryville rental?',
        a: 'If one part has failed and the boiler holds water, repair it. A circulator pump, zone valve or control board does not justify a new boiler. Leaks from the vessel, or a boiler that fails every winter, are when we price replacement side by side with the repair.',
      },
      {
        q: 'Why is one radiator cold in my Corryville apartment?',
        a: 'Trapped air is the common cause; bleeding the radiator at its top valve often fixes it. On a shared boiler, low system pressure starves the units farthest from the basement first. If bleeding does nothing, a stuck radiator valve or weak pump needs a look.',
      },
    ],
  },
};
