import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const loveland: LocationServiceCopy = {
  localParagraph:
    'Most furnaces we repair in Loveland are in houses built since 1980, and Census figures put gas heat at 56.1% of homes, with nearly all the rest on electricity. So the job is usually a gas furnace with its original parts wearing out, or an electric furnace or heat pump in one of the city’s apartment complexes or newer houses. The city covers parts of Hamilton, Clermont and Warren counties but handles its own permits, so the county your street sits in doesn’t change who issues them. Wherever you are in town, we track down the fault and quote it before work starts.',
  emergencyParagraph:
    'NOAA normals at CVG count about 100 nights a year at or below freezing around Loveland, so in some homes a furnace that quits after dark can’t sit until morning. Babies, older relatives and anyone ill need to stay warm in the meantime, and a long outage can freeze pipes as well. Gas or electric, most Loveland furnace calls get a technician the same day.',
  commonIntro:
    'Loveland heat calls mostly involve gas furnaces in 1980s and newer houses, plus electric heat in the apartment complexes. Most frequent:',
  localFaqs: [
    {
      q: 'My address says Loveland. Does the city issue my furnace permit?',
      a: 'Only if the house is inside city limits. Much of the Loveland mailing area is Miami or Symmes Township. Inside the city, Building and Zoning at City Hall issues the permit, and its form covers furnace replacement whichever county you’re in. We confirm where your house sits and file it.',
    },
    {
      q: 'Does historic downtown Loveland affect furnace work?',
      a: 'It can. Loveland has a Historic Preservation and Planning District around downtown, and its commission reviews projects that need a building permit. A furnace repair indoors doesn’t touch that. If a replacement changes anything outside, such as a new vent, we check with the city first.',
    },
  ],
  overrides: {
    ctaLine: 'Loveland furnace repair, inside city limits and out',
    band1Heading: 'Common Furnace Problems in Loveland Homes',
    commonSituations: [
      'A 1980s or 1990s gas furnace with a failing inducer motor',
      'An apartment electric furnace that runs but barely warms',
      'A furnace near the river that sat in floodwater',
      'A high-efficiency furnace shutting down on a blocked drain',
    ],
    proseSections: [
      {
        title: 'Signs Your Furnace Needs Repair, and When It Doesn’t',
        body: 'Rule out the easy causes first. Make sure the thermostat is in heat mode with working batteries, then check the panel to see that the furnace breaker is up and the furnace’s own switch is on too. Swap a filter that’s gone gray, and seat the furnace door until it latches, since plenty of models won’t fire with it ajar. If the heat comes back, you don’t need a visit. If the unit cuts off partway through each cycle or keeps tripping its breaker, book us. With any whiff of gas, use no switch, don’t relight, walk out to the street and call the gas company, and when the CO detector sounds, clear the house first. On a repair visit we diagnose the fault, price it for your okay and test the heat.',
      },
      {
        title: 'Repair or Replace Your Furnace in Loveland?',
        body: 'Let the furnace decide, not the house. Plenty of Loveland homes date from the 1980s and 1990s, yet the furnace may have been changed since, so we read the label instead of guessing. One bad part on a healthy furnace usually means repair. A cracked heat exchanger is the exception, because it can let carbon monoxide into the rooms, so we won’t patch it. Water is another reason to hold off: if floodwater reached the furnace in a low part of town, keep it off until we’ve looked. When replacement is the answer inside city limits, Building and Zoning issues the permit. Between visits, watch for a gas bill climbing through an ordinary winter, since that often means the furnace runs long.',
      },
    ],
    whyTitle: 'Why Loveland Homeowners and Landlords Call Us',
    whyParagraph:
      'Loveland spreads houses and apartments across three counties, and we know who issues permits in each piece. Our technicians are licensed and background-checked, and nothing starts until you approve a flat-rate price.',
    sharedFaqs: [
      {
        q: 'How much is furnace repair in Loveland?',
        a: 'Testing finds the failed part, and the part sets the price. Clearing a clogged condensate drain on a high-efficiency furnace is quick work; a control board or blower motor runs higher. You approve one flat figure first, and Loveland evenings and weekends carry no overtime.',
      },
      {
        q: 'Should I fix or replace the furnace in my Loveland home?',
        a: 'Fix it when the furnace is in decent shape and a single part failed. Replace it when the heat exchanger has cracked or a big repair lands on a worn unit. You get both prices side by side to weigh. If you rent the house out, the choice has a legal side too, since Ohio’s ORC 5321.04 requires supplied heat to be kept in good and safe working order.',
      },
      {
        q: 'Why is my Loveland furnace blowing cold air?',
        a: 'Look at the thermostat setting first: it should read heat, with the fan on auto, not on. Then check the filter. Cold air while a gas furnace’s blower runs points to burners that never fired, and in Loveland that’s often an igniter or flame sensor. Renters, go to your landlord first; we fix furnaces, not leases.',
      },
    ],
  },
};
