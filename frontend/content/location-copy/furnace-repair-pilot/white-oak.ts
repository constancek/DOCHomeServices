import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const whiteOak: LocationServiceCopy = {
  localParagraph:
    'Furnaces in White Oak are mostly gas, and many sit in the basements of houses put up between the 1940s and 1970s. Census figures put 66.8% of homes on gas heat and most of the rest on electric. Half the homes here were built before 1968, so the furnace is rarely the original, but the ducts and chimney flue it connects to may be. That mismatch is part of every repair: we look at how the newer furnace fits that older venting as well as the part that failed, and you get the price before any work starts.',
  emergencyParagraph:
    'January nights in Cincinnati drop to about 23 degrees on average, per NOAA normals at CVG, and an older house gives up its heat fast at that temperature. Get infants, older family members and anyone who is sick somewhere warm first. We repair gas and electric furnaces, with same-day service on most calls, Saturdays and Sundays included.',
  commonIntro:
    'Most White Oak heating calls are gas furnaces in mid-century basements, plus electric furnaces in the homes without gas. These come up most:',
  localFaqs: [
    {
      q: 'Who issues the permit to replace a furnace in White Oak?',
      a: 'That depends on the address. White Oak is unincorporated and split between Green and Colerain townships, and on the Colerain side a township zoning certificate goes in with the county application. Rather than guess at the office for your street, we handle the permit before any new furnace goes in.',
    },
    {
      q: 'I rent in White Oak. Who pays to fix the furnace?',
      a: 'Usually the landlord, when the furnace came with the rental. Ohio law, ORC 5321.04, requires landlords to keep the heating equipment they supply in good and safe working order and to supply reasonable heat. Report the problem in writing and keep a copy. We fix furnaces, not leases.',
    },
  ],
  overrides: {
    ctaLine: 'White Oak furnace repair for gas and electric homes',
    band1Heading: 'Common Furnace Problems in White Oak Homes',
    commonSituations: [
      'A replacement furnace venting poorly into an older chimney flue',
      'A gas furnace short-cycling because a clogged filter is overheating it',
      'Back bedrooms at the end of a long duct run that never warm up',
      'An electric furnace tripping its breaker on the first cold night',
    ],
    proseSections: [
      {
        title: 'Signs Your Furnace Needs Repair, and When It Doesn’t',
        body: 'If you smell gas, skip all of this: leave, don’t touch switches, and call the gas company from outside. Otherwise, run through the basics. The thermostat should be on heat with fresh batteries, and the power switch near the furnace and its breaker should both be on. Replace the filter if you can’t see light through it, and seat the front panel, since a loose door holds a safety switch open. If the heat comes back on after that, you can skip the visit. If it doesn’t, or the burners won’t light, a burning smell lingers or the blower won’t stop, call us. We find the cause, quote it, repair it and test the heat.',
      },
      {
        title: 'Repair or Replace Your Furnace in White Oak?',
        body: 'Judge the furnace by its own age and condition. A White Oak house from the 1950s may be on its third furnace, so the house tells you little. A new igniter, pressure switch or blower motor is a fair repair on a furnace that’s otherwise sound. A cracked heat exchanger can let carbon monoxide into the living space, so that furnace stays off until it’s replaced. If repairs come every winter, the money is better spent on new equipment, and we take care of the permit. On electric heat, your Duke Energy Ohio bill gives early warning, because a furnace with a weak element runs longer to keep up.',
      },
    ],
    whyTitle: 'Why White Oak Homeowners and Landlords Call Us',
    whyParagraph:
      'White Oak owners and landlords get a straight diagnosis and one flat price before work starts, with no overtime fees. We’ve been family owned since 1993, and our licensed technicians all pass background checks and drug tests.',
    sharedFaqs: [
      {
        q: 'What does furnace repair cost in White Oak?',
        a: 'It depends on the part, so we test first. Cleaning a flame sensor is quick, while a new blower motor or circuit board costs more. You see a single flat-rate figure and say yes before we start, and an evening or weekend visit carries no extra charge.',
      },
      {
        q: 'Is my White Oak furnace worth repairing?',
        a: 'If one part failed and the heat exchanger checks out, usually yes. If the heat exchanger is cracked, no, because carbon monoxide can reach the house. Between those, look at how often it has broken down lately. We give you a repair price and a replacement price together.',
      },
      {
        q: 'Why is my White Oak furnace running but the air is cold?',
        a: 'Start with the thermostat, because a fan left on there moves unheated air, so set it to auto. A badly clogged filter is the next suspect, since it can trip the high-limit switch and shut the burners off while the blower keeps going. If neither of those is it, the igniter or flame sensor is a likely cause, and that’s our job.',
      },
    ],
  },
};
