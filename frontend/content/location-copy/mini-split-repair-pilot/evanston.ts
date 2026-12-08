import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const evanston: LocationServiceCopy = {
  localParagraph:
    'Census figures date seven in ten homes in Evanston to 1939 or earlier, and gas carries most of the heating load. Nobody planned for ductless cooling in houses that old, so the head we’re called to usually hangs in a converted attic, a rear sunroom or the top unit of a two-family. Lots here are small and narrow, which puts the condenser on a side wall or a sliver of yard near the alley. After we track down the failure, you see the cost and decide.',
  emergencyParagraph:
    'The National Weather Service counts about 21 days a year at 90F or hotter here, and on those days a dead head under the roof makes that bedroom unsafe for a baby, a grandparent or someone short of breath. A failed head can also drip, so if water soaks a plaster ceiling below, flip its breaker off before anything else. Our van usually arrives the day you ring, Saturday or Sunday too.',
  commonIntro:
    'Nearly all our ductless calls here are in pre-war houses where the system was added later. These four are the most common.',
  localFaqs: [
    {
      q: 'Do I need a city permit to replace a mini-split in Evanston?',
      a: 'Only when the unit is replaced. Evanston sits inside Cincinnati city limits, where Buildings & Inspections issues mechanical permits and expects the contractor to pull them. We file ours before the swap. A repair on your existing system, a new fan motor for instance, goes ahead without one.',
    },
    {
      q: 'I rent near Xavier in Evanston. Who fixes my mini-split?',
      a: 'Whoever owns the equipment, which for a rental is normally the landlord. Ohio’s landlord law, ORC 5321.04, covers air conditioning the owner supplies and says it has to stay in good and safe working order. A dated email or letter describing the fault is your record. We fix mini-splits, not leases, so the booking comes from the owner.',
    },
  ],
  overrides: {
    ctaLine: 'Ductless repairs for pre-war houses in Evanston',
    band1Heading: 'Common Mini-Split Problems in Evanston Homes',
    commonSituations: [
      'An attic-bedroom head under the roof of a pre-1940 house that can’t keep the room cool',
      'Condensate leaking from an upstairs unit in a two-family house onto the floor below',
      'An outdoor unit on a narrow side yard by the alley, clogged with leaves',
      'A line set run up an outside wall with an oily flare fitting near the head',
    ],
    proseSections: [
      {
        title: 'Signs Your Mini-Split Needs Repair, and When It Doesn’t',
        body: 'A remote with tired batteries, or one switched to fan, can pass for a dead system, so change the batteries and select cool, heat or dry. Next, make sure your breaker box and the outdoor disconnect both show on. Dirty filters are the other usual suspect, so lift the indoor unit’s cover, slide them out, wash them and let them dry on a towel, and keep the outdoor unit’s side clear of leaves. When the lights have flickered, shut the system off at the breaker, give it a moment and restore power. Should it run fine, you can cancel. If it drips, ices the lines, rattles, smells musty or keeps flashing, call us.',
      },
      {
        title: 'Repairing or Replacing a Mini-Split in Evanston',
        body: 'In Evanston, a pre-1940 house says little about the mini-split on its wall, which may be just a couple of summers old. On young equipment, we fix a weeping flare nut, a worn-out fan motor, a sensor gone bad or a condensate pump that stopped. Once the compressor quits, refrigerant seeps from the coil, nobody stocks the board anymore, or zone after zone on a multi-head system fails, a replacement quote sits next to the repair quote. That choice is yours. A replacement at a city address needs a mechanical permit from Buildings & Inspections, which we pull.',
      },
    ],
    whyTitle: 'Why Homeowners and Landlords in Evanston Choose Us for Mini-Split Repair',
    whyParagraph:
      'Pre-war attics, alley-side outdoor units and two-family houses are routine for us. We are family owned since 1993, every technician is licensed and drug-tested, and the flat price is yours to approve.',
    sharedFaqs: [
      {
        q: 'How much does it cost to fix a mini-split in Evanston?',
        a: 'The fault sets the figure, and you hear one flat rate after we pull the code and pin the cause. Clearing a drain is a small charge, while a board or fan motor is more. Reaching a head in a tight attic or an outdoor unit beside the alley can add work. Weekend visits carry no overtime fees.',
      },
      {
        q: 'In Evanston, is my mini-split worth repairing or replacing?',
        a: 'Read the install date on the outdoor unit rather than guessing from the house. Young equipment with one bad part is worth fixing. Once the compressor fails, the coil leaks or callbacks keep stacking up, a replacement price belongs beside the repair price, and we write up both.',
      },
      {
        q: 'What makes a mini-split drip or blow warm air in an old house?',
        a: 'Drips usually come from the condensate line, which can clog or lose its slope where it runs down an old wall, or from a dirty filter freezing the coil. Warm air may be the mode, the filter, a leak or a failed part. If frost appears on the lines, turn it off.',
      },
    ],
  },
};
