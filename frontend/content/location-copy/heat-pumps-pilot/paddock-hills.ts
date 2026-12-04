import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const paddockHills: LocationServiceCopy = {
  localParagraph:
    'Heat pump calls in Paddock Hills split between two kinds of building: the Dutch Colonial, Tudor Revival and bungalow houses on the residential streets, and the 1960s and 1970s apartment buildings nearby. Census figures for the area show 51.3% of homes heat with electricity and most are rented, though the apartments pull both numbers up. In the older houses a heat pump usually works alongside a gas furnace, while in the apartments it’s often the only heat, so we work out which setup you have, find the fault and price it before work.',
  emergencyParagraph:
    'A typical January night here bottoms out near 23F, going by the NOAA normals recorded at CVG. Lose heat in a flat or house in Paddock Hills at that temperature and a newborn, a grandparent or a person fighting the flu suffers soonest, so we fix most heat pump and dual fuel calls the day you phone, weekends included.',
  commonIntro:
    'Paddock Hills mixes older revival-style houses with mid-century apartment buildings, and the heat pump problems differ between them. These four come up most:',
  localFaqs: [
    {
      q: 'My Paddock Hills apartment is cold and the landlord hasn’t fixed the heat pump. What applies?',
      a: 'Paddock Hills is in Cincinnati, so the city’s 70F rule covers rentals where tenants don’t control the heat once cold weather sets in, and Ohio law also requires landlords to keep supplied heating working. Put your complaint in writing and keep a copy, since that dated record shows the landlord was told. The repair itself has to be booked by the owner or manager, because we fix heat pumps, not leases.',
    },
    {
      q: 'I bought an older Paddock Hills house with a heat pump and a gas furnace. How do they work together?',
      a: 'The heat pump handles mild weather and the furnace takes over when it gets colder, switched by the thermostat or an outdoor sensor. If the furnace runs all winter and the heat pump never does, or both run at once, the controls need setting up. That’s usually a short repair, not new equipment.',
    },
    {
      q: 'Why is my Paddock Hills electric bill so high this winter?',
      a: 'If your home heats with a heat pump, a jump in the Duke Energy bill often means the backup heat strips are doing the work. That happens when the outdoor unit is iced, low on refrigerant or not running. Check the thermostat for an auxiliary heat light. If it stays on, we can find out why.',
    },
  ],
  overrides: {
    ctaLine: 'Paddock Hills heat pump repair for houses and apartments',
    band1Heading: 'Common Heat Pump Problems in Paddock Hills Homes and Apartments',
    commonSituations: [
      'A revival-style house where the heat pump and gas furnace never hand off properly',
      'An apartment heat pump stuck on backup heat with the outdoor unit iced',
      'Upstairs bedrooms in an older house staying cool on heat pump air',
      'A mid-century building with several outdoor units and one fan not turning',
    ],
    proseSections: [
      {
        title: 'Signs Your Heat Pump Needs Repair, and When It Doesn’t',
        body: 'If the heat stops, try the basics first. Make sure the thermostat is on heat and the filter is clean, and check that both breakers are on, the one for the outdoor unit and the one for the air handler or furnace. Outside, nothing should be piled against the unit, including snow, leaves or a tarp. Then wait out any defrost, which looks like steam and light frost with the fan stopped for a few minutes. If you get heat back, there’s no need to book us, though apartment residents should still report it. We’re needed when ice stays packed on the coil, the auxiliary light never goes out or the system won’t leave cooling.',
      },
      {
        title: 'Repair or Replace Your Heat Pump in Paddock Hills?',
        body: 'The deciding factor is the equipment outside, never the Tudor or bungalow it sits behind, so start by reading the date on the outdoor unit’s data plate. When a fairly young unit in Paddock Hills loses a capacitor, contactor or fan motor, we fix it and move on. A seized compressor, or refrigerant that keeps disappearing after a recharge, earns a second quote for a new unit so you can weigh them. Your bills can tell you something too: in the houses, a lazy heat pump pushes the furnace into overtime on gas, and in the apartments the strip heaters run up electricity. Any replacement needs a City of Cincinnati mechanical permit, which we pull.',
      },
    ],
    whyTitle: 'Why Paddock Hills Homeowners and Landlords Call Us',
    whyParagraph:
      'We repair both kinds of Paddock Hills heat pump, the dual fuel systems in the older houses and the all-electric units in the apartments. Technicians are licensed, insured, background-checked and drug-tested, and we’ve been family owned since 1993.',
    sharedFaqs: [
      {
        q: 'How much is a heat pump repair in Paddock Hills?',
        a: 'We won’t guess over the phone, because the price depends on what actually failed. A technician tests the system, names the failed part and writes up one flat-rate figure. That figure varies with the fault: mixed-up dual fuel settings in an older house can be a short fix, while chasing a leak in an apartment line set takes longer. Nothing happens until you sign off, and nights cost the same as days.',
      },
      {
        q: 'Should I repair or replace my Paddock Hills heat pump?',
        a: 'Repair it when one part has failed on an otherwise sound unit, and lean toward replacement with a dead compressor or a leak that won’t stay fixed. Because a house with a gas furnace still has heat while the heat pump is down, you have time to compare both prices properly before deciding.',
      },
      {
        q: 'Why does my Paddock Hills heat pump blow cool air?',
        a: 'Heat pump air is lukewarm next to the hot blast from a gas furnace, so it can feel cool while working. Cold air with the outdoor unit iced or not running is a fault. In a dual fuel house, the furnace failing to take over on cold days points to the controls.',
      },
    ],
  },
};
