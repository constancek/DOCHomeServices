import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const alexandria: LocationServiceCopy = {
  localParagraph:
    'In Alexandria, the usual mast call is a newer house that took a limb on the service drop. Census figures put the median home at 1994, and close to nine in ten homes are single detached houses, nearly all of them owner occupied. A young house doesn’t protect the mast, though. A branch hanging on the drop bends the pipe and cracks the seal around it just as easily. We go over the weatherhead, riser, meter base and cable together, and you see a set price before any work begins.',
  emergencyParagraph:
    'Don’t wait if a falling branch has torn the mast loose, the weatherhead is spitting sparks or the circuits on one side of the house have died. Wires lying on the lawn can still be live, so keep clear and contact your utility. We come out for house-side repairs the same day on most calls in Alexandria, weekends included.',
  commonIntro:
    'In Alexandria, these are the problems that usually lead to a mast repair:',
  localFaqs: [
    {
      q: 'Which utility handles the disconnect for a house in Alexandria?',
      a: 'It depends on the address. Duke Energy Kentucky serves Alexandria, but Owen Electric Cooperative also has territory in and around the city, so check the name on your electric bill. Either way, the utility drops the service before we work and restores it after inspection, and we coordinate that with them.',
    },
    {
      q: 'Who issues the permit for mast work in Alexandria?',
      a: 'The City of Alexandria takes electrical permit applications itself. We file ours when you book the repair, so the inspection can be set up alongside the work. That matters, because the utility won’t turn the power back on until the inspection has signed off on the new mast.',
    },
  ],
  overrides: {
    ctaLine: 'Service mast repair for newer and older houses in Alexandria',
    band1Heading: 'Signs You Need Service Mast Repair in Alexandria',
    commonSituations: [
      'A mast bent backward after a branch came down on the service drop',
      'A weatherhead pulled away from the wall on a house only a few decades old',
      'Water stains on the soffit or ceiling near where the mast passes through',
      'Half the house going dark during a windy evening',
    ],
    proseSections: [
      {
        title: 'Repair or Replace Your Service Mast in Alexandria',
        body: 'On a newer house, the mast pipe is often still sound and the damage is a strap torn off, a weatherhead to reseal or flashing that needs redoing, and those get a targeted repair. A mast that has kinked, corroded or been flattened by a limb is a replacement. Entrance cable with cracked or chalky insulation is always replaced, never taped. Before we plan a replacement in Alexandria, we inspect the panel, meter socket and cable so the parts match what your house has, and if bigger upgrades such as home rewiring would help, we’ll bring them up.',
      },
      {
        title: 'Storm Damage to Service Masts in Alexandria',
        body: 'Bad weather starts most of the mast jobs we do in Alexandria. A branch that lands across the overhead wires doesn’t harm the pole much; it bends the pipe on your roof, which is the part that gives. Steady wind can lean it over a few storms. What turns a crooked mast into a real problem is the roof seal splitting or the wire bracket working loose, because rain then runs inside and the utility holds off reconnecting until it’s fixed. Questions about storm damage on the house side go to your own insurance, not the utility. Afterward, check from the driveway that the mast still stands straight.',
      },
      {
        title: 'The Utility’s Side and Yours in Alexandria',
        body: 'Whichever utility serves your address, you own the meter box, the riser, the cable inside it, the weatherhead and the mast pipe, so repairing them falls to you. The utility shuts the service off first, then we fix or replace the damaged parts, usually in a single day, and an inspector checks our work before the utility turns power back on. Because of that order, we book the inspection the same day you book us.',
      },
    ],
    whyTitle: 'Why Homeowners in Alexandria Choose Us for Mast Repair',
    whyParagraph:
      'Every mast job gets a licensed electrician who checks the connection from weatherhead to meter, sets the mast to code and seals the roof around it. We file the permit at booking and agree the cost up front.',
    sharedFaqs: [
      {
        q: 'What does it cost to repair a service mast in Alexandria?',
        a: 'We look the connection over first, then name one flat price. A small repair, such as a strap or a weatherhead reseal, sits well below a full new mast, and replacing more cable or flashing adds to it, as does the permit. You decide before work begins, and financing is open to qualifying homeowners.',
      },
      {
        q: 'How long will the house be without power during a mast repair?',
        a: 'We usually need a single day on site. The longer piece is the utility’s schedule, since they disconnect first, the inspector visits, and only then do they reconnect. Putting in for the inspection when you book with us is what keeps the house from staying dark longer.',
      },
      {
        q: 'Do storms really damage service masts?',
        a: 'Yes, more than age or anything else. A branch hung up in the overhead wires yanks the pipe off vertical, and a windy season can loosen it bit by bit. If the roof seal or the wire bracket gives, water gets inside and the mast must be repaired before power goes back on.',
      },
    ],
  },
};
