import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const fortMitchell: LocationServiceCopy = {
  localParagraph:
    'A typical heating call in Fort Mitchell is a gas furnace in a house built between the 1940s and the 1970s, and Census figures say that era covers more than half the city. A furnace in a house that age is almost never the original, so we go by the furnace’s own date, not the house’s. Electric heat runs in 36.8% of homes, which brings electric furnaces and heat pumps into the mix, especially in apartments. Whatever the equipment, we test, track down the fault and quote the repair before we touch it.',
  emergencyParagraph:
    'Heat failures land hardest on babies, elderly relatives and anyone ill in the house. NOAA records at CVG log roughly 100 nights a year where the low reaches 32 degrees, and on those nights an unheated house also invites frozen pipes. Calls in Fort Mitchell for gas furnaces, electric furnaces and heat pumps usually get a same-day visit, weekends included.',
  commonIntro:
    'Fort Mitchell is a mix of mid-century houses and apartment buildings, mostly on gas heat with plenty of electric. These are the furnace calls we get most:',
  localFaqs: [
    {
      q: 'Does replacing a Fort Mitchell furnace require a permit?',
      a: 'Yes, Kentucky wants a permit whenever a furnace is replaced. Fort Mitchell’s comes through Planning and Development Services of Kenton County, listed by the state as the city’s HVAC inspector. We get it filed ahead of install day. Fixing the furnace you own now requires no permit.',
    },
    {
      q: 'Does a Fort Mitchell historic district limit furnace work?',
      a: 'Not for a repair. Districts such as Beechwood and Fort Mitchell Heights are on the National Register, and that listing on its own doesn’t restrict work on private homes. The furnace sits indoors anyway. If a replacement needs a new vent through a front wall, we ask the city first.',
    },
  ],
  overrides: {
    ctaLine: 'Fort Mitchell furnace repair for houses and apartments',
    band1Heading: 'Common Furnace Problems in Fort Mitchell Homes',
    commonSituations: [
      'A gas furnace under a 1950s house that fires, runs a minute and cuts out',
      'Electric heat in a Fort Mitchell apartment that trips the breaker again and again',
      'A heat pump stuck on emergency heat through a cold snap',
      'A basement blower that squeals or rattles on every start',
    ],
    proseSections: [
      {
        title: 'Signs Your Furnace Needs Repair, and When It Doesn’t',
        body: 'Go through the easy list before calling. Make sure the thermostat is set to heat and has fresh batteries, the furnace switch is flipped up, the breaker is reset, the filter is replaced if dusty, and the furnace door is pushed snug, because a loose door can keep the burner from firing. If that fixes it, save the service call. Tenants in Fort Mitchell should let the landlord know first, since owners usually decide on repairs; leases aren’t our department, furnaces are. A gas odor means getting out with switches untouched and ringing the gas utility from the sidewalk, and if the carbon monoxide alarm sounds, clear the house of people first.',
      },
      {
        title: 'Repair or Replace Your Furnace in Fort Mitchell?',
        body: 'The furnace’s own date matters, not the deed’s. A 1960 ranch in Fort Mitchell might be onto its third furnace, and when that unit is fairly young, a worn igniter, bad pressure switch or failed blower motor deserves the money. A cracked heat exchanger ends that discussion: carbon monoxide can seep from the crack into bedrooms and living rooms, so the furnace gets switched off and we price a replacement, permit filing included. Homes on electric heat give a different warning, where a Duke Energy Kentucky statement climbing while the weather holds steady usually means backup heat kicks on too often.',
      },
    ],
    whyTitle: 'Why Fort Mitchell Homeowners and Landlords Call Us for Heating',
    whyParagraph:
      'Fort Mitchell owners and landlords get the problem explained without jargon, then a flat-rate number to sign off on. Every tech is licensed, insured, background-checked and drug-tested. If the fix fails you, we make it right or you owe nothing.',
    sharedFaqs: [
      {
        q: 'What does furnace repair cost in Fort Mitchell?',
        a: 'It turns on the part, and testing tells us which one failed. Swapping an igniter is quick, while a failed blower motor or heat pump fault takes longer. Either way the flat price arrives before work starts, and a Saturday night call is priced like a Wednesday afternoon.',
      },
      {
        q: 'Is my Fort Mitchell furnace worth repairing?',
        a: 'Most of the time, yes, provided one component quit and the heat exchanger has no cracks. Judge it by the unit’s own nameplate rather than the house’s construction date. A cracked exchanger, or an aging furnace racking up service calls, earns a replacement quote set beside the repair quote for an easy comparison.',
      },
      {
        q: 'Why is my Fort Mitchell furnace blowing cold air?',
        a: 'Start with the thermostat: it should be on heat, with the fan on auto instead of on, since a fan set to on keeps moving room air between cycles. If that’s right, a dust-choked filter is the next suspect, because it lets a gas furnace run hot until its limit switch cuts the flame while the blower carries on circulating room air. With a heat pump, a sticking reversing valve or low refrigerant is the usual cause.',
      },
    ],
  },
};
