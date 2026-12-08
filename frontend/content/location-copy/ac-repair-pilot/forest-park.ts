import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const forestPark: LocationServiceCopy = {
  localParagraph:
    'Most of the AC repairs we do in Forest Park are in houses and apartments built in one planned wave during the 1960s and 1970s, so a lot of equipment and ductwork ages together. Census figures put 46.2% of homes on electric heat, which means a heat pump or electric air handler in nearly half the homes we visit. Plenty of households rent, so the landlord often books the visit. Whoever calls, we find the fault and price it before a wrench comes out.',
  emergencyParagraph:
    'In Forest Park, heat piles up fastest on the top floor of a larger apartment building, so seniors and babies up there need checking first. That matters on the roughly 21 afternoons a year Cincinnati reaches 90 degrees, by National Weather Service figures. Whether the building runs heat pump or gas-furnace central air, most get fixed the same day, Saturdays and Sundays too.',
  commonIntro:
    'Forest Park homes are mostly 1960s and 1970s builds, nearly half on electric heat, with a big share of apartments. The repairs that come up again and again:',
  localFaqs: [
    {
      q: 'I rent in Forest Park. Should I call you about the AC?',
      a: 'Report it to your landlord or manager in writing first. Ohio’s ORC 5321.04 holds landlords responsible for keeping the appliances they furnish in good and safe working order. Try the breaker and thermostat before you write. We fix air conditioners, not leases, so the owner books us and okays the price.',
    },
    {
      q: 'My Forest Park house is one of the early ones. Could the ducts be the problem?',
      a: 'Sometimes. The first Forest Park homes opened in 1956, and houses from that period often got central air years after the furnace ducts went in. Rooms at the end of a long duct run can stay warm while the system itself works fine. Our technician reads airflow at each register before anyone blames the condenser.',
    },
  ],
  overrides: {
    ctaLine: 'AC repair for Forest Park houses and apartment buildings',
    band1Heading: 'Common AC Problems in Forest Park Homes',
    commonSituations: [
      'An all-electric 1970s house whose heat pump runs nonstop through a hot afternoon and still loses ground',
      'Condensate from a closet air handler soaking through to the apartment downstairs',
      'A 1960s split-level where the upstairs bedrooms trail the living room all evening',
      'A condenser breaker that trips the moment the compressor tries to start',
    ],
    proseSections: [
      {
        title: 'Signs Your AC Needs Repair, and When It Doesn’t',
        body: 'Before paying for a visit, change the filter, confirm the thermostat is on cool and set lower than the room, and look at the outdoor unit’s breaker. In Forest Park’s many heat pump homes, check for an emergency heat light too. If the air turns cold, cancel the visit; tenants can pass it to their landlord from there. Call us once the condenser buzzes while its fan sits still, or the breaker flips a second time. A technician goes through the indoor and outdoor halves and shows you the failed part. Nothing gets repaired until you’ve okayed the price, and we run the system with you afterward.',
      },
      {
        title: 'Repair or Replace Your AC in Forest Park?',
        body: 'Forget the house’s age and read the nameplate on the outdoor unit, since few homes in Forest Park from 1969 still run their original condenser. A younger system with one tired part, a contactor say, gets repaired, while an aging unit with a seized compressor, or a coil that leaks a second time, is better replaced. Heat pumps here carry the winter as well, so they wear out ahead of a summer-only condenser. Watch the electric bill too, because rising costs at an unchanged thermostat setting often come before the breakdown. If replacement is the answer, the Forest Park Building Department permits replacement air conditioners and heat pumps, and we apply for you.',
      },
    ],
    whyTitle: 'Why Forest Park Homeowners and Landlords Call Us',
    whyParagraph:
      'Forest Park mixes owner-occupants and landlords on the same blocks, and we answer to both. Our people are drug tested and background checked, the technicians hold licenses and insurance, and no work starts until the price is agreed.',
    sharedFaqs: [
      {
        q: 'What will an AC repair cost me in Forest Park?',
        a: 'We won’t guess until the problem is found. Swapping a stuck contactor takes little time, while a heat pump reversing valve is a long job. Either way you’re handed one flat figure, and nothing proceeds until you say yes. Nights and weekends add no overtime. For a rental, the owner gives the yes.',
      },
      {
        q: 'Should I repair or replace the AC in my Forest Park home?',
        a: 'Fix it if the equipment still has years left and only one piece let go. Replace it when an aging compressor has died or a leak returns after repair. Heating belongs in this choice as well, because so many homes in Forest Park heat with that same heat pump, so ask yourself how much faith you’d put in it come January.',
      },
      {
        q: 'Why is my Forest Park AC blowing warm air?',
        a: 'Start by confirming the thermostat is on cool and the breaker hasn’t tripped, then step outside to the condenser. When it hums and its fan never moves, suspect a dead start capacitor or fan motor. When the fan turns and the vents still blow warm, refrigerant has probably leaked out. Either one is technician work, and our gauges go on before we name any price.',
      },
    ],
  },
};
