import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const downtown: LocationServiceCopy = {
  localParagraph:
    'Most homes in Downtown Cincinnati are apartments and condos heated by electricity, so heat pump repair here usually means a unit inside a large building. Census figures show 69.6% of homes Downtown heat with electricity, a count that also takes in electric furnaces and baseboard, and 71.6% of units are in buildings of 50 or more. Nearly nine in ten households rent, so the building owner or manager usually books the work. We find the fault, explain it to whoever approves it and price it before starting.',
  emergencyParagraph:
    'NOAA normals put Cincinnati’s January low around 23F, and a Downtown apartment with a failed heat pump loses heat even with neighbors on every side. Babies, older relatives and anyone sick are the people to check on first. For owners and managers we repair heat pumps, air handlers and backup heat, same day on most calls, weekends too.',
  commonIntro:
    'Downtown Cincinnati heat pump calls come from condos and apartments in large buildings, both converted older buildings and towers built since 2010. These four come up most:',
  localFaqs: [
    {
      q: 'I rent a Downtown Cincinnati apartment and the heat pump stopped. Can I call you?',
      a: 'Report it to your landlord or building management first, in writing, since they own the equipment and approve repairs. City of Cincinnati rules require rentals where tenants don’t control the heat to stay at 70F or more once it turns cold outside. Managers can call us directly. We fix heat pumps, not leases.',
    },
    {
      q: 'Do I need a permit to replace the heat pump in my Downtown condo?',
      a: 'Yes. Replacing HVAC equipment at a Cincinnati address takes a mechanical permit from the City of Cincinnati Department of Buildings & Inspections, and we pull it as part of the job. Your condo association may have its own rules about access and equipment, so check with them before we schedule.',
    },
  ],
  overrides: {
    ctaLine: 'Downtown Cincinnati heat pump repair for condo owners and managers',
    band1Heading: 'Common Heat Pump Problems in Downtown Cincinnati Apartments and Condos',
    commonSituations: [
      'A condo air handler in a utility closet that runs but only blows lukewarm air',
      'A unit stuck on emergency heat, with the electric bill climbing to match',
      'Backup heat strips that trip their breaker every time they come on',
      'A heat pump stuck in cooling mode after a fall cold snap',
    ],
    proseSections: [
      {
        title: 'Signs Your Heat Pump Needs Repair, and When It Doesn’t',
        body: 'A Downtown unit can look broken when it is not, so a few checks come first. If the thermostat reads cool or off, switch it to heat, and if the filter is dark and dusty, it goes in the trash. Your panel likely has a breaker for the closet air handler and a separate one for the outdoor unit, wherever the building placed it, so reset either one that tripped. During defrost you may see steam, thin frost and a quiet fan for a few minutes, and that is expected. If heat comes back on, there is no need to call, though renters should still let management know. An emergency heat light that never goes out, cold air or grinding are different, and those are ours to diagnose, price and test.',
      },
      {
        title: 'Repair or Replace Your Heat Pump in Downtown Cincinnati?',
        body: 'The age of the heat pump matters more than the age of the building. Towers built in the 2010s can already have tired units, while an older building that was converted may have brand-new ones, so we judge the equipment on its own condition. A bad fan motor, contactor or defrost control usually gets fixed. Once a refrigerant leak or a seized compressor shows up, the math changes, and we quote replacement next to the repair so the owner or association can choose. A Duke Energy bill that jumps in an ordinary winter month is often the first sign of that decline, because the backup heat strips are probably covering for a heat pump that can no longer keep up. When replacement wins, financing is available to spread the cost.',
      },
    ],
    whyTitle: 'Why Downtown Cincinnati Owners and Managers Call Us',
    whyParagraph:
      'Electric heat is the norm in Downtown Cincinnati, so heat pumps and air handlers are routine work for us. Technicians are licensed, insured and background-checked, and owners approve a flat-rate price before any repair.',
    sharedFaqs: [
      {
        q: 'How much does heat pump repair cost in Downtown Cincinnati?',
        a: 'It depends on what failed and where the equipment sits in the building. A contactor or capacitor is a short job; a leak in a closet air handler’s coil takes longer. After diagnosis the owner or manager gets one flat-rate price to approve. Weekend visits have no overtime fees.',
      },
      {
        q: 'Should our Downtown condo repair or replace its heat pump?',
        a: 'It depends on the unit, not the building, so find the install date on the equipment label rather than going by the building’s age. A younger heat pump with one failed part is worth fixing. A failed compressor or repeated refrigerant leaks on an older unit usually make replacement the better spend, and we quote both so you can compare.',
      },
      {
        q: 'Why does my Downtown Cincinnati heat pump blow cool air?',
        a: 'Heat pump air comes out milder than furnace air, so a lukewarm vent is often normal. Cold air that never warms up is a fault, especially if the outdoor unit is iced or not running. A system that cools when set to heat usually has a reversing valve problem.',
      },
    ],
  },
};
