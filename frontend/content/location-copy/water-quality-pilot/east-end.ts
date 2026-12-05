import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const eastEnd: LocationServiceCopy = {
  localParagraph:
    'Along the river in the East End, the water calls we get split two ways, with owners of the old houses off Eastern Avenue seeing an amber tint in the tub and owners of the newer places on Riverside Drive scrubbing chalk off glass shower doors. Census figures put the median house here at 1938, yet a solid block of homes went up in the 1990s, so one street has worn supply pipe and an elderly heater while the next has plumbing that is barely broken in. Close to half the homes are rented, so many calls come from landlords, and either way a sample from your tap and a price you approve come first.',
  commonIntro:
    'From the rowhouses near the old factory district to the newer homes facing the Ohio, these are the water troubles that come up most in the East End.',
  localFaqs: [
    {
      q: 'Why is there an amber tint in the water at my older house in the East End?',
      a: 'In a house dating from before 1940, a yellow or amber cast usually starts somewhere between the meter and the faucet, in worn supply pipe or a heater full of settled rust, so we sample at the tap instead of blaming the city. A grit cartridge on the incoming line backed by carbon tends to clear the tint while you weigh what to do about the old pipe.',
    },
    {
      q: 'Does a newer house on Riverside Drive really need a softener?',
      a: 'Quite often it does, since city water brings enough dissolved rock to spot new glass doors and lay scale inside a heater that was supposed to run for many years. Our sample confirms how much of it is reaching your fixtures, and when the number justifies it, softening the incoming line stops the chalk from forming in the first place.',
    },
    {
      q: 'I rent in the East End, so who arranges water treatment?',
      a: 'The person who owns or manages your building chooses and books any system, so let them know whenever the water smells, tastes or looks wrong and ask for a sample to be taken. ORC 5321.04 (A)(4) makes Ohio landlords keep the plumbing fixtures and appliances they provide in good and safe working order, but we handle water rather than leases, so the owner is our client.',
    },
  ],
  overrides: {
    ctaLine: 'A tap sample, then a fixed price for softening or filtering river-side homes in the East End',
    band1Heading: 'Signs of Poor Water Quality in the East End',
    commonSituations: [
      'An amber tint in the bathtub of a house from before 1940',
      'Chalky spots crusting glass shower doors in a newer home by the river',
      'Coffee that tastes faintly of a swimming pool',
      'An aging heater in a rowhouse filling up with scale',
    ],
    proseSections: [
      {
        title: 'Water Quality Testing and Treatment in the East End',
        body: 'We take a sample before suggesting a single piece of equipment, since water flowing into a 1930s house near Eastern Avenue and water flowing into a 1990s house on Riverside Drive can come out of the tap very differently. Greater Cincinnati Water Works lists its supply at 126 to 140 mg/L of hardness, about 7 to 8 grains per gallon, and our reading shows how much of it is landing on your fixtures, alongside chlorine, grit and any metals. Those numbers settle whether softening, carbon, a reverse-osmosis spout or a pairing fits your house, because buying the wrong box leaves the real nuisance in every glass. A fixed figure is agreed before installation, and financing can spread out the cost of the larger setups.',
      },
      {
        title: 'Water Quality Systems We Install in the East End',
        body: 'In the East End, most treatment we fit is mounted on the incoming supply pipe, so one unit cleans the water before it splits off to the kitchen, every shower, the washer and the hose bib. Older houses usually get a grit cartridge first to trap rust shaken loose from tired pipe, with carbon right behind it to remove the chlorine flavor. Where the sample shows city hardness spotting the fixtures, a softener or conditioner pulls those minerals out, and families who want better drinking water often add a reverse-osmosis spout at the kitchen sink. The final setup follows your own readings, not a catalog bundle.',
      },
      {
        title: 'Why Water Quality Matters for Homes in the East End',
        body: 'Treatment pays off first at the table, because carbon and finer stages stop chlorine, germs and metals such as lead or mercury from reaching a glass or a soup pot. Hard water is harmless to drink, yet the scale it leaves in pipes, heaters and faucets slowly narrows the flow and wears appliances out early, which means more service calls in an old house. A jug filter in the fridge cleans a few glasses at a time, while a unit on the incoming line that we check after installation covers the whole house.',
      },
    ],
    whyTitle: 'Why Homeowners and Landlords in the East End Call Us for Water Quality',
    whyParagraph:
      'Licensed technicians read a tap sample before proposing equipment, then put a fixed price on whatever answers the reading. The unit goes on the incoming pipe so every faucet in the house benefits, and nobody will sell you softening for a chlorine taste or carbon for chalky scale.',
    sharedFaqs: [
      {
        q: 'How much does water quality service cost in the East End?',
        a: 'The figure depends on what the sample shows and how the supply pipe runs through your house, so it comes as one fixed quote after the reading rather than a number over the phone. Carbon by itself costs less than softening combined with whole-home filtering, and that gap is on paper before you choose.',
      },
      {
        q: 'What types of water filtration systems do you install?',
        a: 'Grit cartridges catch sand and rust flakes from older pipe, carbon removes the chlorine flavor and smell, and reverse osmosis gives cleaner drinking water from one spout. Softeners and conditioners deal with the minerals that turn into scale, and in the older houses near the river, we often fit two of these together once the reading is in.',
      },
      {
        q: 'Does hard water actually damage the plumbing in a house?',
        a: 'It is no danger to your health, but it is tough on the house, because dissolved minerals harden into scale inside pipes, heaters and fixtures. Over the years that scale chokes the flow, crusts the faucets and cuts appliance life short, and softening the incoming line keeps the buildup from starting.',
      },
    ],
  },
};
