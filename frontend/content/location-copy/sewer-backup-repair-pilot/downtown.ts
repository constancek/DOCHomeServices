import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const downtown: LocationServiceCopy = {
  localParagraph:
    'Downtown is mostly large rental buildings, with nearly nine renters for every ten households and most residents living in towers of fifty units or more, by Census figures. Over four in ten units are older than 1940 and drain to the street through clay or cast iron. When the single main under a building plugs, every apartment upstream waits on one repair, so this page speaks to owners, managers and landlords, and tenants should call management. The owner okays a written flat rate after the camera and before work begins.',
  emergencyParagraph:
    'Treat sewage as hazardous and keep children and pets off that floor. Because every floor empties into one stack, residents above should pause water use until the line is clear. If the water keeps climbing and the valve is safe to reach, close it. Report the backup to MSD within 48 hours, sooner if you can. We generally get a plumber Downtown that day, weekends included.',
  commonIntro:
    'Pre-war buildings and ones finished after 2010 stand side by side Downtown, and a sewer backup in either usually shows up like this.',
  localFaqs: [
    {
      q: 'If I rent a flat Downtown and sewage appears, who handles it?',
      a: 'Your building manager handles it, once you report it in writing, ideally with a photo. Ohio puts that duty on the owner: ORC 5321.04 (A)(4) requires an Ohio landlord to maintain any plumbing fixture supplied with the unit in safe, working condition. Leases aren’t our department, so we wait for the owner to approve the price and schedule us.',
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
        body: 'Age drives most of the backups we see in older buildings Downtown. Clay and cast iron put in before 1940 crack, separate or cave in over time, roots can still find an open joint, and old lines can sag into low spots that collect solids. Large apartment buildings add a different problem: a great many kitchens drain into one line, so the culprit there is usually grease, with the film building into a plug. The river sits right below, and after a flood silt can settle in the main. Sometimes the blockage isn’t in the building’s pipe at all and lives on MSD’s side. Each cause has its own repair, so we look with the camera first and fix what the footage shows.',
      },
      {
        title: 'Camera Inspection, Clearing and Sewer Line Repair in Downtown',
        body: 'Work begins at the building cleanout, with the owner or manager watching the camera feed live. What the camera shows decides the tool: grease from a busy main comes off with a jetter, and roots or hard deposits yield to a cutting cable. A second pass then looks past the blockage at the pipe itself. When old cast iron or clay has failed, the owner gets the repair figure on paper before anybody opens a slab or the ground. Sound pipe is often a candidate for lining, while a caved-in or parted stretch gets new pipe. You also learn on which side of the property line the fault sits, the footage is saved, and we pull a permit when code calls for one.',
      },
      {
        title: 'Why Snaking Alone Keeps a Sewer Backing Up in Downtown',
        body: 'A cable punches through grease or roots and leaves the rest clinging to the wall, so the main closes again on the same cycle and every unit upstream feels it. Building owners Downtown who keep paying for the same snaking visit are paying for the symptom, and the cause is still sitting in the pipe. A camera run shows that cause, and it also shows what it will take to end it.',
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
        a: 'The price comes down to two things, the cause and whether the main needs opening or a piece replaced. Scouring a busy building’s line costs less than replacing a crushed length of pre-war cast iron, which is why nobody gives a phone figure. After the camera shows which job it is, the owner signs off on a written flat rate, and financing is open to qualifying homeowners.',
      },
      {
        q: 'Does fixing a sewer line Downtown mean breaking up a floor or the ground?',
        a: 'Not every time. Pipe with sound walls can often be lined in place, which leaves floors and pavement alone. A section that collapsed or pulled apart must be cut out and replaced. The owner learns which, with the written price, once the camera inspection is done.',
      },
    ],
  },
};
