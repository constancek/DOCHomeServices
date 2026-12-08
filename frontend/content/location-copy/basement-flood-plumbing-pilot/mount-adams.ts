import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const mountAdams: LocationServiceCopy = {
  localParagraph:
    'On the hill between downtown and Eden Park, a flooded basement in Mount Adams usually leads us to piping that has outlived several owners, though we still prove the source before we quote. Census figures give the neighborhood a median build year of 1938, and roughly two thirds of its homes are rented, many in doubles and small apartment buildings tucked onto steep lots. Lines that old split overhead or crack under the concrete more readily than newer ones, and in a rented building the owner signs off on the repair once tenants have said where the floor got wet first, so one flat figure for the broken piece comes ahead of any work.',
  emergencyParagraph:
    'Nobody on the hill should step into basement water with the circuits still live, so throw those breakers first, and when they hang across a flooded floor, phone us from upstairs instead. Anything that welled out of the floor drain is sewage and works deeper into walls and joists by the hour, and MSD asks city households to report such a backup within 48 hours. Most of these calls on the hill bring a plumber that same day, Saturdays and Sundays too.',
  commonIntro:
    'In the old houses, doubles and small apartment buildings packed onto the slopes of Mount Adams, basement water nearly always traces back to one of these four.',
  localFaqs: [
    {
      q: 'Who books the plumber when the basement of a rented double in Mount Adams floods?',
      a: 'The owner does, and the quickest help a tenant can give is a photo of where the water began, whether that was the floor drain, a drip from the joists or a puddle by the heater, plus staying upstairs until that level is powered down. ORC 5321.04 (A)(4) puts supplied plumbing on Ohio landlords, and our part stops at the pipes rather than the lease.',
    },
    {
      q: 'Is it usually old drainpipe or old supply pipe that floods a basement in Mount Adams?',
      a: 'Either one can, and in buildings dating to the thirties both have had a very long service life, which is why we test rather than assume. Clear water dripping from the joists or pooling by the heater points to supply piping, while murky water rising through the floor drain points to the waste line under the concrete or the main beyond it.',
    },
  ],
  overrides: {
    ctaLine: 'Flooded basements on the hill traced and repaired, most the same day',
    band1Heading: 'Where Basement Water Comes From in Mount Adams',
    commonSituations: [
      'A prewar supply pipe that burst between the joists overnight',
      'Sewage swelling up the floor drain of a hillside double',
      'A waste line cracked at a joint beneath the concrete floor',
      'A water heater tank that split open along its bottom seam',
    ],
    proseSections: [
      {
        title: 'Finding the Source of a Flooded Basement in Mount Adams',
        body: 'Every soaked basement in Mount Adams falls into one of three cases, piping inside the house that broke, the sewer forcing its way back in, or rain working through the foundation from the slope behind, and fixing any one of them does nothing for the other two. Clear water that leads you toward a joist line, a sink or the heater means household piping. Gray, smelly water swelling from the floor drain means the sewer. A wet band creeping along the foot of the walls after days of rain means groundwater, answered by drainage outdoors. The clues blur as the water evens out, so our plumber looks for the point of entry, runs a camera along the waste line and any pit outlet, works a pump under load if the house has one, and prices only the part that actually gave way.',
      },
      {
        title: 'Pumps, Drains and Pipes Behind a Basement Flood in Mount Adams',
        body: 'Buildings from the thirties tend to lose a basement to their own pipes. A supply line between the joists can burst overnight and keep pouring until somebody finds the main valve, and a waste line cracked under the concrete lets a little water up every time a tub empties upstairs, which in a double means two households draining into the same tired pipe. When the main toward the street clogs, sewage picks the floor drain because nothing sits lower. Where a sump pit exists, a pump can run the entire storm yet lose, swamped by the volume, pushing into a frozen or plugged outlet, or dying halfway. Once repaired, every drain gets a full house flow through it, never a token pail.',
      },
      {
        title: 'Stopping the Next Basement Flood in Mount Adams',
        body: 'Preventing a second flood means reinforcing the exact weak spot. A clogged main gets cleared and relined from the inside, a burst prewar line comes out in favor of fresh pipe, and a pit that overflowed might receive a reserve pump wired to take over, a heavier valve keeping discharged water from sliding back, or extra pipe carrying the water down the slope and away from the walls. Seepage off the hillside behind the house is handled outdoors with drainage, which we describe before anyone agrees to it. We also say whether the walls and framing need drying, and our restoration crews can handle it.',
      },
    ],
    whyTitle: 'Why Homeowners and Landlords in Mount Adams Call Us About a Flooded Basement',
    whyParagraph:
      'Floodwater carries off the evidence of what broke, so our licensed plumbers locate the real failure before swapping a single part, show it to you in the basement and quote one flat sum before starting, usually reaching the hill the day you call.',
    sharedFaqs: [
      {
        q: 'How do I tell a burst pipe from groundwater in my basement in Mount Adams?',
        a: 'Water from a pipe is clear and you can usually follow it back to its start, often a joist line or the heater. Groundwater instead creeps in where the walls meet the floor after heavy rain, sometimes pushed by the slope behind the house, and since those repairs have nothing in common, we settle it before writing a price.',
      },
      {
        q: 'Why did water get in when my sump pump never stopped running?',
        a: 'On the hill we usually find one of three things, a cloudburst that sent in more water than the motor could raise, a discharge pipe choked with ice or leaves so whatever it lifted slid home again, or a motor that burned out before dawn. Scoping that discharge and working the pump hard settles which one hit your house.',
      },
      {
        q: 'Can I go down into a flooded basement on the hill safely?',
        a: 'Not while that level still has current, since an energized washer, outlet or cord lying in the water is a sharper hazard than anything the flood can ruin. When the breakers can only be reached through the puddle, keep to the main floor and telephone us, and hold children and pets back at the top of the stairs.',
      },
    ],
  },
};
