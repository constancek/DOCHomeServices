import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const golfManor: LocationServiceCopy = {
  localParagraph:
    'In Golf Manor, the outlet complaint we hear most is that there aren’t enough of them. Census figures give the village a median build of 1954, with more than half its units finished between 1940 and 1959, so the wiring was laid out long before today’s countertop load. Now a microwave, a coffee maker and the phone chargers share that same pair, and some of those two-slot receptacles still hang on. Our first step is testing the device, its circuit and the panel. If resetting something solves it, you’ll hear that, and if it needs work, the price is fixed before any of it starts.',
  emergencyParagraph:
    'Book us today if a receptacle feels warm, crackles or smells burnt, if a switch gives you a jolt, if a plug fuses into the wall, or if a breaker snaps off again, because each of those means something in the wiring has failed. Until we arrive, kill that circuit at the panel, standing only on a dry spot. If there’s smoke or flame, get everyone outside and call 911. Most visits are same day, weekends included.',
  commonIntro:
    'In the postwar houses and side-by-side doubles around Golf Manor, these four account for most of our visits:',
  localFaqs: [
    {
      q: 'My house in Golf Manor still has two-prong outlets. Is that a problem?',
      a: 'Two slots means no ground wire, so a three-prong appliance or surge strip plugged in through a cheater adapter isn’t protected the way its maker intended. We check what’s behind the plate. Running a ground is one answer; a GFCI receptacle, which code allows on ungrounded wiring, is another. Both get priced.',
    },
    {
      q: 'If I rent a double in Golf Manor, can I hire you for a dead outlet?',
      a: 'Usually the owner hires us, so tell your landlord in a dated note. Under ORC 5321.04 (A)(4), Ohio landlords must keep supplied electrical fixtures in good and safe working order. Resetting a GFCI or flipping a tripped breaker back is still fine for you to do. Leases are between you two; outlets are our part.',
    },
  ],
  overrides: {
    ctaLine: 'Receptacle and switch work for doubles and postwar houses in Golf Manor',
    band1Heading: 'Common Outlet and Switch Problems We Fix in Golf Manor',
    commonSituations: [
      'Counter space in a 1950s kitchen served by a single duplex receptacle',
      'A tangle of strips feeding strips behind the living room television',
      'A hallway switch in a side-by-side double that hums whenever the light is on',
      'No GFCI anywhere near the bathroom sink or the basement washer',
    ],
    proseSections: [
      {
        title: 'GFCI and USB Outlet Upgrades in Golf Manor',
        body: 'A GFCI keeps count of the current leaving on one wire and the current returning on the other. If the two stop matching, some current is leaking somewhere, maybe through someone’s hand, and the device shuts off in an instant. It does not detect moisture as such; wet conditions simply cause most leaks, so code wants this protection in kitchens, bathrooms, garages, basements and outdoors. Plenty of houses here went up long before that rule, and laundry corners and porch receptacles tend to be missing it. A USB receptacle solves a different problem entirely, freeing up the nightstand or counter where tablets get topped up.',
      },
      {
        title: 'Checks to Try Before Calling About an Outlet in Golf Manor',
        body: 'Plenty of no-power calls end at a GFCI two rooms away. Hunt for one in the bath, down by the washer or on the porch, and push the reset. If that does nothing, walk to the breaker box and see whether any handle sits off center, then flip the nearby wall switches as well, because one might feed that receptacle. When the power returns, we aren’t needed. Smart switches and USB faceplates are comforts, not cures for a dead outlet. Leave alone anything that’s warm, humming, blackened or throwing sparks, and stop resetting a breaker that drops straight back out. Those calls belong to us.',
      },
      {
        title: 'When an Outlet Job Points to Panel or Wiring Work in Golf Manor',
        body: 'New receptacles draw on the same panel and old circuits, so both get tested ahead of the job. Should the box be full or the cable past its prime, you’ll hear it from us, along with a separate price for Electrical Panel Replacement or Home Rewiring next to the outlet quote. The decision is yours. The work meets code, and Hamilton County handles electrical permits and inspections for the village, so we file there when a permit applies.',
      },
    ],
    whyTitle: 'Why Homeowners and Landlords in Golf Manor Choose Us for Switches and Outlets',
    whyParagraph:
      'Licensed electricians come out, put a tester on the receptacle, its circuit and the panel, and tell you straight when a reset or one new device will do. Grounding and wiring follow code, and your approved price stays put.',
    sharedFaqs: [
      {
        q: 'How is outlet work priced for a house in Golf Manor?',
        a: 'You get a single flat figure once testing is done. Device count drives it, then whether any are GFCI or USB, and finally whether the circuit or panel has to be brought up first. Nothing starts until you agree, overtime fees don’t exist here, and financing can spread the cost.',
      },
      {
        q: 'What does a GFCI outlet really detect?',
        a: 'It detects imbalance. Current should travel out on one conductor and come home on the other in equal measure. A shortfall says it’s escaping by some other route, a person included, so the GFCI opens the circuit almost at once. It isn’t sniffing for water, though water causes most of those escapes.',
      },
      {
        q: 'Is swapping a switch or outlet a reasonable DIY job in Golf Manor?',
        a: 'The plastic part is easy; the circuit behind it isn’t. Grounding, which breaker feeds it, box fill and code all matter, and boxes in a 1950s wall sometimes hold crumbling insulation. A licensed electrician sorts that out, which is why we’d rather you leave this one to us.',
      },
    ],
  },
};
