import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const northside: LocationServiceCopy = {
  localParagraph:
    'In Northside, a good share of our LED calls begin at a wall dimmer that hums. Census figures date more than half the houses off Hamilton Avenue and Spring Grove Avenue to 1939 or earlier, and those rooms often still run on controls designed around filament bulbs, plus period fixtures and old runs in the plaster. One house in three came between 1940 and 1979, often with a single bulb lighting the basement stair. We open the boxes, judge the dimmers and wiring, then hand over a price.',
  commonIntro:
    'Owners and landlords in Northside usually reach us over one of the four below.',
  localFaqs: [
    {
      q: 'Why does my old dimmer hum with LEDs in a house in Northside?',
      a: 'It was built for filament bulbs, which pulled far more current than an LED ever will, so the electronics inside can’t settle and you hear it. A dimmer listed for LED loads stops that. Behind plaster in a house from around 1938, we also look at the box and splices while the cover is off.',
    },
    {
      q: 'I rent half of a double in Northside. Who gets to change the lights?',
      a: 'Bulbs are yours to change. Anything wired, from a new fixture to a dimmer or a strip under the cupboards, needs the owner’s okay, and the owner calls us. Ohio law, ORC 5321.04 (A)(4), puts the fixtures a landlord provides on that landlord to keep safe and working. Leases aren’t our trade; lights are.',
    },
  ],
  overrides: {
    ctaLine: 'LED upgrades for old plaster houses and doubles in Northside',
    band1Heading: 'Signs You Need LED Lighting in Northside',
    commonSituations: [
      'A rotary dimmer in a pre-war parlor that hums whenever LED bulbs are screwed in',
      'One bulb on a pull chain lighting an entire basement stair in a 1950s house',
      'Counter space lost under upper cupboards that block the only ceiling light',
      'A hall fixture in a two-family that chews through bulbs every few weeks',
    ],
    proseSections: [
      {
        title: 'Switching to LED Lighting in Northside',
        body: 'Owners in Northside tend to move to LED after one too many ladder trips or a bill that seems out of line for a handful of lamps. Inside an LED, current crosses a tiny semiconductor chip and that chip glows directly, whereas an old bulb cooked a wire filament and threw most of its energy off as heat, so an LED draws less and lasts far longer. The switch starts with how you use the space: we sketch which fixtures go where, map the connections, mount everything, check brightness with you and make sure it passes code. Should a lamp go dark later, test a spare bulb, flip the switch and look at the breaker before assuming the fixture has failed.',
      },
      {
        title: 'LED Wiring, Dimmers and Circuits in Northside',
        body: 'Around Northside, a flicker complaint almost always traces to the dimmer. Controls from the incandescent era were sized for filament bulbs drawing far more current, and with LEDs they buzz, strobe or drop out near the bottom of the slider, so swapping in a dimmer listed for LED loads cures it. The wiring behind the switch can need attention as well, since pre-war boxes and splices may need bringing to present code before new lights hang. New fixtures add their own demands: strips under cupboards and recessed housings each need their own feed, and adding several fixtures to one room can justify a separate circuit. You see that wiring price before anything is opened, and Inspection Bureau, Inc. (IBI) inspects electrical permits for the city.',
      },
      {
        title: 'LED Color Temperature by Room in Northside',
        body: 'In the front parlors and bedrooms of older houses around Northside, amber light near 2700K looks right, kind to old plaster and glass shades, with a dimmer for late evenings. Kitchens want a step cooler, 3000K with lamps of high color rendering, so tomatoes stay red instead of going dull. Save the bluer, cooler light for a cellar bench, a laundry corner or the garage, where seeing clearly matters more than mood.',
      },
    ],
    whyTitle: 'Why Homeowners and Landlords in Northside Choose Us for LED Lighting',
    whyParagraph:
      'We send licensed electricians who open the boxes and test the dimmers and circuit before pricing anything. They swap in LED-rated controls and run recessed or cupboard lighting to code, and in Northside, owners hear one flat figure before work begins.',
    sharedFaqs: [
      {
        q: 'What should I expect to pay for LED lights in Northside?',
        a: 'LED fixtures are cheap these days, so what costs money is the labor and whatever wiring the room needs, whether that’s recessed housings, a cabinet run, a fresh circuit or swapping old dimmers. We name one flat figure before starting, worked out from the fixture count, how tricky the install gets and which lighting you pick, and qualifying homeowners can finance it.',
      },
      {
        q: 'My LEDs strobe at low dimmer settings. What causes that?',
        a: 'An old dimmer, almost every time. It was designed around filament bulbs that pulled far more current, and an LED gives it too little to regulate, so the light strobes or the switch hums. Fitting a dimmer listed for LED loads ends it, and in a house in Northside, we check that box while it’s apart.',
      },
      {
        q: 'Which bulb color works best in a kitchen versus a bedroom?',
        a: 'Bedrooms and living rooms suit amber light near 2700K. Kitchens and baths sit better at 3000K, and a high color rendering lamp keeps food from looking gray on the counter. Garages and benches can go cooler. We walk through your house in Northside with you and settle each room before ordering.',
      },
    ],
  },
};
