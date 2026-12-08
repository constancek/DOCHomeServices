import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const mountWashington: LocationServiceCopy = {
  localParagraph:
    'Mount Washington was mostly built after 1940, so its water heaters live in post-war basements and apartment closets rather than old cellars. Census figures put 30.7% of homes in the 1940s and 1950s and 29.0% in the 1960s and 1970s. Renters fill 40.6% of households, often in buildings where every unit keeps its own small tank. Whether that tank runs on gas, which is common up here, or on electric, we trace the failed part and hand you the price before any panel comes off.',
  emergencyParagraph:
    'If water is running out from under the heater, close its top cold valve, then shut off the gas or the breaker. If the air smells of gas, leave with the lights untouched and call the gas company from outside, and if a carbon monoxide alarm sounds, everyone goes out first. Babies, older people and the sick struggle soonest without hot water, and we’re usually there that day, weekends included.',
  commonIntro:
    'Post-war basements and apartment closets account for most Mount Washington hot water calls. Here’s the usual list:',
  localFaqs: [
    {
      q: 'My Mount Washington apartment’s hot water quit. Do I call you or the landlord?',
      a: 'The landlord, in writing. ORC 5321.04 obliges Ohio landlords to keep supplied appliances in good and safe working order and to provide reasonable amounts of hot water. We fix water heaters, not leases, so the owner or manager schedules us. In buildings with one central heater, it’s entirely their call.',
    },
    {
      q: 'Can a technician actually reach the closet water heater in my Mount Washington unit?',
      a: 'Usually, yes. With 22.5% of homes in buildings of five or more units, closet heaters are a big part of the work up here, and we are used to working in tight spaces. Besides the failed part, we look at the venting and the drain pan, since a cramped closet hides both. Once we know what failed, the owner approves the price before we begin.',
    },
  ],
  overrides: {
    ctaLine: 'Mount Washington water heater repair for post-war houses and apartments',
    band1Heading: 'Common Water Heater Problems in Mount Washington Homes and Apartments',
    commonSituations: [
      'A thermocouple on a 1950s basement tank that won’t hold',
      'A closet heater wedged in so tight it can’t be drained',
      'An electric tank in an apartment with one element burned out',
      'Seepage under a tank in a hillside house',
    ],
    proseSections: [
      {
        title: 'Signs Your Water Heater Needs Repair, and When It Doesn’t',
        body: 'Not every Mount Washington hot water problem needs a technician. Showers taken one after another drain the tank, and it recovers if you wait. If the water stays cold, check for a dial turned down, a closed gas cock, or on electric units a breaker sitting in the middle position. A blown-out pilot can be relit by the instructions printed on the heater, as long as you smell nothing. We should come when water collects around the base, the tap smells like sulfur, or the tank knocks and rumbles, since those point to a failing part or a tank near its end. Tenants should pass any of those signs to the landlord. Whoever books us, a flat price gets your okay before work.',
      },
      {
        title: 'Repair or Replace Your Water Heater in Mount Washington?',
        body: 'Ignore the house’s age and read the heater’s rating plate. A 1953 Mount Washington house could hold a tank installed last spring or one that has been there for ages. Thermocouples, gas valves, elements, thermostats and anode rods are all repairs, and on a dry tank they’re normally the better spend. A body leak is the one fault no part fixes, so it means a new heater. We quote the repair and the replacement on one sheet and you choose. Replacements come with the permit where one is needed, which we pull.',
      },
    ],
    whyTitle: 'Why Mount Washington Residents Call Us for Water Heater Repair',
    whyParagraph:
      'Owners and landlords in Mount Washington get a technician who is licensed and drug-tested and who explains what went wrong with the water heater without jargon. Most calls are handled the same day, and you agree to the flat price before we begin any work.',
    sharedFaqs: [
      {
        q: 'What does a Mount Washington water heater repair run?',
        a: 'That turns on which part failed and whether the tank is gas or electric. A thermocouple is a short job and a gas valve a longer one. After diagnosis you get a single flat rate to approve. Saturday and Sunday visits carry no overtime.',
      },
      {
        q: 'Is a Mount Washington water heater worth fixing?',
        a: 'When one part is at fault and the tank is dry, generally yes. For a big repair, read the rating plate first, since it gives the install year and shows whether the tank is young enough to justify the spend. Water coming through the tank wall is a different story and means replacement. Both prices are written up and the choice stays with you.',
      },
      {
        q: 'Why does my Mount Washington hot water give out early?',
        a: 'Sediment is the common reason: it settles in the bottom and leaves less water to heat. In an electric heater, one failed element cuts the supply. If nothing comes out hot, look at the pilot or the breaker, then call us.',
      },
    ],
  },
};
