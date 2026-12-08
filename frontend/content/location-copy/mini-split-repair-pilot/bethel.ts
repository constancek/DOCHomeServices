import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const bethel: LocationServiceCopy = {
  localParagraph:
    'Bethel is a village where renters slightly outnumber owners. Census figures count 51.7% of homes rented, 26.6% built in 1939 or earlier and a median build year of 1958. In the older houses, the mini-split was bolted on later, usually for a back bedroom the furnace ducts skipped, with its copper run strapped down the siding. In the small apartment blocks, a landlord or manager makes the call to us. Either way, the diagnosis and the quote come before a single part is touched.',
  emergencyParagraph:
    'On the 21 or so days a year at 90F or above (National Weather Service), a back bedroom in Bethel with a dead mini-split is no place for a grandparent, a baby or anyone ill. If the head pours water or the breaker keeps kicking off, leave the power off. We’re usually there the same day, Saturdays included.',
  commonIntro:
    'Ductless trouble in Bethel tends to come from an old house with one added unit, or from apartments where each unit has its own head. Here’s what we see.',
  localFaqs: [
    {
      q: 'The landlord put in the mini-split at my rental in Bethel, so who pays when it breaks?',
      a: 'In most cases it’s the owner’s job. ORC 5321.04 (A)(4) obliges an Ohio landlord who provides air conditioning to keep it in good and safe working order. Put your complaint on paper, send it and file a copy. We fix mini-splits, not leases, and we schedule the visit with the owner.',
    },
    {
      q: 'Which office permits a mini-split replacement in Bethel?',
      a: 'Clermont County Building Inspection handles HVAC replacement permits for the village, and we apply for it ourselves when a system is being swapped out. Repairs on the unit already hanging on your wall, such as a fan motor or a sensor, go ahead with no permit at all.',
    },
  ],
  overrides: {
    ctaLine: 'Ductless repair for village houses and apartments in Bethel',
    band1Heading: 'Common Mini-Split Problems in Bethel Homes and Apartments',
    commonSituations: [
      'A bolted-on bedroom head leaking down the plaster of an older house',
      'A tenant’s wall unit stuck on a flashing light nobody can clear',
      'Copper lines strapped to the siding and furred with frost in July',
      'An outdoor fan standing still while the compressor hums',
    ],
    proseSections: [
      {
        title: 'Signs Your Mini-Split Needs Repair, and When It Doesn’t',
        body: 'Check these before anyone drives out. The remote should have live batteries and show the snowflake for cooling, the sun for heat or the droplet for dry, since a fan icon alone just stirs the room. Its breaker should be on, and so should the pull-out shutoff by the condenser. The mesh screens under the lid of the head can be washed in the sink and air-dried, and after an outage it helps to leave the breaker off a little while before flipping it back. If the room cools again, keep your money. A leaking head, iced copper, a light that keeps blinking or a still outdoor fan means the fault is past those checks and we should come.',
      },
      {
        title: 'Repairing or Replacing a Mini-Split in Bethel',
        body: 'Price the unit, not the building around it. Mini-splits in the older houses of Bethel tend to be far newer than the plaster, and fan motors, sensors, a condensate line clogged with algae, a flare nut weeping oil at the head and a filthy indoor coil are ordinary repairs. A second quote for a new system comes in when the compressor won’t start, the coil itself leaks, the board is out of production or the same unit has failed again and again, and also when a multi-zone system near the end of its run loses one head. With both quotes in front of you, the decision stays yours.',
      },
    ],
    whyTitle: 'Why Homeowners and Landlords in Bethel Choose Us for Mini-Split Repair',
    whyParagraph:
      'In Bethel, we answer to owners and renters about equally. Each tech is licensed and insured, has passed a background check and a drug test, and works from a flat price you approve first.',
    sharedFaqs: [
      {
        q: 'What decides the price of a mini-split repair in Bethel?',
        a: 'Three things decide it. One is what broke, another is the part, and the last is how hard the head and outdoor unit are to get at. We pull the error code before quoting anything, then give one flat number. Saturday visits don’t carry overtime.',
      },
      {
        q: 'Should I fix a tired mini-split in Bethel, or is it time for a new one?',
        a: 'Read the install date on the outdoor unit’s sticker first. If it’s one bad part on a healthy system, fix it. A compressor that’s gone, a leaking coil or a unit that keeps coming back to us is where we hand you two prices to weigh.',
      },
      {
        q: 'Why would the head drip, or blow air that isn’t cold?',
        a: 'A drip usually means algae has plugged the condensate line, or a dirty screen let the coil frost over until it melted. Air that isn’t cold is often the mode button or a choked screen, and otherwise a leak or a dead part. Ice on the copper lines means power it down and phone us.',
      },
    ],
  },
};
