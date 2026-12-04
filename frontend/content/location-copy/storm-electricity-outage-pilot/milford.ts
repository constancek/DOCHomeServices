import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const milford: LocationServiceCopy = {
  localParagraph:
    'In Milford, the houses that stay dark after a storm usually have trouble somewhere between the weatherhead and the breaker panel, and whoever calls first gets seen first. Half the city’s housing dates from 1968 or earlier, going by the Census median, and roughly one home in five predates 1940, so we often find a mast poking through the roof, the house’s first entrance cable and a tired panel. Roughly half of Milford’s households rent, so the owner is often not the one living there, and whoever owns the place sees our photos and a fixed price before we begin.',
  emergencyParagraph:
    'When a storm blacks out a house in Milford, heating, cooling and the sump pump all stop together, which near the Little Miami matters in a downpour. If the storm has brought a wire down, report it to 911 and your utility before anything else. Calls stack up the next morning, yet most houses in Milford still see an electrician that day, weekends included.',
  commonIntro:
    'Between the old houses around Main Street and the apartment buildings, these are the storm repairs we make in Milford:',
  localFaqs: [
    {
      q: 'Who handles the electrical permit for storm work in Milford?',
      a: 'The city has National Inspection Corporation (NIC) run its building and electrical permits, and the zoning manager looks at each application before NIC approves it. We assemble the paperwork, file it, book the inspection and meet the inspector on site. Urgent repairs can usually go ahead before the filing, but the filing still happens.',
    },
    {
      q: 'I rent an apartment in Milford and the storm left it without power. Who fixes it?',
      a: 'Email or write the landlord or manager, attach pictures, and hold on to a copy. Ohio’s ORC 5321.04 makes the wiring an owner supplied the owner’s to maintain in safe working shape, so arranging the repair falls to them. Our trade is restoring power, and leases stay between you and the owner.',
    },
  ],
  overrides: {
    ctaLine: 'Storm damage repaired for houses and apartments in Milford',
    band1Heading: 'Storm Damage We Repair in Milford',
    commonSituations: [
      'A pre-war house near Main Street with its roof mast snapped by a falling branch',
      'A 1960s panel cooked by a surge while the meter box outside looks fine',
      'An apartment building’s meter bank torn from the wall when the drop came down',
      'Entrance cable on an older house crushed by a limb and replaced along its run',
    ],
    proseSections: [
      {
        title: 'When Your House Stays Dark After a Storm in Milford',
        body: 'Picture your street in Milford with every porch light on and your own rooms still black. Nearly always, the storm has hit equipment the owner is responsible for. In Milford, that’s the weatherhead, the mast, the cable that drops to the meter box, the box itself and the breaker panel, and most people are surprised the box counts. Your utility will bring its own lines back, but it won’t switch on a house whose side is damaged until somebody licensed has repaired it and the inspection has passed. We photograph it all, rebuild what broke, handle the paperwork, and power follows.',
      },
      {
        title: 'Storm Safety Before the Repair in Milford',
        body: 'After a storm in Milford, nobody should get within reach of a fallen wire, sagging or not. Bring pets and children in, and leave the branch lying across it for 911 and the utility to clear. If you need a generator, run it on the grass toward the curb, with the fridge cord going straight to it. If somebody wires it into the house through a socket or breaker without a transfer switch, the backfeed can kill a line crew working the street. Resetting the main again and again only pushes fault current through damaged parts, so leave it off once it trips twice. Then tell us about the meter or mast.',
      },
      {
        title: 'Surge Damage After a Storm in Milford',
        body: 'After a storm in Milford, the blackout isn’t always the costliest part. With so many houses here heated electrically, a bolt near the wires can send a jolt down every cord and wreck furnace boards, heat pump electronics, stoves and TVs, which can cost far more to replace than a day without power. Our cheapest protection against that is whole-house surge suppression mounted in the panel, and fitting it while the storm rebuild is underway saves a separate trip.',
      },
    ],
    whyTitle: 'Why Homeowners and Landlords in Milford Call Us After a Storm',
    whyParagraph:
      'A house left dark by a storm jumps our queue. Our licensed electricians photograph it for the claim, put back the mast, meter socket or service wiring, walk the inspector through the job, and settle a figure with you beforehand.',
    sharedFaqs: [
      {
        q: 'Why did the street in Milford get power back but not our house?',
        a: 'In Milford, as everywhere, line crews restore the utility’s own wires and stop where your equipment begins, at the meter. A box hanging off the wall or a bent mast is on your side, so they leave it unpowered until a licensed electrician has rebuilt it and the inspector has passed the work.',
      },
      {
        q: 'What does an insurance adjuster ask for after storm damage in Milford?',
        a: 'Adjusters generally ask for pictures of the scene untouched, so our camera comes out before our tools, and an itemized invoice follows the work. Whatever broke on the owner’s equipment goes to your homeowner’s insurer, and the utility plays no part in that claim. If you need to spread out the cost, qualifying homeowners can finance the repair.',
      },
      {
        q: 'How quickly can you get to a house in Milford after a storm?',
        a: 'Ring early, because that matters more than anything. Once a storm clears, owners across Milford and Miami Township reach for the phone together and the inspectors’ books fill up. We still get to most callers on the day, Saturdays and Sundays too, and the job itself rarely needs more than a single day.',
      },
    ],
  },
};
