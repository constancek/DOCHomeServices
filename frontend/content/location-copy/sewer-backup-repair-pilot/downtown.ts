import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const downtown: LocationServiceCopy = {
  localParagraph:
    'Downtown is mostly large rental buildings, with nearly nine renters for every ten households and most residents living in towers of fifty units or more, by Census figures. Over four in ten units are older than 1940 and drain to the street through clay or cast iron. When the single main under a building plugs, every apartment upstream waits on one repair, so this page speaks to owners, managers and landlords, and tenants should call management. The owner okays a written flat rate after the camera and before work begins.',
  emergencyParagraph:
    'Treat sewage as hazardous and keep children and pets off that floor. Residents above should pause water use, since every floor empties into one stack. Close the water valve if it keeps climbing and is safe to reach. Report it to MSD within 48 hours, sooner if you can. We generally get a plumber Downtown that day, weekends included.',
  commonIntro:
    'Pre-war buildings and ones finished after 2010 stand side by side Downtown, and a sewer backup in either usually shows up like this.',
  localFaqs: [
    {
      q: 'If I rent a flat Downtown and sewage appears, who handles it?',
      a: 'Your building manager, after you report it in writing, ideally with a photo. ORC 5321.04 (A)(4) requires an Ohio landlord to maintain any plumbing fixture supplied with the unit in safe, working condition. Leases aren’t our department; the owner schedules us once the price is approved.',
    },
    {
      q: 'Can one blocked main line flood several units in a building Downtown?',
      a: 'Yes. A large building usually sends everything to the street through one main, so a blockage there pushes water out of the lowest openings first, typically in the basement or ground-floor units. We camera that main, show the owner where it closed and on which side of the property line.',
    },
  ],
  overrides: {
    ctaLine: 'Same-day sewer backup repair for apartment buildings Downtown',
    band1Heading: 'Signs of a Sewer Backup in Downtown',
    commonSituations: [
      'Waste welling out of the basement grate under a pre-war apartment block',
      'Several lower-floor tenants calling about sluggish tubs and toilets on one morning',
      'A ground-floor toilet gurgling each time laundry drains on a floor above',
      'A sewer smell hanging in a building’s basement or around its cleanout',
    ],
    proseSections: [
      {
        title: 'What Causes Sewer Backups in Downtown',
        body: 'Age drives most of the backups we see in older buildings Downtown. Clay and cast iron put in before 1940 crack, separate or cave in over time, and roots can still find an open joint. In large apartment buildings the culprit is usually grease, because a great many kitchens drain into one line and the film builds into a plug. Old lines can sag and collect solids. The river sits right below, and after a flood silt can settle in the main. Sometimes MSD’s side is where the blockage lives. Each cause has its own repair, so we look with the camera first.',
      },
      {
        title: 'Camera Inspection, Clearing and Sewer Line Repair in Downtown',
        body: 'Work begins at the building cleanout, with the owner or manager watching the camera feed live. Grease from a busy main comes off with a jetter, and roots or hard deposits yield to a cutting cable. A second pass looks past the blockage. When old cast iron or clay has failed, the owner gets the repair figure on paper before anybody opens a slab or the ground. Sound pipe is often a candidate for lining, and a caved-in or parted stretch gets new pipe. You learn on which side of the property line the fault sits, the footage is saved, and we pull a permit when code calls for one.',
      },
      {
        title: 'Why Snaking Alone Keeps a Sewer Backing Up in Downtown',
        body: 'A cable punches through grease or roots and leaves the rest clinging to the wall, so the main closes again on the same cycle and every unit upstream feels it. Building owners Downtown who keep paying for the same snaking visit are paying for the symptom, and the cause is still sitting in the pipe. The camera shows it, and what ends it.',
      },
    ],
    whyTitle: 'Why Building Owners and Managers in Downtown Cincinnati Choose Us for Sewer Backup Repair',
    whyParagraph:
      'Owners see the camera footage from our licensed plumbers, not a guess, along with which side of the property line holds the fault and which pipe must be replaced versus cleared. Then the price is fixed.',
    sharedFaqs: [
      {
        q: 'What should a building do first when sewage backs up Downtown?',
        a: 'Keep children and pets away from the affected floor and ask every household to stop using water, since the whole building feeds the blocked main. Close the shutoff if the level is still rising and you can reach it safely. Report it to MSD early, then call us; a plumber usually arrives that day.',
      },
      {
        q: 'How do you price sewer backup repair for a building Downtown?',
        a: 'Two things set it, the cause and whether the main needs opening or a piece replaced. Scouring a busy building’s line costs less than replacing a crushed length of pre-war cast iron. Nobody gives a phone figure. After the camera, the owner signs off on a written flat rate, and financing is open to qualifying homeowners.',
      },
      {
        q: 'Does fixing a sewer line Downtown mean breaking up a floor or the ground?',
        a: 'Not every time. Pipe with sound walls can often be lined in place, which leaves floors and pavement alone. A section that collapsed or pulled apart must be cut out and replaced. The owner learns which, with the written price, once the camera inspection is done.',
      },
    ],
  },
};
