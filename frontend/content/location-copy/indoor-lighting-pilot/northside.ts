import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const northside: LocationServiceCopy = {
  localParagraph:
    'Start with the boxes, then pick the fixtures. That order matters in Northside, where Census figures date more than half of all homes before 1940 and only about one in ten after 1979. A pre-war house off Hamilton Avenue came with plaster overhead and a lone fixture per room, wired before anyone grounded a ceiling box. Mid-century houses farther up Hamilton Avenue tend to light a kitchen from its center alone. Our electrician unscrews the canopy, lets you see the wiring and quotes it before a single wire moves.',
  commonIntro:
    'Walk through an older house near Spring Grove Avenue at dusk and the gaps show quickly. Here is what owners point out to us in Northside.',
  localFaqs: [
    {
      q: 'Will the plaster ceilings of an old house in Northside take new fixtures?',
      a: 'Plaster is rarely the obstacle. The deciding piece is the metal box behind the old canopy, and in houses this age it often lacks a grounding wire, which narrows the choice of fixtures. We look before you shop, then price any box repair alongside the plaster patch.',
    },
    {
      q: 'Who arranges new lighting when I rent one floor of a double in Northside?',
      a: 'The owner does. Ohio landlords carry a duty under ORC 5321.04 (A)(4) to keep the electrical fixtures they provide in good and safe working order, so put a flickering or dead fixture to them in writing. Anything new needs their sign-off, and they make the booking. Lease questions stay between you and them; we handle the wiring.',
    },
  ],
  overrides: {
    ctaLine: 'Lighting planned around your rooms, for houses near Hamilton Avenue in Northside',
    band1Heading: 'Signs You Need New Indoor Lighting in Northside',
    commonSituations: [
      'A front room off Hamilton Avenue lit by one fixture in the middle of a plaster ceiling',
      'A new smart switch that stays dark because the old box behind it carries no neutral',
      'A flight of stairs you climb half in shadow even with its light switched on',
      'A mid-century kitchen where one center light throws your shadow across the counter',
    ],
    proseSections: [
      {
        title: 'Indoor Lighting for Every Room in Northside',
        body: 'Picture the evening in each room before choosing anything. In Northside, that usually turns up a kitchen where the cook stands between the counter and the only light, so we add task lighting over the prep space. Living rooms get two layers, a general light that fills the room and an accent light aimed at a bookcase, a painting or a reading chair. Stairs and halls get recessed or close-to-ceiling fixtures placed so no step falls dark. Basements and bedrooms each get their own answer, chosen to suit how the room looks. Once the new lights are in, a light that dies deserves a fresh bulb and a glance at the breaker panel first.',
      },
      {
        title: 'Indoor Lighting in Older Wiring in Northside',
        body: 'Two things hide behind the switch plates and canopies of a pre-war house. The ceiling box was often never grounded, and that rules out some fixtures until a ground is brought to it. The switch box usually holds the hot and switched wires, no neutral, so a smart switch has nothing to run on. Neither is permanent, and both cost less to sort out before boxed fixtures pile up on your porch, so any extra circuit gets explained and priced before work. Once that is settled, we draw up the plan, install, test and finish to today’s code. Permits go through Inspection Bureau, Inc. (IBI), and we pull one wherever it applies.',
      },
      {
        title: 'Energy-Efficient Indoor Lighting in Northside',
        body: 'Many older fixtures around Northside still take the inefficient bulbs they were bought with. Trading them for LED fixtures cuts the electricity those rooms use and stretches the time between replacements, so upkeep drops. The payoff is biggest where lights burn for hours, such as a kitchen through supper or a basement laundry corner. Where a room is simply under-lit, we plan new LED lighting rather than swapping like for like.',
      },
    ],
    whyTitle: 'Why Residents in Northside Choose Us for Indoor Lighting',
    whyParagraph:
      'We confirm whether each ceiling box is grounded before a fixture goes up, and we ask how you use the room before drawing the plan. Licensed electricians wire it to current code, and the price is agreed in advance.',
    sharedFaqs: [
      {
        q: 'What decides the price of new indoor lighting in Northside?',
        a: 'The number moves with the fixtures you choose, the state of the boxes they hang on, whether a fresh circuit or new wiring is involved and the count of rooms on the list. After a look, you get a single flat rate to approve. Qualifying homeowners can spread the cost with financing.',
      },
      {
        q: 'How should the lighting change from the kitchen to the living room?',
        a: 'The kitchen is a workroom, so it gets bright task light where knives and pans are used. The living room is for unwinding and gets layered light, ambient for the space plus accent for corners and shelves. Basements and garages want even coverage. Put together, that becomes a custom layout for your whole house.',
      },
      {
        q: 'Why do older houses complicate new fixtures and smart switches?',
        a: 'It comes down to what the original electricians never installed. Plenty of old ceiling boxes have no ground, and plenty of old switch boxes have no neutral, which most smart switches depend on. Each can be corrected. Finding out before you order fixtures keeps you from owning a light that can’t hang yet.',
      },
    ],
  },
};
