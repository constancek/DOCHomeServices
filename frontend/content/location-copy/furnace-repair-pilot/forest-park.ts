import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const forestPark: LocationServiceCopy = {
  localParagraph:
    'Furnace repair in Forest Park covers houses and apartments on gas and electric heat alike. Census figures put 52.8% of homes on gas and 46.2% on electricity, and most houses went up in the 1960s and 1970s, so plenty of the heat here comes from a second or third furnace in a house designed around the first. With 45.2% of households renting, a landlord often decides on repairs. Whoever makes that call, we pin down the fault, then hand you a price to approve before any work.',
  emergencyParagraph:
    'NOAA records at CVG show about 100 nights a year at 32 degrees or lower. A house or apartment in Forest Park without heat on one of those nights chills fast, which is hard on babies, elderly neighbors and anyone getting over an illness, and pipes in the coldest rooms are exposed. We repair gas and electric furnaces, usually the same day, weekends included.',
  commonIntro:
    'Forest Park heating calls come from 1960s and 1970s houses and from apartment buildings, on gas and electric heat alike. The usual ones:',
  localFaqs: [
    {
      q: 'Does Forest Park require a permit to replace a furnace?',
      a: 'Yes. The city’s Building Department lists new or replacement furnaces among the work that needs a permit, with a separate HVAC application, and it inspects the installation. That’s the City of Forest Park, not Hamilton County. We file the application as part of the job.',
    },
    {
      q: 'Renting in Forest Park and the heat quit: what now?',
      a: 'Notify your landlord or management office straight away. Under Ohio’s ORC 5321.04, landlords must keep the heating they supply safe and in working order, and in a managed complex management books the repair, so a tenant can’t hire us directly. Owners and managers are welcome to call, and once they do, we handle the furnace while lease questions stay between you and them.',
    },
  ],
  overrides: {
    ctaLine: 'Forest Park furnace repair for owners and landlords',
    band1Heading: 'Common Furnace Problems in Forest Park Homes and Apartments',
    commonSituations: [
      'A 1970s gas furnace that tries to light, fails, and locks itself out',
      'A tenant’s electric furnace that keeps tripping the apartment breaker',
      'Condensate backing up and shutting down a high-efficiency gas furnace',
      'An old thermostat that no longer tells a replacement furnace to start',
    ],
    proseSections: [
      {
        title: 'Signs Your Furnace Needs Repair, and When It Doesn’t',
        body: 'Plenty of no-start furnaces in Forest Park come back without a visit. Switch the thermostat to heat with new batteries, then look at the furnace’s own switch and its breaker. A dust-choked filter makes many furnaces overheat and shut down, so swap it, and seat the blower door too, since most models stay off while it’s loose. If warm air returns, you don’t need us. Gas and carbon monoxide end the troubleshooting at once: any smell of gas means hands off the switches and no relighting, so get out and phone the gas company from the lot or yard, and when the carbon monoxide alarm sounds, everybody leaves first. Past those checks, we test the furnace and quote the fix for your okay.',
      },
      {
        title: 'Repair or Replace Your Furnace in Forest Park?',
        body: 'Go by the furnace’s age, not the subdivision’s. Many houses in Forest Park from the 1960s now run their second or third furnace, and a newer one with a failed inducer motor or pressure switch deserves a repair. An older unit with a cracked heat exchanger doesn’t: the crack can leak carbon monoxide, so we shut it off and show you why. Electric furnaces wear differently, and a burned element is usually a fair fix. The bills can hint at age as well, since a heating bill that climbs in mild weather often means the system runs longer to do the same work. If replacement wins, the permit is ours to handle.',
      },
    ],
    whyTitle: 'Why Forest Park Homeowners and Landlords Call Us for Furnace Repair',
    whyParagraph:
      'Forest Park splits between owners and renters, gas and electric, so we explain each repair to whoever pays for it. Technicians are licensed and background-checked, and the price you approve is the price you pay.',
    sharedFaqs: [
      {
        q: 'How much does furnace repair cost in Forest Park?',
        a: 'We test first, because the fault sets the price. Clearing a clogged condensate drain is a quick job; a failed control board costs more. A flat-rate price comes to you for approval before work starts, and nights or weekends add no overtime. If the filter was the whole problem, we’ll tell you that.',
      },
      {
        q: 'Is my Forest Park furnace worth repairing?',
        a: 'Usually, if a single part failed and the heat exchanger holds up. A cracked heat exchanger is a carbon monoxide hazard, and then we recommend replacing. In a 1960s or 1970s house the furnace is often decades newer than the walls, so its own age is what counts. We put both quotes next to each other.',
      },
      {
        q: 'Why is my Forest Park furnace blowing cold air?',
        a: 'Make sure the thermostat reads heat with the fan on auto, then pull the filter. On a high-efficiency gas furnace, a blocked condensate drain stops the burners while air keeps moving. On electric heat, look to a tripped breaker or a burned element. A furnace that shuts down again and again needs a technician.',
      },
    ],
  },
};
