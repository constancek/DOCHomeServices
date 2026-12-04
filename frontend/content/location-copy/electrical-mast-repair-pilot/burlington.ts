import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const burlington: LocationServiceCopy = {
  localParagraph:
    'Burlington is the Boone County seat, and its housing is young. Census figures put the median house at 1998, with nearly half built in 2000 or later, so the parts on most roofs here are fairly new and the usual call is a pipe hauled crooked when a limb drops onto the wires. About one home in ten is a townhouse, and a good number of people live in apartment complexes. Whatever the building, the whole entrance gets checked before we touch a thing, and you get a price.',
  emergencyParagraph:
    'Torn-loose masts, sparks crackling at the weatherhead and houses half without power are calls we treat as emergencies. If a wire is down, stay back and contact your utility, Duke Energy Kentucky or Owen Electric depending on the street, because a fallen line may still be live. For the homeowner’s side, expect us same day on most calls, weekends included.',
  commonIntro:
    'Since most houses in Burlington are only a few decades old, weather causes most of the mast trouble we see:',
  localFaqs: [
    {
      q: 'Which utility handles the disconnect for mast work in Burlington?',
      a: 'That depends on your street, because Burlington is split between two utilities, and your bill will say which one. Whichever it is cuts the service before our work and restores it after the inspection. We arrange those visits around the repair on your side of the connection.',
    },
    {
      q: 'Does a townhouse association in Burlington have to approve mast repair?',
      a: 'Often it does. Changes to a building’s exterior, the mast and weatherhead included, may need association approval, so check with the board first. Once approved, we inspect, quote a flat price and take care of the permit. If you rent in a complex, the leasing office is who to tell.',
    },
  ],
  overrides: {
    ctaLine: 'Storm-damaged mast repair for newer houses and townhouses in Burlington',
    band1Heading: 'Signs You Need Service Mast Repair in Burlington',
    commonSituations: [
      'A pipe on a 2000s house hauled sideways by a limb on the wires',
      'A weatherhead lifted off a townhouse wall after a gusty storm',
      'Lights pulsing through the house while the wind blows',
      'Damp marks on the siding just below the roof opening',
    ],
    proseSections: [
      {
        title: 'Repair or Replace Your Service Mast in Burlington',
        body: 'Most masts in Burlington are too new to be worn out, so a storm is what usually forces a replacement. Anything less, such as a strap that has pulled free, a weatherhead in need of new sealant or flashing that has started to lift, is fixed by itself. A pipe that’s bowed, corroded or crushed gets replaced, and cable with cracked or chalky insulation is replaced even on a younger house. Before any replacement, our electrician checks the panel, the meter socket and the cable, so the new mast suits this particular house. Home rewiring rarely fits here, and we only raise it when it would.',
      },
      {
        title: 'Storm Damage to Service Masts in Burlington',
        body: 'A pipe on a house built in the 2000s is no match for a limb dropping across the overhead wires. The pull lands at your roofline, while the pole, which carries more weight by design, stays put, and weeks of gusts can creep the pipe over the same way. Once the lean breaks the seal at the roof boot or tugs the wire clamp loose, rain gets in, and the utility won’t reconnect until it’s repaired. Because that damage sits on the homeowner’s side, the call after a storm goes to your insurer, not the utility. To check your own, wait until the wind drops, then walk to the end of the driveway in Burlington and sight up the pipe.',
      },
      {
        title: 'The Utility’s Side and Yours in Burlington',
        body: 'Whichever utility serves your street, several parts on your house belong to you, namely the weatherhead, the pipe, the riser, the cable and the meter box, and repairing them always follows the same sequence. The utility disconnects, we do the electrical work, in a single day as a rule, the work is inspected, and the utility reconnects once it passes. Booking the permit and inspection along with the job keeps the wait between those steps short.',
      },
    ],
    whyTitle: 'Why Homeowners in Burlington Choose Us for Mast Repair',
    whyParagraph:
      'A licensed electrician inspects your entrance from the weatherhead down, then repairs or replaces the mast to code. Flashing the roof opening is part of every job, the permit is filed at booking and the price comes before the work.',
    sharedFaqs: [
      {
        q: 'How much does a mast fix cost in Burlington?',
        a: 'No two entrances price the same, so the flat rate comes after we’ve looked yours over. Resealing a weatherhead is a small ticket; a new pipe, new cable and new flashing is a larger one, permit included. You okay the number first, and financing is available to homeowners who qualify.',
      },
      {
        q: 'How long is a house in Burlington without power for a mast job?',
        a: 'The electrical side is normally a single day. How long the house is actually without power depends on the utility’s disconnect and reconnect and the inspection in between, since nothing is re-energized before the sign-off. Getting the inspection booked with the work shortens that more than anything.',
      },
      {
        q: 'Can a storm wreck a mast that’s only a few years old?',
        a: 'It can. A limb on the wires doesn’t care how new the pipe is, and storms bring us more mast calls than any other cause. Once the bend opens up the roof seal or the attachment, water follows the gap inside. Because that is storm damage on your side, it goes to your homeowner’s insurance, not the utility.',
      },
    ],
  },
};
