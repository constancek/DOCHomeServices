import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const glendale: LocationServiceCopy = {
  localParagraph:
    'Census figures show 53.4% of houses in Glendale were built in 1939 or earlier, so most visits start at the bottom of a basement stair. Down there the tank shares a corner with an old flue, the drain valve may be decades old and untouched, and the gas fitting deserves a close look. Houses put up after the war get a quicker flush and valve test. About one household in six rents, so sometimes it is a landlord who signs off, but either way a flat price is approved first, and if a tank isn’t worth the money, we tell you.',
  commonIntro:
    'In the village’s pre-war basements and its newer houses alike, these are the usual reasons to book:',
  localFaqs: [
    {
      q: 'My house is in the Glendale Historic District. Does a water heater service need approval?',
      a: 'The Planning and Historic Preservation Commission reviews exterior changes, and a service visit happens indoors at the tank, so nothing changes on the outside. If a visit ever led to a new heater with venting through an outside wall, we’d check with the village first.',
    },
    {
      q: 'I rent in Glendale. Do I book the tank service?',
      a: 'Your landlord books it, because the heater belongs to them. Ohio law backs that up: ORC 5321.04 makes upkeep of supplied appliances the owner’s duty under (A)(4), and reasonable hot water a duty under (A)(6). If the tank pops or hot water runs short, put it in writing to the owner so there is a record. We handle tanks, not lease terms, so the scheduling and approval run through them.',
    },
  ],
  overrides: {
    ctaLine: 'Yearly water heater service for pre-war and newer houses in Glendale',
    band1Heading: 'Signs a Water Heater in Glendale Is Due for Maintenance',
    commonSituations: [
      'A pre-war basement where the drain valve won’t budge',
      'A rumble from the basement each time the burner lights',
      'A flue connector with rust streaks where it meets the chimney',
      'Baths that go lukewarm earlier than they used to',
    ],
    proseSections: [
      {
        title: 'What Water Heater Maintenance Includes in Glendale',
        body: 'Draining comes first, with a hose run to a drain until the outflow is clear of grit. Before we open a drain valve in a pre-war basement in Glendale, we judge whether it will close again, and if it looks brittle, you hear about it first. Next the anode rod is pulled and inspected; that rod rusts away so the tank lining doesn’t, and a worn-out one is quoted. We work the relief valve by hand and walk its discharge pipe. The fuel decides what follows, with burner, pilot, flue and gas fitting checked on gas tanks and elements and thermostats on electric ones. Last come the shutoff and supply lines, and every replacement part waits for your yes.',
      },
      {
        title: 'When Water Heater Maintenance Is Worth It, and When It Isn’t',
        body: 'Here’s the honest split. A visit pays on a tank that works and has gone its whole life without a flush, on a village house you bought without records, and on popping or rumbling that started lately. A visit is wasted on a tank seeping from its shell; that heater is due for replacement, and a flush won’t stop the seep. Rusty water from the hot tap, or a heater close to worn out, means we’ll tell you to keep the cash for its successor. Owners who like a project can open the valve between yearly visits and let some water run off the bottom.',
      },
      {
        title: 'Tank and Tankless Water Heater Maintenance in Glendale',
        body: 'With a tank, the work is the flush and the anode. With tankless, we descale: a cleaning solution circulates through the heat exchanger, and then the inlet filter screen gets cleaned. Most houses in Glendale heat with gas, so we bring burner and flue checks, and electric heaters get element and thermostat tests. When an old tank is due out, tankless is one option to mention, nothing more.',
      },
    ],
    whyTitle: 'Why Homeowners in Glendale Book Water Heater Maintenance With Us',
    whyParagraph:
      'Basements in Glendale hold valves nobody has turned in decades, and we treat them gently. Technicians are licensed, insured, drug-tested and background-checked, and the flat price is yours to approve before any work.',
    sharedFaqs: [
      {
        q: 'What does a tank service cost in Glendale?',
        a: 'It’s a flat price, named before we begin, and the heater type, fuel and how hard the tank is to reach decide it. Carrying hoses and tools down a narrow stair in a nineteenth-century house takes longer than working in a bright utility room. Anything extra the service turns up, say an anode or a drain valve, gets its own quote.',
      },
      {
        q: 'How often should we have the tank flushed?',
        a: 'Yearly suits most houses in Glendale, whatever their age. Should popping or rumbling start in between, have it checked then. That noise comes from sediment collected on the tank floor, and it means the burner is pushing its heat through that layer.',
      },
      {
        q: 'Can I flush the tank myself?',
        a: 'A handy owner can open the drain valve and let a bucket fill. In a pre-war basement, though, that valve may be so old it won’t seal once you open it. That risk, a gas burner to inspect and the relief valve test are where we take over.',
      },
    ],
  },
};
