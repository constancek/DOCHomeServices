import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const delhiHills: LocationServiceCopy = {
  localParagraph:
    'Delhi Hills splits almost evenly on heating fuel, so we see plenty of all-electric heat pump homes alongside gas furnaces. Census figures show 48.5% of homes heat with electricity and 48.1% with gas, and the electric count also takes in electric furnaces and baseboard. Nearly every home is a single-family house, most built between 1960 and 1979, which means the heat pump is often a replacement on ducts and line sets from decades ago. We check both units, find the fault and quote it before starting.',
  emergencyParagraph:
    'Delhi Hills gets the same winters as CVG, where NOAA normals record roughly 100 freezing nights a year, and in a house with no gas line, a dead heat pump plus failed backup strips leaves no heat source at all on those nights. That lands hardest on infants, grandparents and anyone who is unwell, so most calls get a same-day visit, Saturdays and Sundays too.',
  commonIntro:
    'Delhi Hills heat pump calls mostly come from 1960s and 1970s houses on the bluff, many of them heated by electricity alone. These four come up most:',
  localFaqs: [
    {
      q: 'Does a heat pump replacement in Delhi Hills need a permit?',
      a: 'A full replacement can need one, and Delhi Township reviews zoning separately from building approval. You don’t have to sort that out yourself: we handle the permit as part of the replacement. A repair to the heat pump you already have, such as a new fan motor or contactor, is priced and finished on the visit.',
    },
    {
      q: 'My Delhi Hills house has no gas. What happens if the heat pump fails?',
      a: 'The backup heat strips in the air handler should carry the house until we arrive. If the auxiliary heat light is on, the strips are working and the heat pump probably isn’t. If you get no heat at all, check both breakers, then call us. We repair the heat pump and the strips.',
    },
  ],
  overrides: {
    ctaLine: 'Delhi Hills heat pump repair for all-electric and gas homes',
    band1Heading: 'Common Heat Pump Problems in Delhi Hills Homes',
    commonSituations: [
      'An all-electric 1970s house running on backup strips because the heat pump stopped',
      'An outdoor unit on a sloped back lot that ices over and won’t defrost',
      'A heat pump installed on original 1960s ductwork that can’t warm the far bedrooms',
      'A system stuck in cooling mode after the first hard frost',
    ],
    proseSections: [
      {
        title: 'Signs Your Heat Pump Needs Repair, and When It Doesn’t',
        body: 'A few no-heat problems need nothing from us. Put the thermostat on heat, because cool or off won’t warm anything, and swap a filter that has gone gray. Look at the panel for the outdoor unit breaker and the air handler breaker, since a heat pump has both, and pull back drifted snow or leaves from the outdoor unit. Steam, a dusting of frost and the fan stopping briefly all happen in a defrost cycle and aren’t a fault. If that clears it up, save the call. Call us when the ice stays, auxiliary heat runs constantly, or the outdoor fan grinds, and we diagnose, explain, price for your approval and test.',
      },
      {
        title: 'Repair or Replace Your Heat Pump in Delhi Hills?',
        body: 'Check the heat pump’s age before the house’s. Plenty of homes in Delhi Hills from 1972 now carry an outdoor unit only a few years old, and if its capacitor or defrost board fails, we fix it. Refrigerant leaks and compressor failures are the tougher calls, so on an older system you get a repair figure and a replacement figure together, with financing available if you replace. All-electric homes give an early warning on the electric bill, which jumps in an ordinary January once the backup strips take over the heating.',
      },
    ],
    whyTitle: 'Why Delhi Hills Homeowners Call Us',
    whyParagraph:
      'Close to half the homes in Delhi Hills heat with electricity, so heat pump repair is regular work for us here. Our technicians are licensed, insured and drug-tested, and the flat-rate price is yours to approve first.',
    sharedFaqs: [
      {
        q: 'What will heat pump repair cost in Delhi Hills?',
        a: 'We can’t price it until we know what broke, so diagnosis comes first. A new contactor or capacitor goes in fast. Finding a refrigerant leak, sealing it and recharging takes more of the day. You approve one flat-rate figure before we start, and a weekend visit carries no overtime fee.',
      },
      {
        q: 'Is my Delhi Hills heat pump worth fixing?',
        a: 'If it’s fairly young and one part failed, almost always. The label on the outdoor unit gives the install date, which matters more than when the house was built. A failed compressor or a repeat leak on an older unit tilts toward replacement, and we show you both prices.',
      },
      {
        q: 'Why does my Delhi Hills heat pump blow cool air in winter?',
        a: 'Heat pump air leaves the vents warmer than the room but cooler than furnace air, so lukewarm is normal. Cold air is not, especially with the outdoor unit iced up or silent. A system blowing cold with the thermostat on heat may have a stuck reversing valve.',
      },
    ],
  },
};
