import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const deerPark: LocationServiceCopy = {
  localParagraph:
    'Gas is the main fuel in Deer Park, so nearly every heat pump we service here is paired with a furnace. Census figures put gas heat at 77.4% of homes and electricity at 19.4%, and the electric share also takes in baseboard and electric furnaces. The typical house went up in the 1940s or 1950s, which means the ducts and furnace were there long before the heat pump. We check the outdoor unit, the indoor coil and the switchover to gas, then quote before starting.',
  emergencyParagraph:
    'NOAA’s normals for the Cincinnati airport put the January low near 23F. If a house in Deer Park loses both the heat pump and the gas backup on a night like that, it chills quickly, and infants, aging parents and sick family members feel it most. We repair the heat pump, the air handler and the backup, usually the same day.',
  commonIntro:
    'Most of our Deer Park work is in 1940s and 1950s houses where the heat pump and a gas furnace split the heating. The four we see most:',
  localFaqs: [
    {
      q: 'Who issues the permit for a heat pump replacement in Deer Park?',
      a: 'Deer Park handles its own building and HVAC permits through the City of Deer Park office, with a contracted building official doing the inspections. When we replace a heat pump, we apply before the work starts and meet the inspector. A repair to the unit you already own is priced and done on the visit.',
    },
    {
      q: 'I rent a house in Deer Park and the heat pump quit. What should I do?',
      a: 'Write to your landlord. Ohio’s ORC 5321.04 requires a landlord who supplies the heat pump to keep it in good and safe working order. In the note, mention what you checked: thermostat mode, filter and both breakers. The owner can call us directly. We fix heat pumps, not leases.',
    },
  ],
  overrides: {
    ctaLine: 'Deer Park heat pump and dual fuel repair, priced up front',
    band1Heading: 'Common Heat Pump Problems in Deer Park Homes',
    commonSituations: [
      'A thermostat that leaves the heat pump running on a bitter night instead of calling the gas furnace',
      'A 1950s house where the back bedrooms stay cool once the heat pump takes over',
      'An outdoor unit beside the driveway buried under shoveled snow',
      'A reversing valve stuck in cooling mode on the first cold morning of fall',
    ],
    proseSections: [
      {
        title: 'Signs Your Heat Pump Needs Repair, and When It Doesn’t',
        body: 'On a dual fuel system in Deer Park, start with the thermostat: it has to be set to heat, since cool or off won’t warm anything. A dirty filter should go, and there are two breakers to look at, the outdoor unit’s and the air handler’s inside. Clear shoveled snow and blown leaves away from the outdoor unit as well. Steam, a light frost or a fan that stops for a few minutes is defrost at work, not a fault. If one of those checks brings the heat back, skip the call. Ring us when ice stays packed on the coil, emergency heat won’t switch off, or the outdoor fan won’t turn, and we find the cause, explain it, get your yes on price and test the repair.',
      },
      {
        title: 'Repair or Replace Your Heat Pump in Deer Park?',
        body: 'The house’s age matters less than the heat pump’s. Lots of Deer Park homes are still on their first heat pump, bolted onto a gas furnace that came earlier, and a worn contactor or defrost sensor on it gets repaired. A coil that leaks or a compressor that won’t start is when you see a replacement price next to the repair price. A weak heat pump often shows on the Duke Energy bill before it fails, because it pushes work onto the furnace and gas use rises in an ordinary winter month. If replacement is the answer, it can be financed.',
      },
    ],
    whyTitle: 'Why Deer Park Homeowners Call Us',
    whyParagraph:
      'In Deer Park the heat pump usually shares duty with a gas furnace, and we repair both sides. Our technicians are licensed, insured and background-checked, and the flat-rate price is yours to approve.',
    sharedFaqs: [
      {
        q: 'How is heat pump repair priced in Deer Park?',
        a: 'Per job. First we track down the failure, say a capacitor, a defrost control or a leak in the coil, and then you get one flat-rate number. Nothing gets replaced without your okay, and Saturday pricing matches Tuesday pricing.',
      },
      {
        q: 'Should I repair or replace the heat pump in my Deer Park house?',
        a: 'The outdoor unit’s label has the install date, and that matters more than when the house went up. One failed part on a fairly new heat pump is a repair. A compressor that died, or an older unit that keeps losing refrigerant, gets two prices from us, and the choice is yours.',
      },
      {
        q: 'Why does my Deer Park heat pump blow cool air?',
        a: 'Some of it is normal. Heat pump air feels softer than gas furnace heat, and lukewarm air at the register is simply how a heat pump works. Chilly air while the outdoor unit is iced or silent is different, and it means something broke. On a dual fuel system, it may also mean the furnace never got the signal to take over.',
      },
    ],
  },
};
