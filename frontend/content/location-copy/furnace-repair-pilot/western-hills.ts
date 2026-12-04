import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const westernHills: LocationServiceCopy = {
  localParagraph:
    'Western Hills isn’t one town, so the first thing we sort out is whether your address is in Cincinnati, Cheviot or Green Township. The furnace work is much the same in all of them. Census figures for ZIP 45211 show 60.0% of homes heating with gas and 37.1% with electricity, mostly in houses built from the 1940s through the 1960s. That means gas furnaces in basements, plus a fair number of electric furnaces and heat pumps. We diagnose it and give you a price before the work.',
  emergencyParagraph:
    'January lows at CVG average about 23 degrees, by NOAA records, and a house in Western Hills without heat loses warmth fast on a winter night. Babies, older relatives and anyone ill feel it first, and as the house cools, its pipes can freeze too. We repair gas and electric heat, heat pumps included, same day on most calls, weekends included.',
  commonIntro:
    'Most Western Hills heating calls are gas furnaces in mid-century houses, with electric systems close behind. These are the most common:',
  localFaqs: [
    {
      q: 'Does the city’s 70-degree heat rule cover my Western Hills rental?',
      a: 'Only if the address is inside Cincinnati and tenants don’t control their own heat. In that case the unit must stay at 70 degrees inside once outdoor temperatures stay under 60 for 24 hours. Rentals in Cheviot and Green Township fall under Ohio law instead, which requires reasonable heat. The lease question sits between landlord and tenant; our part is fixing the furnace so the heat comes back.',
    },
    {
      q: 'Who issues the permit to replace a furnace in Western Hills?',
      a: 'It depends on the address. Inside Cincinnati it’s the city’s Department of Buildings & Inspections. Cheviot and Green Township use different offices, so we confirm which one covers your street before a replacement is scheduled. We handle the permit either way, so you don’t need to call anyone.',
    },
  ],
  overrides: {
    ctaLine: 'Furnace repair for Western Hills homes on both sides of the city line',
    band1Heading: 'Common Furnace Problems in Western Hills Homes',
    commonSituations: [
      'A 1950s basement furnace whose burners light and then drop out',
      'An electric furnace tripping its breaker on the coldest nights',
      'A heat pump that blows cool air and leans on backup heat',
      'A furnace that starts and stops every few minutes',
    ],
    proseSections: [
      {
        title: 'Signs Your Furnace Needs Repair, and When It Doesn’t',
        body: 'Check that the thermostat says heat and has fresh batteries, the switch by the furnace is on, the breaker hasn’t tripped and the filter isn’t clogged. Then push the furnace panel shut, because a loose one keeps many units off. If the heat comes back after that, there is no visit to pay for. Call us when the burners light and drop out, or the blower pushes air with no warmth in it. If you smell gas, leave light switches and the burner alone, walk outside and call the gas company, and when the carbon monoxide alarm sounds, everyone leaves first. Our technician finds the cause, gets your approval on the price, then tests.',
      },
      {
        title: 'Repair or Replace Your Furnace in Western Hills?',
        body: 'Look at the furnace, not the year on the house. Plenty of 1950s houses in Western Hills have furnaces only a few winters old, and those should be repaired when an igniter or inducer motor fails. A cracked heat exchanger changes the answer, because it can let carbon monoxide into the living space; we’d shut that furnace off and talk about replacing it, not patch it. Electric heat has its own warning sign, a bill that jumps without a colder month behind it, which often means backup heat is doing the work. When it’s a close call, we price repair and replacement side by side.',
      },
    ],
    whyTitle: 'Why Western Hills Homeowners Call Us',
    whyParagraph:
      'We sort out whether your address in Western Hills falls in Cincinnati, Cheviot or Green Township, so the right rules apply to the job. Technicians are licensed and drug-tested, and you approve a flat price before anything is touched.',
    sharedFaqs: [
      {
        q: 'What does furnace repair cost in Western Hills?',
        a: 'That depends on what we find, so no honest price comes before diagnosis. A gas furnace that needs a new igniter is a smaller bill than an electric furnace with a burned element and a bad sequencer. You approve one flat price first, and calls on nights or weekends cost no extra.',
      },
      {
        q: 'Is my older Western Hills furnace worth repairing?',
        a: 'Often, yes. If the heat exchanger is intact and one part failed, a repair makes sense no matter how old the house is. A cracked heat exchanger is a carbon monoxide risk, so that furnace should be replaced. When it’s close, we give you both figures to compare.',
      },
      {
        q: 'Why is my Western Hills furnace blowing cold air?',
        a: 'Set the thermostat to heat, not fan, and check the filter. A gas furnace blowing cold has usually failed to light, often from a dirty flame sensor. A heat pump can blow cool for a few minutes while it defrosts, which is normal. Steady cold air from either one needs a technician.',
      },
    ],
  },
};
