import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const terracePark: LocationServiceCopy = {
  localParagraph:
    'In Terrace Park, AC calls almost always come from owners of detached houses, most of them built in the 1940s and 1950s. Census figures put the typical house at 1954, so central air arrived years later, usually as a coil set on top of a gas furnace with ducts sized for heat. Those ducts are why upstairs bedrooms lag and coils freeze on sticky days. HVAC work needs no village zoning certificate, and we file any county building permit. Once we pinpoint the bad part, we agree the cost with you before fixing it.',
  emergencyParagraph:
    'Second-floor bedrooms in Terrace Park’s postwar houses turn into ovens before the rest of the home. The National Weather Service tallies roughly 21 days of 90-degree weather in a normal year, and on those days older owners and small kids take the heat hardest. Our technicians fix central air and heat pumps, reach most homes the day you ring, and work weekends, so a hot spell doesn’t mean waiting it out.',
  commonIntro:
    'Nearly every Terrace Park house dates from around the middle of the last century and had its cooling retrofitted onto a gas furnace. What we fix most:',
  localFaqs: [
    {
      q: 'Does AC work in Terrace Park need a village zoning certificate?',
      a: 'No. The village’s own building and zoning guide says HVAC work doesn’t need a Terrace Park zoning certificate. A replacement may still need a building permit from the county, which we cover below, and we file it for you. You don’t need to visit the village office for an AC job.',
    },
    {
      q: 'My Terrace Park house heats with oil. Can you repair its AC?',
      a: 'Usually, yes. A few Terrace Park homes still heat with oil, and in those houses the cooling coil often sits on the oil furnace and shares its blower, so the cooling repair looks much like it would on a gas system. Because that blower serves both heating and cooling, we check airflow at the blower and coil first, then the outdoor unit, before we price anything.',
    },
  ],
  overrides: {
    ctaLine: 'AC repair for Terrace Park’s detached homes',
    band1Heading: 'Common AC Problems in Terrace Park Homes',
    commonSituations: [
      'Frost forming on the A-coil over a 1950s furnace during sticky weather',
      'Upstairs bedrooms in a 1940s house that never get as cool as downstairs',
      'An outdoor condenser buried in shrubs and packed with leaves',
      'A basement condensate pump that stops and leaves water by the furnace',
    ],
    proseSections: [
      {
        title: 'Signs Your AC Needs Repair, and When It Doesn’t',
        body: 'Many Terrace Park calls can end before we arrive. Pull the old filter out of the furnace and put a clean one in, check that the thermostat has fresh batteries and sits in cooling mode, and cycle the condenser’s breaker one time. Cool air returning means you can cancel. While you’re outside, trim shrubs and rake leaves away from the condenser so it has room to move air. Schedule us if that breaker pops again or the fan on top refuses to turn. We go over the furnace side and the yard unit, name the failure, and only begin after you accept a flat figure, then finish by taking a temperature reading at the registers.',
      },
      {
        title: 'Repair or Replace Your AC in Terrace Park?',
        body: 'A 1954 house tells you little; the condenser’s nameplate date tells you a lot. Young equipment with one failed component is a repair. A seized compressor on aging equipment, or an indoor coil leaking for a second time, makes new equipment the smarter purchase, and that’s the moment to ask whether postwar ductwork can carry what a modern system pushes. Building permits for that work, including a new furnace, go through Hamilton County Buildings & Inspections, and we file them. Before it gets that far, a failing system announces itself on the electric bill, which creeps up while the rooms stay warm.',
      },
    ],
    whyTitle: 'Why Terrace Park Homeowners Call Us',
    whyParagraph:
      'People in Terrace Park usually stay put for decades and want a frank read on their equipment, even when the frank read is to stop spending on it. Licensed, insured technicians find the problem and quote it before starting.',
    sharedFaqs: [
      {
        q: 'How do you price AC repair in Terrace Park?',
        a: 'Each fault gets its own price. Flushing a clogged condensate drain next to the furnace is minor, while swapping a leaking evaporator coil is major work. Diagnosis comes first, followed by a single flat figure. We don’t lift a tool until you say go, and Saturday calls cost what Tuesday calls cost.',
      },
      {
        q: 'Is an older AC in a Terrace Park home still worth fixing?',
        a: 'Often, when a single part let go and everything else checks out. When an aging unit’s compressor quits, steer that money toward replacing it. We’ll also flag it if a larger new system would overpower the ducts in a house built in the 1950s, because more tonnage doesn’t mean more comfort.',
      },
      {
        q: 'Why is my Terrace Park AC blowing warm air?',
        a: 'Check the filter at the furnace and the breaker first, since those settle more calls than you’d expect. If the air stays warm, the coil may be frozen or the refrigerant may be low from a leak. Turn the system off if you see ice on the lines, and we’ll test it before quoting.',
      },
    ],
  },
};
