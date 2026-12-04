import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const northside: LocationServiceCopy = {
  localParagraph:
    'A Northside no-heat call usually takes us down into a stone or brick basement to a gas furnace fed by Duke Energy Ohio. Census figures show about 69% of Northside homes burn gas, and more than half the houses predate 1940, so the ducts were bolted on decades after the walls went up. Most other homes use electric furnaces, which fail differently and get tested differently. Once we have pinned the fault, you get a price to approve before a single part comes out.',
  emergencyParagraph:
    'NOAA normals for the CVG station put January lows in Northside near 23F, and an unheated pre-1940 house gives up its warmth fast, so call early when a baby, an older relative or someone ill is home. While you wait, opening the sink cabinets on outside walls lets room air reach the pipes and helps keep them from freezing. Most Northside calls get a technician that same day, weekends included.',
  commonIntro:
    'Northside heating trouble comes mostly from gas furnaces in pre-1940 basements and electric units in its apartment buildings. The calls we take most:',
  localFaqs: [
    {
      q: 'My Northside apartment is cold and the landlord controls the heat. What can I do?',
      a: 'Write to your landlord first so there is a record. Northside is City of Cincinnati, and a rental whose heat the tenant can’t control must hold 70F or warmer once the outdoors stays under 60F for a day. The Health Department enforces it. Owners and landlords book us; we fix furnaces, not leases.',
    },
    {
      q: 'Do I need a permit to replace a furnace in Northside?',
      a: 'Yes. Because Northside is inside the City of Cincinnati, swapping in a new furnace takes a mechanical permit from the Department of Buildings & Inspections. Fixing the furnace you already own takes none. On a Northside replacement, we have the permit in hand before the old unit leaves the basement.',
    },
  ],
  overrides: {
    ctaLine: 'Northside furnace repair, from stone basements to apartments',
    band1Heading: 'Common Furnace Problems in Northside Homes',
    commonSituations: [
      'Burners in a Northside basement furnace that fire, then quit a minute later',
      'A third floor that stays cold in a pre-1940 house while downstairs is fine',
      'An apartment electric furnace putting out lukewarm air',
      'A rusted flue pipe feeding an old brick chimney',
    ],
    proseSections: [
      {
        title: 'Signs Your Furnace Needs Repair, and When It Doesn’t',
        body: 'Plenty of Northside no-heat calls are solved on the basement stairs. Set the thermostat to heat with fresh batteries in it, flip the switch next to the furnace back up, reset the breaker, and pull and replace a clogged filter. Then press the front panel home, since a loose one keeps many furnaces from firing at all. If that does it, keep your money. If you smell gas, leave every switch alone, walk out and call Duke Energy from the sidewalk, and if the carbon monoxide alarm sounds, everyone gets out before anything else. Past that, we inspect, tell you what failed, quote it for approval and run the furnace through a full cycle.',
      },
      {
        title: 'Repair or Replace Your Furnace in Northside?',
        body: 'The furnace decides, not the house. Lots of 1920s homes in Northside got a new furnace a few winters back, and a dead igniter or inducer motor on that one is a plain repair. A cracked heat exchanger is a safety call, since it can leak carbon monoxide into the living space, so we don’t patch it. When the repair runs to a big share of a new unit’s cost, you get both numbers to weigh, and if you choose to replace, the city mechanical permit is ours to file. Keep an eye on the gas bill too, because use that climbs in a mild month is often the first hint of a struggling furnace.',
      },
    ],
    whyTitle: 'Why Northside Homeowners and Landlords Call Us',
    whyParagraph:
      'Old Northside basements and its apartment buildings are both regular stops for us. Each technician is licensed, insured and background checked, the flat-rate price gets settled up front, and a night or weekend visit carries no overtime.',
    sharedFaqs: [
      {
        q: 'How much does furnace repair cost in Northside?',
        a: 'Whatever failed sets the price, which is why we test before quoting. Cleaning a flame sensor on a Northside basement gas furnace goes quickly; a blower motor takes longer and costs more. You approve one flat price before we start, and if the fix doesn’t hold, you don’t pay.',
      },
      {
        q: 'Should I repair or replace my Northside furnace?',
        a: 'Size up the furnace’s age and shape, and ignore how old the house in Northside is. A single failed part is normally worth fixing on a furnace in decent condition. A cracked heat exchanger, or a unit wanting several major parts at once, usually isn’t worth the money. To make the call easier, we put the repair price and a replacement price next to each other.',
      },
      {
        q: 'Why is my Northside furnace blowing cold air?',
        a: 'Confirm the thermostat reads heat rather than fan on, and change a dirty filter. A gas furnace that keeps tripping its safety switch will push cool air while the blower runs, often over a weak flame sensor or a blocked flue. That part is a technician’s job, so call us.',
      },
    ],
  },
};
