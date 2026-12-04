import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const kenwood: LocationServiceCopy = {
  localParagraph:
    'Gas heats 75.5% of Kenwood homes and electricity 23.5%, by Census figures, and 46.7% of the housing was built from 1960 through 1979. In those houses we usually find the heat pump sharing ductwork with a gas furnace that handles the bitter nights. In the condos and large complexes, which hold 22.9% of homes, a heat pump with an electric air handler is often all the heat there is. We find the fault and settle the price before any work.',
  emergencyParagraph:
    'The CVG station logs about 100 nights a year at or below freezing, per NOAA. If a heat pump fails on one of those nights in an all-electric condo in Kenwood, only the backup strips are left to heat it, and that is hardest on young children, older family members and anyone who is ill. We fix heat pumps on most calls the same day, weekends too.',
  commonIntro:
    'Kenwood heat pump work splits between dual fuel houses from the 1960s and 1970s and all-electric condos and apartments. Four problems come up most:',
  localFaqs: [
    {
      q: 'I rent an apartment in Kenwood and the heat pump isn’t keeping up. Who do I call?',
      a: 'Start with your landlord or the complex office, and put it in writing once you’ve tried the thermostat setting and a fresh filter. In Ohio, ORC 5321.04 says a landlord who supplies the heating must keep it in good and safe working order with reasonable heat. Leases aren’t our department, but management can send us in.',
    },
    {
      q: 'Do I need a permit to replace a heat pump in Kenwood?',
      a: 'Kenwood is in unincorporated Sycamore Township, not a city. If a heat pump replacement needs a permit, we handle it as part of the job, so there’s no paperwork for you. A repair to your existing heat pump just needs your okay on our quote.',
    },
  ],
  overrides: {
    ctaLine: 'Kenwood heat pump repair for houses and condos',
    band1Heading: 'Common Heat Pump Problems in Kenwood Homes',
    commonSituations: [
      'A condo heat pump running on emergency heat since the first cold week',
      'A 1960s house where the gas furnace runs and the heat pump never starts',
      'An outdoor unit on a condo patio crusted in ice that won’t clear',
      'A heat pump stuck in cooling mode after a thermostat swap',
    ],
    proseSections: [
      {
        title: 'Signs Your Heat Pump Needs Repair, and When It Doesn’t',
        body: 'In a Kenwood condo or a 1970s house, a cold room is often a setting, so start with the thermostat, which belongs on heat, not cool or off. Replace a clogged filter, and since your panel holds a breaker for the unit outside and one for the indoor side, reset any that tripped. Clear snow and leaves from the outdoor unit, and expect defrost to look odd: it puffs steam, frosts lightly and rests its fan a few minutes. When heat returns after that, cancel the visit. Grinding outside, an aux heat light that won’t go out, or ice that stays all day means book us, and we test and price it first.',
      },
      {
        title: 'Repair or Replace Your Heat Pump in Kenwood?',
        body: 'Let the outdoor unit’s label decide, not the year the house went up. A worn capacitor or fan motor on a unit with plenty of life left gets repaired. The hard call comes with a refrigerant leak or a compressor that won’t start, and on an older unit we write up the repair and the replacement as two prices for you to weigh. If you own a condo, ask the association who owns the outside unit before anyone replaces it. Duke Energy Ohio delivers Kenwood’s power, and the bill is often where a heat pump losing ground shows up first, as a winter total bigger than last year’s.',
      },
    ],
    whyTitle: 'Why Kenwood Homeowners Call Us',
    whyParagraph:
      'Kenwood mixes dual fuel houses with all-electric condos and apartments, and we repair both kinds of system, so one call covers either. Our technicians are licensed, insured, background-checked and drug-tested, and we make it right, or you don’t pay.',
    sharedFaqs: [
      {
        q: 'What will a heat pump repair cost in Kenwood?',
        a: 'The bill tracks the part. Swapping a contactor or defrost sensor takes little time, while finding a refrigerant leak or changing a compressor takes much more. Our technician tests, writes up one flat figure, and waits for your go-ahead. Saturday and Sunday calls carry no overtime.',
      },
      {
        q: 'Should I fix or replace my Kenwood heat pump?',
        a: 'A young unit with one broken part is worth fixing. An older one with a dead compressor, or refrigerant that keeps escaping, deserves a side-by-side look at the two prices we give you. Financing is available if you replace, and we won’t talk you into a new system when a repair will do.',
      },
      {
        q: 'Why does my Kenwood heat pump blow cool air?',
        a: 'Heat pumps run long and steady at a lower air temperature than a gas furnace, which heats in short hot bursts, so the vent can feel cool even though nothing is wrong. Cold air together with an iced-up or idle outdoor unit is different, because that combination means a fault we need to track down.',
      },
    ],
  },
};
