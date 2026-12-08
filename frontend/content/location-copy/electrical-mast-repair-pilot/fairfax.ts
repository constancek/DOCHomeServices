import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const fairfax: LocationServiceCopy = {
  localParagraph:
    'Nearly half the houses in Fairfax date from 1939 or earlier, Census figures show, and the median is 1942. That age matters up on the roof. A prewar two-story house here usually has its service mast poking straight through the shingles, with entrance cable and flashing that may have sat out decades of rain and freeze. Detached houses make up almost the whole village, so each owner keeps up their own mast. We trace the service from the roof line to the panel, then name one flat price before work.',
  emergencyParagraph:
    'A limb hanging the mast off the roof, sparks crackling out of the weatherhead and rooms that have lost power on one side of the house all need a fast visit. Downed wires can stay energized, so keep the family away and report it to the utility. We come for house-side damage the same day on most calls, weekends included.',
  commonIntro: 'Prewar roofs in Fairfax tend to give these four warnings first:',
  localFaqs: [
    {
      q: 'Does mast repair in Fairfax need a permit from the village?',
      a: 'Two pieces of paperwork usually come into it. The village wants a Zoning Certificate from its Zoning Officer ahead of most projects, and the mast job needs an electrical permit plus an inspection before the power is restored. We file both when you book and time the inspection around the utility’s visits.',
    },
    {
      q: 'I rent out a house in Fairfax and the mast is leaning. Is fixing it on me?',
      a: 'Under ORC 5321.04, an Ohio landlord keeps the electrical fixtures and systems they provided in good and safe working order, and a leaning service mast is part of that. Legal questions are yours, since we fix masts, not leases. Once your tenant tells you, book us and we’ll coordinate a time with them.',
    },
  ],
  overrides: {
    ctaLine: 'Service mast repair for prewar houses in Fairfax',
    band1Heading: 'Signs You Need Service Mast Repair in Fairfax',
    commonSituations: [
      'A mast leaning toward the street on a prewar two-story roof after a windy night',
      'Orange rust trails on the siding below the weatherhead fittings',
      'Original wires coming out of the weatherhead with insulation that cracks when touched',
      'A brown ring on the upstairs ceiling directly under the roof penetration',
    ],
    proseSections: [
      {
        title: 'Repair or Replace Your Service Mast in Fairfax',
        body: 'Whether a prewar mast in Fairfax can be saved comes down to the pipe itself. When the conduit is still true and only one piece has failed, perhaps a strap pulled from the wall, a weatherhead seal gone brittle or flashing rotted at the edge, we fix that piece. A pipe that’s kinked, scaled with rust or flattened by a falling limb gets replaced outright. Old cable whose jacket has cracked or turned chalky is never kept. We size up the panel, the meter socket and that cable beforehand, so the new run matches the house, and home rewiring only comes up if the inside wiring has worn out too.',
      },
      {
        title: 'Storm Damage to Service Masts in Fairfax',
        body: 'In Fairfax, most of this work follows bad weather. The pole is set to hold, so when a branch drops across the service drop the strain lands on the house end and your mast bends; wind does the same thing gradually. Once the mast leans, two places give way, the seal around the roof hole and the hook where the drop is tied on, and water starts finding its way down. The utility keeps that connection dark, and because the damage sits on the homeowner’s side, your insurer handles the claim, not the utility. After a storm, a glance from the curb shows whether the mast still stands plumb, the weatherhead sits tight and the meter box hangs level.',
      },
      {
        title: 'The Utility’s Side and Yours in Fairfax',
        body: 'Duke Energy Ohio owns the line from its pole to where it ties onto your house, and the meter. Everything below the tie point belongs to the homeowner, from the steel pipe and weatherhead to the riser, entrance cable and meter box. The work follows a set order: first the service is cut, then our electricians spend roughly a single day on the repair, then the inspector passes it and the power comes back. Since the power can’t return until that inspection, we file the permit at booking.',
      },
    ],
    whyTitle: 'Why Homeowners in Fairfax Choose Us for Mast Repair',
    whyParagraph:
      'You get licensed electricians who check the service entrance, set the mast right to code and seal the roof where it comes through. The permit goes in the day you book, and the price is fixed first.',
    sharedFaqs: [
      {
        q: 'How is mast repair priced for a house in Fairfax?',
        a: 'After we’ve gone over the service entrance, you get one flat figure. It moves with the size of the job, from a resealed weatherhead to a full new mast, plus however much cable and flashing has to be swapped and the permit. Qualifying homeowners can finance it. Nothing starts until you say yes.',
      },
      {
        q: 'How long will my house in Fairfax be without power?',
        a: 'Our electrical work usually fits into a single day. What stretches the outage is the order of things, with the utility disconnecting, the inspection, and then the utility reconnecting, never before the sign-off. Because we book the inspection with the job, that wait tends to stay short.',
      },
      {
        q: 'Can a storm really damage the mast on my roof?',
        a: 'Storms top the list of reasons we’re called. When a limb catches the drop, the pole stays planted and your mast takes the bend, and steady gusts do it more slowly. A loose roof seal then lets rain trickle along the cable into the meter box, where it starts corroding the lugs.',
      },
    ],
  },
};
