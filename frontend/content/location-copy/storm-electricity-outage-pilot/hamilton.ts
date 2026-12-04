import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const hamilton: LocationServiceCopy = {
  localParagraph:
    'The city of Hamilton runs its own electric utility, yet a storm plays out the same way here. When your block glows and your house sits black, the breakage is on gear you own, and the city keeps you off until a licensed electrician sets it right. By Census figures, upward of one house in four here dates from 1939 or before, and services that old let one torn drop wreck more than the obvious piece. Photographs and a firm price come before we pick up a tool.',
  emergencyParagraph:
    'A blacked-out house means no furnace or air conditioning and a sump pump that has given up, perhaps with a downpour still overhead. Anyone who spots a fallen wire should ring 911 and the city’s electric utility, and leave us for afterwards. Next-morning bookings stack up, though we get to most calls before nightfall, weekends too.',
  commonIntro:
    'Across the city, pre-war houses stand beside postwar ones and plenty are rented, so these storm repairs come up again and again:',
  localFaqs: [
    {
      q: 'Who reconnects my power in Hamilton, since the city runs its own electric utility?',
      a: 'City crews do, once the repair is finished. They look after the lines they own, while the riser, weatherhead, cable down the wall, meter enclosure and panel stay the owner’s responsibility. We put that equipment right, file the city’s electric permit, get it inspected, and pass the utility what it needs to set the meter again.',
    },
    {
      q: 'Our house is in German Village. Does a storm repair need historic approval in Hamilton?',
      a: 'It may. Any exterior work in one of the city’s Historic Areas, German Village among them, calls for a Certificate of Appropriateness from the review board, and like-for-like jobs qualify for a quicker administrative version. Nothing states whether a mast or meter rebuild falls under it, so we ask the city before we start.',
    },
    {
      q: 'I rent in Hamilton and my unit is still dark after the storm. What do I do?',
      a: 'Send your landlord a dated note and snap the meter or mast for it. Ohio’s ORC 5321.04 obliges an owner to maintain the electrical systems they furnished so they’re safe and functioning. We sort out storm damage, never tenancy disputes, which is why the booking comes from the owner and not from you.',
    },
  ],
  overrides: {
    ctaLine: 'Storm-damaged masts, meters and panels repaired for homes in Hamilton',
    band1Heading: 'Storm Damage We Repair in Hamilton',
    commonSituations: [
      'A roof-through mast on a pre-war house snapped off where a falling limb yanked the drop',
      'A meter enclosure torn from the side of an older two-family, its conduit hanging free',
      'Blackened plastic around a meter socket on a postwar house, heat damage that can’t be reused',
      'A shattered weatherhead on a rental channelling rain down into the entrance cable',
    ],
    proseSections: [
      {
        title: 'When Your House Stays Dark After a Storm in Hamilton',
        body: 'Next door the kitchen light is on, and you’re hunting for candles. Almost always, that pattern means the storm broke something on your property. Hamilton’s municipal utility mends its own lines first and reconnects a house only after the owner’s side has been fixed. Everything from the weatherhead and mast down through the meter enclosure to the panel is yours, and a crew will not hook up to a box hanging off its screws or a mast folded at the roof. We photograph, then repair, then take out the city permit and arrange the inspection, and the utility restores your meter.',
      },
      {
        title: 'Storm Safety Before the Repair in Hamilton',
        body: 'Assume every fallen line is energized. Stay a long stride beyond reach, herd children and pets inside, and let a branch draped across a wire lie where it fell. Ring 911 and the municipal utility first, since a downed line is the city’s to handle before any electrician. A generator belongs on the driveway or the lawn, far from any opening into the house, with cords run to the fridge and lamps, because hooked to a socket or the panel without a transfer switch, it sends power up the street’s wires and can kill a lineworker. Quit resetting a main breaker that keeps tripping, and report the damage before hauling brush.',
      },
      {
        title: 'Surge Damage After a Storm in Hamilton',
        body: 'Sometimes the outage is the small bill. A good share of the city heats with electricity, so a lightning spike near the line often reaches heat pump inverters along with furnace boards, cooktops and TVs, and replacing those costs far more than riding out the dark. Of all the protection we fit, a whole-home surge protector in the panel is the least expensive, and the best time to add it is during the storm rebuild, while the service is already apart.',
      },
    ],
    whyTitle: 'Why Homeowners and Landlords in Hamilton Call Us After a Storm',
    whyParagraph:
      'Licensed electricians on our crew put storm-dark houses ahead of routine jobs. They photograph for your adjuster, replace whatever mast, meter base or cable the storm wrecked, shepherd the city inspection, and agree the figure with you beforehand.',
    sharedFaqs: [
      {
        q: 'Why is my house in Hamilton still dark when the street has power back?',
        a: 'The municipal crews bring back their own lines and won’t power up anything on the customer’s side that the storm broke. Tying into a sagging meter enclosure or a buckled mast would be unsafe, so your house waits. Once our licensed electrician has rebuilt it and the city inspector signs off, the meter returns.',
      },
      {
        q: 'What does my insurance company need after storm damage in Hamilton?',
        a: 'Expect your adjuster to request photos plus an itemized invoice. Whatever the storm broke on the owner’s side is between you and your homeowner’s insurer, and the city utility plays no part. Our photographs show the damage exactly as we found it, and the invoice separates every item so the adjuster can match each repair to the damage. If the claim leaves part of the bill with you, financing is open to qualifying homeowners.',
      },
      {
        q: 'How soon can you come out after a storm in Hamilton?',
        a: 'Phone the moment you see the damage. After a storm, Butler County seems to dial at once, and our openings and the inspectors’ are handed out by who rang first. We still get to most callers that day, and the rebuild itself normally needs a single day.',
      },
    ],
  },
};
