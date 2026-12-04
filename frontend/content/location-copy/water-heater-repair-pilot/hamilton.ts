import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const hamilton: LocationServiceCopy = {
  localParagraph:
    'Hamilton is an older city, and its water heaters show it. Census figures put the median year built at 1956, with 27.4% of homes from before 1940, so many tanks sit in basements with old flues and shutoff valves that stick. Nearly half the homes are rented, often with one tank per unit. One local difference is the utility, since the city runs its own gas and electric service, not Duke Energy. We find the fault, explain it, and you approve the price before we start.',
  emergencyParagraph:
    'If a Hamilton basement tank is leaking, turn off the cold supply valve, then close the gas cock or kill the breaker. If you smell gas, leave without flipping anything and ring the city’s gas utility from the sidewalk, and if a carbon monoxide alarm sounds, everyone goes outside. Infants, older neighbors and sick residents suffer first without hot water, so most calls are same day, weekends too.',
  commonIntro:
    'Hamilton water heater calls come from pre-war basements, 1950s houses and apartments across the city. These come up most:',
  localFaqs: [
    {
      q: 'Do I need a permit to replace a water heater in Hamilton?',
      a: 'Yes. The City of Hamilton lists water heater replacements among the jobs that need a permit, and only a contractor registered with the city can pull it. We handle the permit and the inspection. In a historic area such as German Village or Dayton Lane, we check with the city first if the vent changes outside.',
    },
    {
      q: 'My Hamilton landlord won’t fix the water heater. What can I do?',
      a: 'Write it down and send it, keeping a copy. Ohio Revised Code 5321.04 holds landlords to keeping the plumbing fixtures and appliances they supply in safe working shape, with reasonable hot water. Where a building in Hamilton runs every unit off one large tank, management schedules the work. We fix water heaters, not leases.',
    },
  ],
  overrides: {
    ctaLine: 'Water heater repair for Hamilton homes and rentals',
    band1Heading: 'Common Water Heater Problems in Hamilton Homes and Apartments',
    commonSituations: [
      'Flaking rust on the flue pipe above a German Village basement tank',
      'An old gate valve that refuses to close while the tank floods the floor',
      'An apartment unit with no hot water while the neighbors have plenty',
      'A worn thermocouple on a gas heater fed by the city’s own gas lines',
    ],
    proseSections: [
      {
        title: 'Signs Your Water Heater Needs Repair, and When It Doesn’t',
        body: 'Residents in Hamilton can clear a few causes themselves. A tank drained by a string of showers is empty, not broken, and reheats on its own, while a dial bumped toward low gives tepid water. Electric heaters go cold when their breaker trips. On gas, check that the supply handle lines up with the pipe, and relight a pilot by the printed steps only with no odor of gas. Renters should report it and keep the panels shut. If hot water returns, that’s the end of it. A pool under the tank, rotten-egg smelling hot water, or a relief valve that won’t stop venting means a visit, where we test, explain, quote, then retest after the repair.',
      },
      {
        title: 'Repair or Replace Your Water Heater in Hamilton?',
        body: 'A house in Hamilton from the 1920s says nothing about the tank in its basement; the rating plate does, and many old homes in the city run a fairly young heater. On a heater like that, thermocouples, gas controls, elements, thermostats, relief valves and anode rods are parts we change. When the inner tank leaks, the heater is finished. Either way you get a price for each path and decide. In old basements, the flue connector or an old gate valve often needs replacing too, and the quote says so. The City of Hamilton requires a permit for water heater replacements, so we pull it before the old tank is disconnected.',
      },
    ],
    whyTitle: 'Why Hamilton Homeowners and Landlords Call Us',
    whyParagraph:
      'Hamilton mixes pre-war houses with apartments and rentals, and we work for owners and landlords alike. Technicians are licensed and background-checked, and the flat price is approved before any work starts.',
    sharedFaqs: [
      {
        q: 'How much does water heater repair cost in Hamilton?',
        a: 'Repair prices in Hamilton come from what we find, meaning the failed part and whether the heater is gas or electric. A thermocouple is a short job next to a gas control, and a cramped pre-war basement can stretch either one. You approve one flat amount before work, and weekends carry the weekday rate.',
      },
      {
        q: 'Should I repair or replace my Hamilton water heater?',
        a: 'Repair it if the tank is dry and a single part failed, since the rest of the heater still has life in it. Replace it if the tank body leaks, because a leaking tank can’t be patched. In an older Hamilton house, we also check whether the shutoff valve still turns, since a stuck valve adds work to either job. We quote repair and replacement side by side so you can compare them.',
      },
      {
        q: 'Why does my Hamilton hot water run out, or stop coming?',
        a: 'In older Hamilton tanks, a thick sediment layer or a cracked dip tube shortens every shower. Electric units do the same when the lower element burns out. Taps with no hot water at all usually lead us to the pilot, the thermocouple or a tripped breaker.',
      },
    ],
  },
};
