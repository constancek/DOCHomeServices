import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const westEnd: LocationServiceCopy = {
  localParagraph:
    'Just west of downtown and Over-the-Rhine, the West End is overwhelmingly a renters’ neighborhood, with Census figures counting close to nine in ten homes rented, so we write this for the owners, landlords and associations who sign off on repairs and for tenants who usually see the water first. Nearly four in ten buildings went up before 1940, a lot of them attached rowhouses, which makes worn waste piping beneath the cellar floor, a cracked cold-water riser or the owner’s own sewer lateral out to the street the usual suspects. Tenants, tell management exactly where it started and wait upstairs until those circuits are dead, and owners get a firm number once we have found the break.',
  emergencyParagraph:
    'Kill the breaker for the cellar before anyone in a rowhouse or apartment block in the West End goes down those steps, because a live outlet sitting in water is how a nuisance becomes a hospital trip. If reaching the panel means sloshing through water, stay up top. Report a sewer backup to MSD within 48 hours, and remember that raw sewage keeps seeping in the longer it sits, while most of our calls see a plumber that same day, including weekends.',
  commonIntro:
    'Rowhouses sharing walls, newer townhouses and big apartment blocks all sit within a few streets of TQL Stadium, and in the West End these four sources keep coming up.',
  localFaqs: [
    {
      q: 'Who is responsible for a sewer backup into a basement in the West End?',
      a: 'The building owner holds the private sewer lateral from the foundation right out to where it meets the public pipe, sidewalk stretch included, and MSD says the large majority of backups begin on that private piece. Our crew scopes the lateral, clears or repairs the blockage or break and then runs plenty of water through it before packing up.',
    },
    {
      q: 'I rent in the West End and there is water in the basement, so what should I do?',
      a: 'Text or call your landlord or the building office right away, say where the wet patch began and keep out of the cellar while the circuits are still hot, since the owner is the one who books us. Ohio Revised Code 5321.04 (A)(4) has landlords keep supplied plumbing in good and safe working order, though we fix plumbing, not leases.',
    },
  ],
  overrides: {
    ctaLine: 'Cellar water traced and stopped for rowhouses, flats and apartment blocks in the West End',
    band1Heading: 'Where Basement Water Comes From in the West End',
    commonSituations: [
      'An owner’s sewer lateral choked somewhere beneath the sidewalk',
      'Old waste piping under a rowhouse cellar floor parted at a joint',
      'A cold-water riser split inside the party wall between two units',
      'A rusted-out tank in a rental flat dumping its contents across the cellar',
    ],
    proseSections: [
      {
        title: 'Finding the Source of a Flooded Basement in the West End',
        body: 'Rowhouses and apartment blocks in the West End share walls, risers and laterals, so the puddle below may have started next door, out beneath the sidewalk or in the soil behind the foundation, and the owner hears no figure from us until we know which. Clear water near a sink, the tank or a joist overhead tells us a pipe gave way, sewage bubbling from the grate in the cellar floor tells us the lateral is plugged, and a damp line creeping along the foot of the old walls after a downpour tells us it is groundwater, a matter of the sump and outside grading instead of the plumbing. Because the trail dries up fast, our plumber scopes the waste and discharge piping, works any pump hard and finds where water actually got in, and then the owner approves one set number.',
      },
      {
        title: 'Pumps, Drains and Pipes Behind a Basement Flood in the West End',
        body: 'Older buildings in the West End fail in older ways. Waste piping under cellar floors cracks or slips apart at the joints, risers split inside party walls, and tanks rust through at the bottom and spill across the concrete before any tenant heads downstairs. When the floor grate backs up it nearly always means the private lateral is blocked between the foundation and the street, and if a sump pump churned through a storm and still lost, it was outrun, pushing against an iced or clogged discharge or stalled partway. After the fix we put real volume through every line, never a mop bucket.',
      },
      {
        title: 'Stopping the Next Basement Flood in the West End',
        body: 'What keeps a cellar in the West End dry next time depends on what failed. A plugged lateral gets cleared and relined, a pump that fell behind gets a standby partner, a new flap valve or its discharge carried out away from the wall, and groundwater beyond what any pit can keep up with means grading or footer work outside, which our plumber explains to the owner straight. We also say whether joists and plaster need drying, and our restoration crews can take that on too.',
      },
    ],
    whyTitle: 'Why Landlords and Residents in the West End Call Us About a Flooded Basement',
    whyParagraph:
      'Our licensed plumbers locate the break before they fix a thing, because guessing wrong in a flooded cellar costs the owner the most and the evidence drains off with the water. Landlords see the proof, approve one fixed figure first and usually get a same-day visit.',
    sharedFaqs: [
      {
        q: 'How can I tell plumbing water from groundwater in a basement in the West End?',
        a: 'Ask the tenant who saw it first, because the starting point does most of the sorting in these older buildings. Clear water near a sink, the tank or a joist means a pipe let go, sewage rising through the cellar grate means the lateral, and a damp band along the base of the old walls after heavy rain is groundwater, which calls for outside grading and the sump.',
      },
      {
        q: 'Why would a basement flood in the West End when the sump pump was running?',
        a: 'Typically the pump was simply outrun by how fast the pit filled, ice or debris plugged the discharge so everything pumped came right back, or the motor quit midway through the storm while the tenants slept. Our plumber scopes the discharge and works the pump hard to find out which story it was.',
      },
      {
        q: 'Is it safe for tenants to go into a flooded basement in the West End?',
        a: 'No, not while the circuits down in that cellar are still live, since current and standing water together are what hurt people, far beyond any harm to stored furniture. Tenants should stay upstairs, tell the landlord where the water sits and never wade toward a panel in it, and the owner can then send us down to trace the cause.',
      },
    ],
  },
};
