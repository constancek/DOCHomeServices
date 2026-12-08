import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const westEnd: LocationServiceCopy = {
  localParagraph:
    'In the West End, landlords, managers and associations book most indoor lighting, since renters hold close to nine in ten homes here, by Census count. Housing runs from old rowhouses, with nearly two in five homes built in 1939 or earlier, to townhouses and apartment blocks from the 1960s onward. Rowhouses tend to have one fixture per room and boxes missing a ground or neutral, while newer units usually have plain builder fixtures and dim shared halls. We open a box, show what’s there and price it.',
  commonIntro:
    'Here we light rowhouses, townhouse rows and apartment buildings, each with its own weak spots. These come up most:',
  localFaqs: [
    {
      q: 'Who is responsible for broken lights in a rental in the West End?',
      a: 'The landlord. ORC 5321.04 makes an Ohio landlord keep the electrical fixtures it supplies safe and working. Tenants should report failures in writing, and owners or managers book the repair and approve any new fixtures. We install lights, not leases, and we answer to whoever books us.',
    },
    {
      q: 'Can an old rowhouse in the West End be relit without wrecking the plaster?',
      a: 'Usually, yes. We reuse sound ceiling boxes, fish cable through walls and floors where a room needs more light, and open small holes only where there’s no other route. The owner sees the plan and the price before any plaster comes down.',
    },
    {
      q: 'Does new lighting wiring in the West End need a permit?',
      a: 'A new circuit or fresh wiring for lights usually does. In the City of Cincinnati, Inspection Bureau, Inc. (IBI) reviews and inspects electrical work. We pull the permit where it’s needed and keep the owner posted while the job runs.',
    },
  ],
  overrides: {
    ctaLine: 'Indoor lighting for rowhouses, townhouses and apartment buildings in the West End',
    band1Heading: 'Signs You Need New Indoor Lighting in the West End',
    commonSituations: [
      'A narrow rowhouse room lit by one center fixture, with a stair that stays dim',
      'A shared hall or stairwell where tenants can’t make out the steps',
      'A unit fixture that flickers or dies however often the bulb is changed',
      'Old fixtures all through a building still burning inefficient bulbs',
    ],
    proseSections: [
      {
        title: 'Indoor Lighting for Every Room in the West End',
        body: 'Lighting a rental well starts with how tenants use each room. In a narrow rowhouse, the kitchen needs task light at the counter, and the front room does better with a ceiling light plus a wall or accent light than with one center fixture. Steep stairs and long halls need light at each end. In townhouse rows and apartment buildings, shared halls and stairwells need even coverage so nobody climbs into a dark landing. Baths and bedrooms need tough fixtures that suit the unit. Tenants can try a new bulb and the switch, then report anything still out.',
      },
      {
        title: 'Indoor Lighting in Older Wiring in the West End',
        body: 'The oldest rowhouses just west of downtown can hide two problems behind the plaster. An overhead box missing its equipment ground limits what fixtures may hang there, and a switch loop missing its return wire leaves many smart switches dead. Both are repairable, and an owner buying fixtures by the case for a building is better off knowing first. If a unit or hall needs a fresh circuit or updated wiring, the owner hears why and the cost first. Then we study how the space is used, plan the route, install, test and finish every termination to current code.',
      },
      {
        title: 'Energy-Efficient Indoor Lighting in the West End',
        body: 'In the West End, shared halls and stairwells in apartment buildings stay lit for long stretches, so they’re the place to start with LED fixtures. They draw less electricity than older bulbs and outlast them, so owners spend less time chasing dead lamps across many units. Rowhouses still on old fixtures with inefficient bulbs benefit the same way, one room at a time. We help owners pick fixtures that match from unit to unit.',
      },
    ],
    whyTitle: 'Why Landlords and Residents in the West End Choose Us for Indoor Lighting',
    whyParagraph:
      'Our licensed electricians check old rowhouse ceilings and newer apartment boxes for an equipment ground first, plan light around how tenants use each space, finish every termination to current code and agree a flat price with the owner.',
    sharedFaqs: [
      {
        q: 'What does relighting a rowhouse or apartment cost in the West End?',
        a: 'The price rests on the fixtures, on how much help the old rowhouse boxes need, on whether any unit or hallway wants its own run from the panel, and on how many units the owner includes. Owners approve one flat price before work starts, and qualifying homeowners can finance it.',
      },
      {
        q: 'How should halls, kitchens and living rooms in a rental be lit?',
        a: 'Kitchens want task light at the counter, living rooms want a general layer with accent light, and halls, stairwells and basements want even coverage. We turn that into a layout that suits the building and stands up to the wear of tenants coming and going.',
      },
      {
        q: 'What should owners of old buildings know before ordering fixtures?',
        a: 'Expect two questions at the boxes. Old ceiling boxes may carry no equipment ground, and old switch boxes may carry no neutral, which rules out many smart switches. Both can be solved, and we open a few boxes before you order for the building.',
      },
    ],
  },
};
