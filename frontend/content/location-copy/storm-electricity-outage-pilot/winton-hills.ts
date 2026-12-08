import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const wintonHills: LocationServiceCopy = {
  localParagraph:
    'In Winton Hills, whoever owns the building decides who rebuilds a storm-wrecked meter or riser, and almost nobody here owns. Census figures show nearly every household rents, and most homes belong to the housing authority at Winton Terrace and Findlater Gardens, where management runs all repairs. The rest are privately held houses and two-families, many from the 1940s and 1950s, where an old roof pipe and first-generation cable can hide damage past the obvious tear. For those owners we photograph everything and agree a price first.',
  emergencyParagraph:
    'Once weather knocks out a building in Winton Hills, its furnace or cooling stops and any sump pit starts filling, sometimes mid-downpour. A wire lying on grass or pavement is for 911 and Duke Energy Ohio to deal with ahead of anyone. Landlords swamp the lines the following morning, and we still reach most of them that day, weekends too.',
  commonIntro:
    'For owners and landlords of the private houses and two-families in Winton Hills, these are the storm repairs we handle:',
  localFaqs: [
    {
      q: 'I live at Winton Terrace and my unit is still dark. Can I call you myself?',
      a: 'Go to the housing authority first. Put in a work order, describe what you saw outside, and attach pictures if you can. In public housing, management arranges and pays for every repair, so we can only work for them, not for residents directly. Smoke, sparks or a burning smell means calling 911 straight away.',
    },
    {
      q: 'My landlord owns the two-family I rent in Winton Hills. How do I get the storm damage fixed?',
      a: 'Put it to the owner in writing, with a few phone pictures of the outside, and save your copy. Under ORC 5321.04, an Ohio landlord has to keep supplied wiring in good and safe working order, which makes scheduling the fix their job. Leases are between you and them; our job is getting the lights on.',
    },
  ],
  overrides: {
    ctaLine: 'Storm repairs for privately owned houses and two-families in Winton Hills',
    band1Heading: 'Storm Damage We Repair in Winton Hills',
    commonSituations: [
      'A pair of meter sockets on a two-family torn loose after a limb dragged the overhead wires',
      'A roof pipe on a 1950s house bent backward where the drop pulled it',
      'Cracked cable down the wall of an older rental, which we replace instead of patching',
      'One side of a two-family dark from panel damage while the other side runs fine',
    ],
    proseSections: [
      {
        title: 'When Your House Stays Dark After a Storm in Winton Hills',
        body: 'From a dark front room in Winton Hills, a tenant can watch the porch next door come back to life and wonder why theirs hasn’t. The answer nearly always sits on the owner’s equipment. Poles, the overhead line to the building and the meter itself are the utility’s, and from the weatherhead down through the pipe, the meter box and the breaker panel it all belongs to the property. Line crews quit at the meter and leave a box dangling off the brick switched off. Inside city limits, Inspection Bureau, Inc. (IBI) handles electrical permits and inspections, so we photograph, rebuild, file with IBI and arrange the reconnect.',
      },
      {
        title: 'Storm Safety Before the Repair in Winton Hills',
        body: 'Treat a cable sprawled over a lawn, sidewalk or parking lot in Winton Hills as if it could kill. Keep your distance, keep kids and pets in, and let the limb on top of it lie, then call 911 and the utility before any electrician. If you run a portable generator while the power is out, set it outside, clear of windows, doors and the units next door, and plug cords right into it, because tying one into an outlet or panel without a transfer switch sends current up the line toward a lineworker. A main that won’t stay on should be left alone, and if the meter took damage, tell us about it before clearing debris.',
      },
      {
        title: 'Surge Damage After a Storm in Winton Hills',
        body: 'Many homes in Winton Hills heat with electricity, so for an owner the strike near the line can turn out pricier than the outage. A jolt runs through whatever is plugged in and usually takes out heat pump electronics, furnace boards, stoves and televisions. Fitting surge protection for the whole house at the panel is the most affordable safeguard on our truck, and doing it during the storm rebuild makes sense.',
      },
    ],
    whyTitle: 'Why Owners and Landlords in Winton Hills Call Us After a Storm',
    whyParagraph:
      'Owners in Winton Hills get licensed electricians who move a storm-dark building to the front. We photograph damage for the insurer, rebuild the riser, meter base or cable, meet the inspector, and set the price before starting.',
    sharedFaqs: [
      {
        q: 'Why is our building in Winton Hills still dark when the street has power?',
        a: 'Utility crews restore only their own equipment, which stops at the meter. When a storm has yanked the box off the wall or bent the pipe, they can’t reconnect it safely, so the building stays off until a licensed electrician fixes it and an inspector approves the work.',
      },
      {
        q: 'What does an insurer want from owners after storm damage in Winton Hills?',
        a: 'Expect the adjuster to ask for pictures of the torn socket or pipe as the storm left it, along with an itemized bill. Whatever broke beyond the meter goes on the property’s policy, and the utility is not part of that claim. We start taking photos as soon as we get there, so that record exists before repairs begin. Qualifying homeowners can finance the work.',
      },
      {
        q: 'How soon can an electrician reach Winton Hills after a big storm?',
        a: 'Most calls still see an electrician that day, weekends included, but owners should ring early, because the whole city calls the same morning after a big storm and inspectors book up fast. Fixing the damage usually takes a single day, so waiting for a slot is the slow part of getting the power back.',
      },
    ],
  },
};
