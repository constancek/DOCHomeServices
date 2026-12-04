import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const wintonHills: LocationServiceCopy = {
  localParagraph:
    'Census figures count 97.0% of homes in Winton Hills as rented, and CMHA owns most of them at Winton Terrace and Findlater Gardens, where tenants go through the housing authority’s work orders. The new heaters we install here are for private owners: two-family houses and small apartment buildings, usually with a tank per unit in a basement or a utility closet. A pilot that went out or a failed element may only need a repair, and we’ll say so. Owners approve the price before work.',
  emergencyParagraph:
    'If the tank is leaking, turn off the cold-water valve on top, then the gas valve or breaker. If you smell gas, get outside, don’t flip switches or relight anything, and call the gas company from the street. When a carbon monoxide alarm sounds, everybody gets out first. Babies, older relatives and ill tenants can’t wait for hot water, so private owners get same-day replacement on most calls, weekends included.',
  commonIntro:
    'For private owners in Winton Hills, these are the signs a unit’s tank should be replaced rather than patched again:',
  localFaqs: [
    {
      q: 'My apartment is CMHA housing. Can I book a new water heater with you?',
      a: 'No. In CMHA housing, the authority or its property manager handles water heaters, so submit a work order and say whether water is on the floor. If it is, closing the cold valve on top of the tank slows the leak while you wait. Don’t open the burner cover or the electrical panel.',
    },
    {
      q: 'I own a rental in Winton Hills. What does Ohio law say about the water heater?',
      a: 'Two parts of ORC 5321.04 apply: (A)(4), keeping supplied appliances in good and safe working order, and (A)(6), supplying running water and reasonable amounts of hot water. Ask tenants to put a failing heater in writing so there’s a record. We install water heaters, not leases; you approve each unit’s price first.',
    },
  ],
  overrides: {
    ctaLine: 'New water heaters for private rentals in Winton Hills',
    band1Heading: 'Signs an Apartment or Home in Winton Hills Needs a New Water Heater',
    commonSituations: [
      'A tank in a rental basement leaking from its body, not a fitting',
      'Tenants on the third repair call for the same heater this year',
      'An electric closet heater that can’t keep up since a larger family moved in',
      'Rusty hot water at every tap in one unit of a double',
    ],
    proseSections: [
      {
        title: 'Benefits of a New Water Heater for Homes in Winton Hills',
        body: 'For owners of rentals in Winton Hills, a new heater mostly buys quiet, in the form of fewer tenant calls. Hot water comes back fast between showers and holds steady for the people living there. The install swaps out the shutoff and relief valves, the water lines at the tank and, on gas units, the vent connector, so the next failure isn’t an original fitting. A sound tank also cuts the odds of water running into the unit below or soaking a closet wall. And it’s sized for whoever lives in the unit now, not a household from years back.',
      },
      {
        title: 'Choosing the Right New Water Heater in Winton Hills',
        body: 'Each heater gets sized to its own unit, based on the number of tenants, the bathrooms, and when the showers stack up. We keep the fuel the unit already has, gas or electric, once we’ve checked the gas line and vent or the electrical circuit that will feed the new tank. Replacement isn’t automatic, though: if a thermocouple or element is the only fault, we’ll repair it rather than replace the heater. Tankless is possible, though rarely sensible in a rental. Inside city limits the Department of Buildings & Inspections issues the permit; we pull it and carry the old tank out of the building when the new one is in.',
      },
      {
        title: 'Financing a New Water Heater in Winton Hills',
        body: 'Owners can finance new water heaters in Winton Hills, with an instant credit answer and nothing extra for early payoff. You sign off on the flat-rate price before work starts, so a tenant isn’t left with cold taps while the money gets sorted. A landlord replacing tanks across several units can finance the whole batch at once. CMHA tenants are on a different path and should use their work order instead.',
      },
    ],
    whyTitle: 'Why Landlords and Property Managers in Winton Hills Choose Us for Water Heater Installation',
    whyParagraph:
      'Private owners in Winton Hills get a per-unit flat price before anything is removed, a licensed and background-checked installer, and the old tank hauled away. If it isn’t right, we make it right or you don’t pay.',
    sharedFaqs: [
      {
        q: 'How do you price a new water heater for a rental in Winton Hills?',
        a: 'Per unit. Tank type, fuel, venting and how easy the heater is to reach all set the price, so a closet unit and a basement tank are quoted separately. The owner or manager approves each flat price before we start, and that’s the figure on the invoice.',
      },
      {
        q: 'Should a landlord repair or replace a water heater in Winton Hills?',
        a: 'Repair a newer unit when one part has failed. Replace the heater when the tank body leaks, the hot water comes out rusty, you’ve paid for repeat repairs, or the unit’s household has outgrown it. Tanks in one building often went in years apart, so check each label and make the call heater by heater rather than for the whole building at once.',
      },
      {
        q: 'What size water heater does a rental unit need?',
        a: 'Size it to the tenants, not the floor plan. A single person in a one-bedroom needs far less than a family sharing one bathroom before school and work. We ask how many live in the unit and when they shower, then recommend a heater that covers that busiest stretch.',
      },
    ],
  },
};
