import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const golfManor: LocationServiceCopy = {
  localParagraph:
    'More than half the houses in Golf Manor were built in the 1940s and 1950s, Census figures show, and about a third of all homes are in buildings of three or four units. A postwar house often still has the entrance cable and flashing it was built with. On a fourplex, one service entrance tends to feed every apartment, so a bent mast can black out the whole building. We check the full entrance, and you get a price before we unbolt anything.',
  emergencyParagraph:
    'Limb strikes that leave the mast dangling, a weatherhead fizzing with sparks or half the rooms suddenly without lights are the jobs we move to the top. Whatever wire has fallen, assume it’s live, keep the kids back and ring Duke Energy Ohio. The house end usually gets fixed the same day, weekends as well.',
  commonIntro:
    'Postwar houses sit beside fourplexes on most streets here, and on both we tend to find one of these four problems first.',
  localFaqs: [
    {
      q: 'Who books a mast repair for a rental in Golf Manor when the tenant reports flickering lights?',
      a: 'The landlord does. Under ORC 5321.04, an Ohio landlord keeps the electrical systems they provided in good and safe working order, and a bent mast falls inside that. The tenant’s part is to report it. We fix masts, not leases, and on a two-family we sort out access with both households.',
    },
    {
      q: 'Why is there rust on the meter box of my house in Golf Manor?',
      a: 'Usually water is getting in higher up. A loose weatherhead lets rain run down inside the entrance cable into the meter box and on toward the panel, where it corrodes the connections out of sight. We trace it, replace what’s corroded and flash the roof penetration as part of the job.',
    },
  ],
  overrides: {
    ctaLine: 'Mast work on fourplexes and postwar houses in Golf Manor',
    band1Heading: 'Signs You Need Service Mast Repair in Golf Manor',
    commonSituations: [
      'A mast on a fourplex leaning off true after a windy night, with lights flickering in every unit',
      'Orange streaks on the siding under the mast fittings of a 1950s house',
      'A meter box on a postwar house tipping away from the wall at the top',
      'Insulation on the conductors gone cracked and brittle where they leave the weatherhead',
    ],
    proseSections: [
      {
        title: 'Repair or Replace Your Service Mast in Golf Manor',
        body: 'We keep a mast if the pipe is straight and only the small stuff has failed, like a strap pulled out of the siding, a weatherhead with no seal left or flashing cracked at the shingles. We swap the mast when the pipe has a kink, rust has eaten into it or a limb has flattened it. Entrance cable with chalky or split insulation is never patched; it comes out. On a postwar house in Golf Manor, the plan follows what we find at the panel and meter socket, and if the old wiring inside is part of the problem, we’ll talk about home rewiring.',
      },
      {
        title: 'Storm Damage to Service Masts in Golf Manor',
        body: 'Storms start most of these jobs. The wires from the street are anchored at the pole and at your house, and when a limb drops across them, the house end gives first, so your mast takes the bend. Wind does the same damage slowly, working the pipe a little with each gust. Once the pipe tilts, the seal at the shingles cracks and the wire bracket pulls out, rain follows the pipe down, and the utility won’t reconnect until it’s fixed. Because the mast belongs to the house, that’s a claim for your own house insurance, not Duke. After a storm, walk to the curb and look at the mast, which should be upright, with the weatherhead tight and the meter box flat.',
      },
      {
        title: 'The Utility’s Side and Yours in Golf Manor',
        body: 'The line from the pole and the meter belong to Duke Energy Ohio. Your property starts where the overhead wires end at the house, and it covers the mast, weatherhead, riser, entrance cable and meter box. Duke pulls the service, we do the electrical work in what is usually a single day, Hamilton County inspects it for the village, and Duke puts the power back. Booking the permit with the job keeps those visits close.',
      },
    ],
    whyTitle: 'Why Homeowners and Landlords in Golf Manor Choose Us for Mast Repair',
    whyParagraph:
      'Every visit covers the full service entrance. Our licensed electricians bring the mast back to code, reseal the roof hole and get the permit in at booking, and you approve the price first.',
    sharedFaqs: [
      {
        q: 'How much does service mast repair cost in Golf Manor?',
        a: 'Expect one fixed number once we’ve walked the entrance from meter to roof. A tightened strap and a resealed weatherhead come in well under a fresh mast, and how much cable, flashing and county permit work is involved moves it too. Nothing starts until you say so, and qualifying homeowners may finance.',
      },
      {
        q: 'How long does a mast repair take in Golf Manor?',
        a: 'We’re usually on and off the house in a single day. The bigger stretch is Duke’s, since it pulls the service before we start and won’t restore it until the county inspection passes. Getting that inspection booked at the same time as the job shortens the whole thing.',
      },
      {
        q: 'Can a storm damage the service mast on my house?',
        a: 'Yes, and it’s the most common cause we see. A branch on the overhead wires drags the mast over, while wind works it loose slowly. Either way the roof seal and wire bracket open up, rain follows, and Duke keeps the power off until we’ve repaired the mast.',
      },
    ],
  },
};
