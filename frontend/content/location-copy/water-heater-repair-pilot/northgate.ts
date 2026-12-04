import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const northgate: LocationServiceCopy = {
  localParagraph:
    'Northgate is mostly houses from the 1960s and 1970s, 54.5% of homes by Census count, and that age shapes the work. The heater is usually a later tank sitting on original shutoffs and flue pipe, so we inspect those too, not just the unit. Gas and electric tanks both turn up, and a few hundred homes are in big apartment complexes where the heater hides in a utility closet. Before anything gets opened up, you hear the cause and the cost.',
  emergencyParagraph:
    'If the tank is spilling water, close its cold inlet, then cut the gas or power. If you smell gas, everyone goes: skip the switches, leave the pilot dark, and dial the gas company outdoors, and if a carbon monoxide alarm sounds, get out first. Babies, seniors and the sick can’t go long without hot water, and most Northgate calls get a technician that day, weekends included.',
  commonIntro:
    'Northgate calls mostly involve 1960s and 1970s houses, along with some apartment closets. Watch for:',
  localFaqs: [
    {
      q: 'My Northgate apartment’s water heater is leaking. What should I do?',
      a: 'Turn the cold valve above the tank if it’s within reach, lay down towels, and notify management in writing right away. ORC 5321.04 makes Ohio landlords keep supplied appliances in good and safe working order and provide reasonable hot water. We fix water heaters, not leases; the owner or manager schedules us.',
    },
    {
      q: 'My Northgate electric water heater gives only lukewarm water. What’s wrong?',
      a: 'Usually an element or a thermostat. Most electric tanks carry two of each, and once the lower element burns out you get a little warm water that disappears fast. Look at the breaker first. If it’s on and the water stays tepid, we test both elements and both thermostats and replace whichever failed.',
    },
  ],
  overrides: {
    ctaLine: 'Northgate water heater repair for 1960s and 1970s homes',
    band1Heading: 'Common Water Heater Problems in Northgate Homes',
    commonSituations: [
      'An electric tank in a 1960s ranch putting out only tepid water',
      'A gas unit whose pilot won’t keep burning',
      'A leaking heater sitting below a shutoff that has seized solid',
      'Water spreading beneath a closet heater in a large complex',
    ],
    proseSections: [
      {
        title: 'Signs Your Water Heater Needs Repair, and When It Doesn’t',
        body: 'Check a few things before booking. Back-to-back showers can empty a tank, and it needs a while to recover. Look at the dial in case it got turned, and on an electric tank, make sure the circuit hasn’t tripped. On a gas tank, confirm the gas cock points on; if the pilot is out and the air smells fine, follow the relighting steps printed on it. Call us when water collects underneath, hot water comes out brown, the tank pops and rumbles, or the relief valve keeps letting go. We find the cause, quote it and wait for approval.',
      },
      {
        title: 'Repair or Replace Your Water Heater in Northgate?',
        body: 'Read the plate on the tank, not the year on the house, because a ranch in Northgate from 1969 may hold a much newer water heater. Thermocouples, gas controls, elements and dip tubes are all replaceable parts, but once the tank body leaks, nothing saves it, and a new heater goes in. Both prices come to you in writing, and you pick the one that suits. On a new heater we pull any permit required and inspect the old shutoff, since a seized valve is worth swapping while the water is already off.',
      },
    ],
    whyTitle: 'Why Northgate Homeowners Call Us for Water Heater Repair',
    whyParagraph:
      'Northgate keeps us busy with gas and electric heaters in 1960s and 1970s houses and in its apartments. Every technician is licensed, insured and drug-tested, and you approve the flat-rate price first.',
    sharedFaqs: [
      {
        q: 'How much does it cost to fix a water heater in Northgate?',
        a: 'That rides on which part failed and on whether the heater burns gas or runs on electricity. We test, then quote one flat rate. You approve it before work starts, and a weekend call costs the same as a weekday one, since we charge no overtime.',
      },
      {
        q: 'Is it better to repair or replace my Northgate water heater?',
        a: 'When the tank is dry and a single part has failed, repair it. A leak through the tank body means replacing it. Go by the plate on the heater rather than the age of the house, and we’ll price each option so you can choose.',
      },
      {
        q: 'Why is there no hot water at my Northgate house?',
        a: 'With electric tanks, a tripped circuit or a burned-out element is common. With gas tanks, the pilot may be out or a thermocouple may not be holding it. Hot water that merely runs short usually means sediment or a broken dip tube. We test before replacing anything.',
      },
    ],
  },
};
