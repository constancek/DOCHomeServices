import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const hamilton: LocationServiceCopy = {
  localParagraph:
    'Hamilton is one of the few places around here where both your electricity and your gas come from the city, not Duke Energy. Census figures show 35.2% of homes heat with electricity and 61.0% with gas, and 57.7% of the houses went up before 1960. So heat pumps here are split between all-electric homes and dual fuel systems added to older gas houses near German Village and Dayton Lane. Close to half the homes are rented, which often puts the decision with the owner. Whichever kind of system you have, we find the fault and quote the repair before any work.',
  emergencyParagraph:
    'NOAA’s 1991-2020 normals show CVG averaging January lows of about 23F. Lose heat in a Hamilton house on a night like that and the people who suffer first are infants, grandparents and anyone fighting an illness. Our technicians fix heat pumps, air handlers and dual fuel controls, often that same day, Saturdays and Sundays too.',
  commonIntro:
    'Hamilton heat pump calls come from older houses near the river districts, mid-century houses across the city and plenty of rentals. Here are the four we get most:',
  localFaqs: [
    {
      q: 'Do I need a permit to replace a heat pump in Hamilton?',
      a: 'Yes. The City of Hamilton issues its own HVAC permits, and only a contractor registered with the city can pull one. We handle it before work starts. In a city historic area like German Village or Dayton Lane, exterior work needs design review approval, so we ask the city first before an outdoor unit gets moved.',
    },
    {
      q: 'My Hamilton rental has no heat from the heat pump. Who do I contact?',
      a: 'Put it to your landlord in writing, with the date. Ohio’s ORC 5321.04 makes a landlord keep supplied heating equipment in good and safe working order and provide reasonable heat. We fix heat pumps, not leases. When the owner books us, we find the problem and send them a price to sign off.',
    },
  ],
  overrides: {
    ctaLine: 'Hamilton heat pump repair, priced before the work',
    band1Heading: 'Common Heat Pump Problems in Hamilton Homes',
    commonSituations: [
      'A city electric bill climbing because the heat strips carry the load',
      'A dual fuel system on an older house near German Village that keeps the gas furnace running',
      'A rental unit locked in cooling after its reversing valve failed',
      'An outdoor unit on a narrow city lot hemmed in by snow and leaves',
    ],
    proseSections: [
      {
        title: 'Signs Your Heat Pump Needs Repair, and When It Doesn’t',
        body: 'On a narrow Hamilton lot, start outside and clear snow and leaves from around the unit. Inside, the thermostat needs to read heat, and you should see light through the filter, or replace it. Then find the two breakers in the panel, one for the outside unit and one for the air handler, and make sure neither tripped. Some winter behavior looks like a fault but isn’t: a wisp of steam, a skin of frost and the fan going quiet for a few minutes is defrost doing its job. Warmth returning means no visit needed. Ice that stays, an emergency heat light that won’t go dark, a dead outside fan or a system stuck cooling all need us.',
      },
      {
        title: 'Repair or Replace Your Heat Pump in Hamilton?',
        body: 'Judge the equipment, not the address, because a house in Hamilton from the 1920s can have an outdoor unit put in a few years back. Changing out a fan motor, capacitor or defrost board on a system that’s otherwise healthy is a repair, while leaking refrigerant or a compressor that has died is when we write up both options, fix and replace, for you to compare. Your city utility bill helps you spot trouble: if the electric charge jumps in a normal winter month, the backup heat strips are likely doing the work. If replacement wins and you live in a historic area, putting the new unit in the same spot is simpler than a move, and financing is available.',
      },
    ],
    whyTitle: 'Why Hamilton Homeowners and Landlords Call Us',
    whyParagraph:
      'All-electric homes and older gas houses with dual fuel add-ons make up most of our heat pump work in Hamilton, and we service both. Our technicians are licensed, insured, background-checked and drug-tested, and the company has been family owned since 1993.',
    sharedFaqs: [
      {
        q: 'How much does heat pump repair cost in Hamilton?',
        a: 'You get a price once the fault is found, not before. Swapping a burned contactor outside is quick. Tracking a leak through an older coil eats more time. One flat-rate figure gets your approval first, and a Saturday or Sunday visit costs no extra in overtime.',
      },
      {
        q: 'Is it better to repair or replace my Hamilton heat pump?',
        a: 'If a single part quit and the rest checks out, fix it. A failed compressor, or a unit that loses its charge again and again, points to replacing it. Owners and landlords see both numbers from us, and if we don’t make it right, you don’t pay.',
      },
      {
        q: 'Why does my Hamilton heat pump blow cool air in winter?',
        a: 'A heat pump sends out milder air than a gas furnace does, so the vents can seem cool while everything is working. Air that’s actually cold, with the outside unit frozen or not running, is a different matter and means a part has failed. Before you phone us, look at the thermostat mode and both breakers, since either one can stop the heat.',
      },
    ],
  },
};
