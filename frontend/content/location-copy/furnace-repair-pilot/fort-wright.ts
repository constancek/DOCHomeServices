import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const fortWright: LocationServiceCopy = {
  localParagraph:
    'Fort Wright furnace calls mostly involve gas units in houses built from the 1940s to the 1970s, more than half the city by Census figures. Gas heats 65.3% of homes and electricity nearly all the others, so the van carries parts for both. A 1962 ranch has usually replaced its first furnace at least once, so the unit may be far younger than the house. About three in ten households rent, many in duplexes or small apartment buildings, where the landlord usually books the visit. Whoever calls, testing comes first, then a price you agree to.',
  emergencyParagraph:
    'A dead furnace is most serious with a newborn, an older relative or someone sick in the house. CVG averages about 100 nights a year that drop to 32F or lower, by NOAA normals, and water lines on outside walls can freeze in an unheated house. Gas, electric and heat pump calls in Fort Wright are mostly answered the same day, weekends included.',
  commonIntro:
    'Fort Wright is mostly mid-century houses on gas heat, with duplexes and apartments in the mix. These furnace problems come up most:',
  localFaqs: [
    {
      q: 'Do I need a permit to replace a furnace in Fort Wright?',
      a: 'Yes, if you’re replacing it. State rules call for a permit on every furnace replacement, and for Fort Wright the issuing office is Planning and Development Services of Kenton County, named on the state’s inspector list for the city. Fixing your current furnace takes no permit. When a new one goes in, we handle the filing.',
    },
    {
      q: 'I rent out a Fort Wright duplex. Can you fix my tenant’s furnace?',
      a: 'Yes. Owners and managers can book us directly, and we set up access with the tenant. Each side of a duplex usually has its own furnace, so we test the one that failed and send you the price to approve before any work. Tenants should report heat problems to the owner first.',
    },
  ],
  overrides: {
    ctaLine: 'Fort Wright furnace repair for houses, duplexes and apartments',
    band1Heading: 'Common Furnace Problems in Fort Wright Homes',
    commonSituations: [
      'A gas furnace in a 1960s ranch that clicks and won’t ignite',
      'One side of a duplex without heat while the other is warm',
      'A lower-level family room that never gets as warm as upstairs',
      'A blower motor that hums but doesn’t turn',
    ],
    proseSections: [
      {
        title: 'Signs Your Furnace Needs Repair, and When It Doesn’t',
        body: 'Start with the thermostat, which should read heat and have batteries that still work, then check the furnace power switch and its breaker. A dusty, clogged filter belongs in the trash, and the furnace door has to snap fully shut, since a safety switch behind it keeps many models off. If warm air returns after those checks, no technician is needed. Call when it clicks but won’t light, the blower hums without spinning, or the breaker trips repeatedly. If you smell gas in the house, leave at once, flip nothing on or off, don’t try to light the furnace, and call the gas company from the yard. A carbon monoxide alarm sends everyone outside first.',
      },
      {
        title: 'Repair or Replace Your Furnace in Fort Wright?',
        body: 'Base it on the furnace, which in Fort Wright is often decades younger than the split-level around it. A recent furnace with a failed igniter, flame sensor or blower capacitor is worth repairing. With an older unit that needs a costly control board or inducer, we write up both the repair and a replacement so you can choose. A heat exchanger with a crack is a safety call, not a budget one: carbon monoxide can get into the house, so the furnace is shut off. A replacement needs the county permit, which we file.',
      },
    ],
    whyTitle: 'Why Fort Wright Homeowners and Landlords Call Us',
    whyParagraph:
      'Fort Wright owners and landlords hear what broke in plain language and agree a flat price before anything is touched. Each technician is licensed, insured and has passed a background check and drug test, and when the answer is a new furnace rather than a repair, financing is there for the replacement.',
    sharedFaqs: [
      {
        q: 'How much does furnace repair cost in Fort Wright?',
        a: 'We test before quoting, since the broken part decides the price. Replacing a hot surface igniter is short work; a blower motor or control board is a bigger job. One flat-rate figure gets your approval first, a Saturday night call carries no overtime, and if the fix doesn’t hold, we return and set it right at no charge.',
      },
      {
        q: 'Should I fix or replace my Fort Wright furnace?',
        a: 'Repair makes sense when a single part has failed and the heat exchanger is solid. Judge it by the age you read off the furnace itself rather than the age of the house, because most houses in Fort Wright are older than what heats them. A cracked heat exchanger or a growing pile of repair bills tips it toward replacement, and we price both.',
      },
      {
        q: 'Why is my Fort Wright furnace blowing cold air?',
        a: 'With the fan set to on, the blower moves unheated air between cycles; auto fixes that. A furnace with a blocked filter can run hot and shut its burner off. If the burner never lights, the igniter or flame sensor is the usual culprit. Electric furnaces push cool air when a heating element fails.',
      },
    ],
  },
};
