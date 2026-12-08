import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const pleasantPlain: LocationServiceCopy = {
  localParagraph:
    'Pleasant Plain is a handful of streets in Harlan Township, and by Census figures about three of every four houses there date from 1939 or earlier, nearly all detached. Electricity and fuel oil heat most of them, so a space heater on an old bedroom circuit is a familiar story. Those houses got very few receptacles, some still ungrounded, and plenty of kitchens and baths predate GFCI rules. We test receptacle, circuit and panel first, say if a reset was the answer, and settle a price before work.',
  emergencyParagraph:
    'Expect us the same day, weekends included, for a charred, sparking or smoking receptacle, a switch that’s hot or smells of burnt plastic, a jolt from a plate, a melted plug, or a breaker that won’t survive a reset. Kill that circuit only if you’re dry and away from heat. With smoke or fire, get out and call 911.',
  commonIntro:
    'In the old houses of Pleasant Plain, these four come up more than anything:',
  localFaqs: [
    {
      q: 'Why does a space heater keep tripping my breaker in Pleasant Plain?',
      a: 'A space heater draws a heavy, steady load, and in a house from before 1940 it often shares a circuit with lamps and a TV in two or three rooms. The breaker trips to protect that wiring. We can test the circuit and add a dedicated receptacle for the heater rather than upsizing the breaker.',
    },
    {
      q: 'Are three-prong adapters safe in an old house in Pleasant Plain?',
      a: 'An adapter makes a plug fit; it doesn’t add a ground. On an ungrounded box that leaves appliances without the protection the third prong was meant to give. We test the box, run a ground where we can, and otherwise install a GFCI and label it the way code allows.',
    },
  ],
  overrides: {
    ctaLine: 'Switch and outlet repair for older houses in Pleasant Plain',
    band1Heading: 'Common Outlet and Switch Problems We Fix in Pleasant Plain',
    commonSituations: [
      'A breaker that trips each time the space heater and a lamp share a bedroom circuit',
      'Two-prong receptacles throughout the house, each with an adapter in it',
      'A kitchen or bath from decades ago with no GFCI near the water',
      'A worn light switch that sparks a little when flipped or no longer stays on',
    ],
    proseSections: [
      {
        title: 'GFCI and USB Outlet Upgrades in Pleasant Plain',
        body: 'Put plainly, a GFCI checks that every bit of current sent out returns. When some goes missing, it treats the shortfall as possibly passing through a person and shuts off quickly. It cannot sense water; wet hands, wet floors and damp basements are just the usual cause of the shortfall. Code expects GFCIs in kitchens, bathrooms, garages, basements and outdoors, and most of the houses in Pleasant Plain are generations older than that rule, so the original kitchen, the bath, the cellar stairs and the garage are typical places to add one. USB receptacles are a different kind of upgrade, a comfort item for bedrooms and counters.',
      },
      {
        title: 'Checks to Try Before Calling About an Outlet in Pleasant Plain',
        body: 'Living out in Harlan Township, it pays to rule out the easy fixes before anyone drives over. A dead receptacle is often downstream of a GFCI that tripped in the bath, kitchen, cellar, garage or on the porch, so press every reset button you can find. Older homes may still have a fuse box, and a blown fuse or a flipped breaker explains a lot. A receptacle tied to a wall switch also looks dead with the switch off. Once those are ruled out, warmth, buzzing, scorching, sparks, or a breaker that won’t reset need a licensed electrician. Upgrades are a separate matter, since a USB receptacle or smart switch is a convenience, not a repair.',
      },
      {
        title: 'When an Outlet Job Points to Panel or Wiring Work in Pleasant Plain',
        body: 'Ahead of any new receptacle, our electrician puts a tester on the panel and on the cable it would hang from. Some panels here simply have no room, and some old cable shouldn’t be extended at all. You’ll hear which applies, with a separate price laid next to the outlet quote, and our Electrical Panel Replacement and Home Rewiring pages go further into both. The decision is yours, and whichever way you go, the work follows code and we take care of any required permit and inspection.',
      },
    ],
    whyTitle: 'Why Homeowners in Pleasant Plain Choose Us for Switches and Outlets',
    whyParagraph:
      'Before quoting, a licensed electrician puts meters on the receptacle, circuit and panel. If one reset or one replacement solves it, that’s what we tell you. Each device is grounded and wired to code, at the price you okayed.',
    sharedFaqs: [
      {
        q: 'How do you price switch and outlet jobs in Pleasant Plain?',
        a: 'Once we’ve tested, you receive a flat quote to approve before work begins. Its size depends on how many receptacles or switches, whether they’re GFCI or USB, and whether the old house needs wiring or panel work to carry them. If the total is more than you want to pay at once, financing is offered.',
      },
      {
        q: 'How is a GFCI different from a regular outlet?',
        a: 'An ordinary receptacle just hands over power. A GFCI also keeps score of the current going out against the current coming home, and a missing share may be running through someone’s body, so it trips. People blame water, and water usually starts it, but the imbalance is what the device reads.',
      },
      {
        q: 'Why not swap an old outlet myself in Pleasant Plain?',
        a: 'In houses this old, the box can hold surprises, including brittle insulation, no ground and circuits that wander between rooms. The right device depends on the circuit, the grounding and the code for that room. A licensed electrician sorts that out before anything new is connected.',
      },
    ],
  },
};
