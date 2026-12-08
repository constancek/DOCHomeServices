import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const daytonKy: LocationServiceCopy = {
  localParagraph:
    'Two things shape most AC repairs in Dayton: house age and renting. Census figures put 47.5% of homes at 1939 or earlier, so the usual setup is a condenser outside and a coil over a gas furnace, fitted into a house built long before central air. On the renting side, 42.9% of households rent, so the landlord often approves the work, and in the apartment buildings that are common here, the manager makes the call. You’ll know the fault and the cost before anything is touched.',
  emergencyParagraph:
    'Top-floor apartments and upstairs rooms in Dayton’s older houses turn hot first after a breakdown, and older residents suffer soonest. That heat comes often enough, since National Weather Service figures show the Cincinnati area climbing to 90 degrees on roughly 21 days a year. Repairs to central air and heat pumps in Dayton mostly happen the same day we’re called, Saturday and Sunday included.',
  commonIntro:
    'Dayton is close to half prewar houses with central air added later, plus apartment buildings and a share of newer construction. The problems we fix most:',
  localFaqs: [
    {
      q: 'I live on Sixth Avenue in Dayton. Can you replace my outdoor AC unit?',
      a: 'Yes, but we check with the city first. Dayton’s local historic district along Sixth Avenue requires a Certificate of Appropriateness from the Board of Architectural Review for exterior alterations. Whether a condenser swap counts isn’t settled in what we’ve seen, so we ask before the work. Indoor repairs fall outside the review.',
    },
    {
      q: 'The river came up near my Dayton home. Is my AC safe to run?',
      a: 'If water reached the outdoor unit or the furnace and air handler in the basement, don’t run it. Turn the breaker off and have the equipment checked before switching it back on. Dayton has had a floodwall along the river since 1981, so the first question is whether water actually got to your equipment. If it stayed dry, it needs nothing from us.',
    },
  ],
  overrides: {
    ctaLine: 'Dayton AC repair for prewar houses and apartment buildings',
    band1Heading: 'Common AC Problems in Dayton Homes',
    commonSituations: [
      'Central air retrofitted into a prewar house, with ducts too small to cool the upstairs',
      'An outdoor unit packed against a fence, overheating and cutting out on hot afternoons',
      'A coil on a gas furnace icing over in the rented half of a two-family house',
      'An apartment air handler leaking from a clogged drain into the unit below',
    ],
    proseSections: [
      {
        title: 'Signs Your AC Needs Repair, and When It Doesn’t',
        body: 'Some Dayton calls can be avoided with a few minutes of checking. Slide a fresh filter in, drop the cooling setting a couple of degrees below what the room reads, and check the outdoor unit’s breaker. If cold air comes back, skip us, and renters should stop at that point and send the landlord or manager a written note. A technician is the next step if the breaker won’t stay set, the outside fan never starts, or water gathers under the furnace. When we come out, we inspect, explain the failure without jargon and name a fixed figure that you approve before repairs, and afterward we measure the vent temperature with you so you can see the cooling is back.',
      },
      {
        title: 'Repair or Replace Your AC in Dayton?',
        body: 'Look at the equipment label, not the year the house was built. Central air in a prewar Dayton house was added later and could be on a later condenser by now. One bad component on otherwise sound equipment gets fixed. A worn-out compressor or a coil that won’t stop leaking usually makes new equipment the better spend, and old ductwork needs measuring before anyone picks a size. Your electric bill often gives the first warning, since longer run times every afternoon usually raise it before cooling stops altogether. For a replacement, Campbell County serves as Dayton’s HVAC inspector and issues the Kentucky permit, which we file, and on Sixth Avenue we check with the city first, too.',
      },
    ],
    whyTitle: 'Why Dayton Homeowners and Landlords Call Us',
    whyParagraph:
      'With so many Dayton homes rented, we often answer to an owner who lives elsewhere. Tenants and owners hear the same diagnosis, the owner approves one flat price, and our background-checked technicians do the work.',
    sharedFaqs: [
      {
        q: 'How much does AC repair cost in Dayton?',
        a: 'Diagnosis comes before any figure, since the same warm house can hide a small fix or a big one: clearing a blocked condensate drain is quick, while a compressor on an old condenser is a major job. Once we know which it is, one fixed price is put to you before anything starts, and Saturday or Sunday visits cost no more. For rentals in Dayton, that price goes to the landlord or manager for approval.',
      },
      {
        q: 'Should I repair or replace an old AC in my Dayton house?',
        a: 'One failed part on a system in decent shape is a repair. A compressor near the end, or leaks that return after each fix, means replacing. In a prewar Dayton house, get the ducts checked before picking a new size, because many were added or adapted decades after the house went up.',
      },
      {
        q: 'Why is my Dayton AC blowing warm air?',
        a: 'Before calling, look at three things: the thermostat setting, the filter, the breaker. If those check out, walk out to the condenser. A fan that won’t budge points to its motor or capacitor. A spinning fan with warm vents can mean low refrigerant. In homes on electric heat, a heat pump stuck on heating is another suspect.',
      },
    ],
  },
};
