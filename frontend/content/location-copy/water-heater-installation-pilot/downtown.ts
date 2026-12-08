import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const downtown: LocationServiceCopy = {
  localParagraph:
    'Downtown, a new water heater is usually booked by a building manager or a condo owner rather than a tenant. Census figures show 87.3% of homes here are rented and 71.6% are in buildings of 50 or more units, where most apartments have their own closet heater and the building controls access, elevators and water shutoffs, so the install gets planned around those rules. Prewar buildings and towers finished since 2010 make for very different installs, and in either one the tank may not need replacing at all: when a single element or thermostat is the fault, we tell you before pricing a tank.',
  emergencyParagraph:
    'High-rise leaks spread fast, so close the tank’s cold supply valve, switch off the breaker or gas valve, and alert the manager. If you smell gas, leave, touch nothing electrical, relight nothing, and call the gas company once you’re outside. If the carbon monoxide alarm sounds, get everyone out. Babies, elderly residents and anyone ill need hot water restored first, and most calls get a same-day replacement, weekends included.',
  commonIntro:
    'In Downtown Cincinnati, most heaters sit in closets inside apartments and condos. These signs mean one is due for replacement:',
  localFaqs: [
    {
      q: 'I rent downtown. Can I hire you directly for a new water heater?',
      a: 'Not directly. Send a written report to building management. Ohio’s ORC 5321.04 makes landlords responsible for keeping a supplied water heater safe and working and for providing reasonable hot water. We install water heaters, not leases, and our customer is the owner or manager who books the work.',
    },
    {
      q: 'I own a condo in Downtown Cincinnati. What does the building need to do?',
      a: 'Usually reserve a time, give access to the water shutoff for your unit or riser, and share its rules on elevators and contractors. We coordinate with the manager so the old tank comes out and the new one goes in during the same visit, and the carry is already in the quote.',
    },
  ],
  overrides: {
    ctaLine: 'Replacement water heaters for condos and apartments in Downtown Cincinnati',
    band1Heading: 'Signs an Apartment or Condo in Downtown Cincinnati Needs a New Water Heater',
    commonSituations: [
      'A closet tank leaking out into the corridor or down into the unit below',
      'An electric heater with replacement elements that still delivers lukewarm water',
      'A condo heater original to the unit with rust forming at its fittings',
      'Two residents in one unit running the hot water out every morning',
    ],
    proseSections: [
      {
        title: 'Benefits of a New Water Heater for Homes in Downtown Cincinnati',
        body: 'For a condo or apartment downtown, a new heater mainly lowers the odds of water running into a neighbor’s ceiling. Fresh shutoff and relief valves, new supply connections and a drain pan beneath the tank all work toward that. Recovery is faster and the temperature stays put, which counts when two people share one bathroom before work. In the older buildings, any gas unit gets its venting checked. Capacity is matched to the residents, within the limits of the closet, and we confirm the new tank clears the doorway before it’s ordered.',
      },
      {
        title: 'Choosing the Right New Water Heater in Downtown Cincinnati',
        body: 'Start with occupants and bathrooms, then fit the answer into the closet, because space is the real limit in most units here. Keep the fuel the unit already uses, since piping new gas through a tower is rarely worth the trouble, though tankless suits some condos and we’ll tell you whether yours qualifies. Before quoting, we check the electrical circuit, or the vent and gas supply. The City of Cincinnati Department of Buildings & Inspections issues the permit and we file for it, and on install day the old tank goes out with us, by service elevator where one exists.',
      },
      {
        title: 'Financing a New Water Heater in Downtown Cincinnati',
        body: 'Condo owners can finance a replacement heater, with an instant credit decision and no prepayment penalty. You approve one flat-rate price before work begins, so a dead tank gets swapped without waiting on the next paycheck. Owners and managers handling several units can put them all on a single schedule using the same financing, which keeps tenants from calling one by one.',
      },
    ],
    whyTitle: 'Why Condo Owners and Managers in Downtown Cincinnati Choose Us for Water Heater Installation',
    whyParagraph:
      'Building rules, freight elevators and closets with an inch to spare are routine downtown. Technicians are licensed, insured, background-checked and drug-tested, the price is flat and approved first, and we make it right, or you don’t pay.',
    sharedFaqs: [
      {
        q: 'How is a downtown water heater replacement priced?',
        a: 'As one flat rate, quoted before work and approved by the owner. Tank type and fuel form the base; venting and access do the rest. A closet many floors up, with booked elevator time, takes more planning than a ground-floor unit. Weekend rates match weekday rates.',
      },
      {
        q: 'Repair or replace the water heater in my condo?',
        a: 'Repair it when it’s still fairly new and one part, such as an element or thermostat, has failed. Replace it when the tank body leaks, the hot water looks rusty, repairs keep repeating, or more people live there than it was sized for. We give you both prices.',
      },
      {
        q: 'How big a water heater fits an apartment downtown?',
        a: 'One or two people sharing a bathroom need far less than a family with two baths, and the closet sets a ceiling on what fits. We size from who lives there and when they use hot water, then check the tank clears the door.',
      },
    ],
  },
};
