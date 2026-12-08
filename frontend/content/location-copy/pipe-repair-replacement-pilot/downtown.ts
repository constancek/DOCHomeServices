import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const downtown: LocationServiceCopy = {
  localParagraph:
    'Downtown, between Central Parkway and the river, is mostly big residential buildings, and most pipe calls come from inside them. By Census count roughly seven homes in ten sit in buildings with fifty or more units, and close to nine households in ten rent. Pre-war buildings that may still carry cast-iron stacks and galvanized risers stand beside newer apartment buildings put up since 2010. With so many renters, owners and building managers are the ones who book us while tenants alert management, and nobody approves work before seeing the flat price and the failed pipe.',
  emergencyParagraph:
    'In a tall building, a burst supply pipe sends water down through several floors until the riser or main valve is closed. Mold follows in soaked walls, and residents with asthma feel it first. Pipes near exterior walls can freeze in a hard cold snap. Most burst pipes Downtown get a plumber the same day, weekends included.',
  commonIntro:
    'Whether the building is pre-war or newer, pipe trouble Downtown tends to show up in one of these four ways.',
  localFaqs: [
    {
      q: 'Who pays to fix a leaking pipe in my apartment Downtown?',
      a: 'The landlord, in almost every case. ORC 5321.04 (A)(4) obliges Ohio landlords to keep the plumbing fixtures they supply in good and safe working order. Email management with photos and the date the drip started. We mend pipes, not leases, and we are dispatched as soon as the owner signs off on our written price.',
    },
    {
      q: 'How do you find a leak that comes from a floor above Downtown?',
      a: 'We start at the stain and work up. Leak detection equipment and access through the unit above tell us whether it is a supply joint, a drain connection or the stack itself. Then we repair that point and test it with the water running, so the units below stay dry.',
    },
  ],
  overrides: {
    ctaLine: 'Same-day help with burst and leaking pipes in apartment buildings Downtown',
    band1Heading: 'Signs of a Damaged Pipe in Downtown',
    commonSituations: [
      'A ceiling stain spreading in a unit below a bathroom',
      'Rusty water from the taps in a pre-war building',
      'A gurgling drain shared by units stacked above each other',
      'Low pressure on the upper floors of an older building',
    ],
    proseSections: [
      {
        title: 'What Causes Pipe Damage in Downtown',
        body: 'Downtown has two kinds of buildings and two sets of causes. In the pre-war buildings, cast-iron stacks rust and crack after many decades of use, and galvanized risers narrow until pressure drops on the upper floors. In the newer apartment buildings the pipe is younger, so leaks start at fittings, valves and the connections inside each unit. Any building can lose a line that runs near an exterior wall in a hard freeze. Drain cleaners poured down an old stack add to the wear. Because each cause has a different fix, we find which one it is before quoting.',
      },
      {
        title: 'Pipe Repair or Replacement in Downtown',
        body: 'A leaking joint, valve or short run in an apartment is repaired in place, and the riser stays in service for the rest of the building. When a section of cast-iron stack has cracked through, or a galvanized riser is rusted narrow from floor to floor, that section gets replaced. A full repipe is a building-wide project and only makes sense when failure has spread. The owner gets a written price first, we pull the permit where code requires one, and every repair is tested before the water goes back to the tenants.',
      },
      {
        title: 'Leaky Pipe Repair and Leak Detection in Downtown',
        body: 'Leaks Downtown often show up a floor or two below where they start, so we trace them with leak detection equipment, working from the stain toward a worn valve, a joint inside a wall or a corroded section of pipe. Once we find it, we open only the spot where the leak is, repair it and test it, which keeps the work to one unit instead of opening walls in several.',
      },
    ],
    whyTitle: 'Why Owners and Building Managers in Downtown Choose Us for Pipe Repair',
    whyParagraph:
      'Licensed plumbers trace the leak through the building before opening walls, tell the owner whether a section repair is enough or the line should be replaced, set the flat rate first and answer burst pipes the same day.',
    sharedFaqs: [
      {
        q: 'How do you choose repair or replacement for pipe in a building Downtown?',
        a: 'We look at the pipe above and below the leak. One failed joint in sound pipe is a repair. A stack cracked in several places, or a riser choked with rust, needs replacing, or the building will keep calling us back to the same line. The owner sees both prices in writing.',
      },
      {
        q: 'What does leaky pipe repair involve in an apartment Downtown?',
        a: 'Access, mostly. We work with management to reach the unit where the leak starts, trace it with detection equipment, shut off only the riser or unit we need and replace the failed joint, valve or section. Water goes back on, we check for drips, and the neighbors get their water back.',
      },
      {
        q: 'Can drain cleaner damage the old pipes in a building Downtown?',
        a: 'Yes. Store-bought cleaner sits in the low spots of an old cast-iron or galvanized drain and keeps eating after the clog clears. In a shared stack, that damage affects every unit on the line. A drain that keeps clogging should get a camera look to see if buildup or a damaged section is the cause.',
      },
    ],
  },
};
