import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const westEnd: LocationServiceCopy = {
  localParagraph:
    'Nearly nine households in ten rent in the West End, Census figures show, and almost two homes in five date from 1939 or earlier. Between the apartment buildings stand Italianate rowhouses and doubles, especially around Betts-Longworth, many with a mast rising through the roof and cable inside it that has weathered for decades. So most mast calls here come from owners and landlords. We inspect the building’s whole service entrance, cap to panel, and the owner approves a price before we start.',
  emergencyParagraph:
    'Picture a limb that pulled the mast off a rowhouse front, a cap fizzing with sparks, or an apartment where only half the outlets work. Keep back from any line on the sidewalk, which may be live, and let Duke Energy Ohio know, since the line is theirs. Tenants should also tell their landlord, who arranges the repair. We usually reach the building side the same day, weekends included.',
  commonIntro:
    'In the rowhouses, doubles and older buildings of the West End, owners tend to call about these four:',
  localFaqs: [
    {
      q: 'Does the historic district change how mast work is done in the West End?',
      a: 'Sometimes. The Betts-Longworth area is a locally designated historic district, where the Historic Conservation Board must issue a Certificate of Appropriateness for exterior changes, so we talk to the city before touching anything visible on a rowhouse front. Separately, Inspection Bureau, Inc. (IBI) reviews and inspects the electrical permit, which we file at booking.',
    },
    {
      q: 'My tenant says the lights flicker at my rental in the West End. Who arranges the repair?',
      a: 'That’s yours, as the owner. Ohio’s ORC 5321.04 leaves the landlord on the hook for keeping supplied electrical systems safe and working. We handle masts, not leases. Pass on what the tenant saw, and we’ll look the service entrance over and quote before touching it.',
    },
  ],
  overrides: {
    ctaLine: 'Mast repair for rowhouses, doubles and rentals in the West End',
    band1Heading: 'Signs You Need Service Mast Repair in the West End',
    commonSituations: [
      'A mast leaning off the roofline of an Italianate rowhouse after a storm',
      'Rust tracks down the front wall below the weatherhead clamps',
      'Both units of a double flickering whenever the wind gets up',
      'A meter box on an older building working loose from the wall',
    ],
    proseSections: [
      {
        title: 'Repair or Replace Your Service Mast in the West End',
        body: 'The masts we see in the West End are mostly on older buildings, so the inspection decides, not a guess from the date over the door. A plumb, well-anchored pipe with only a loose strap, a cap wanting fresh sealant or tired flashing gets that fault put right. Bent, rusted or storm-twisted masts are replaced, and service cable with a cracked or chalky jacket goes too, always. We plan the work after opening the panel and meter socket, so the new mast suits what the building actually has. In buildings this old, rewiring sometimes comes up, and the owner hears it from us plainly.',
      },
      {
        title: 'Storm Damage to Service Masts in the West End',
        body: 'Storms account for most of the mast damage we see in the West End. Picture a branch draped across the line feeding a row of attached houses: the pole doesn’t care, but the mast on the end house gets dragged sideways, and gusty spells do the same thing more slowly. Real harm starts when that bend opens the seal at the roof or slackens the anchor for the line, because rain gets in and the utility holds off reconnecting until it’s repaired. On the owner’s side, storm damage goes to insurance, not the utility. After a storm, an owner can cross the street and look back to see whether each mast stands straight.',
      },
      {
        title: 'The Utility’s Side and Yours in the West End',
        body: 'On a rowhouse, the handover point is the anchor where the utility’s line grabs the brick or siding. Back toward the pole, including the meter, it’s the utility’s property. The cap, the mast through the roof, the riser, the cable in it and the meter housing are the owner’s. A repair on the owner’s side runs in a set order: a shutoff, our part done in a single day as a rule, the inspection, then the reconnect. Power can’t return until that inspection passes, which is why the permit goes in at booking.',
      },
    ],
    whyTitle: 'Why Rowhouse Owners and Landlords in the West End Choose Us for Mast Repair',
    whyParagraph:
      'Rowhouses and older buildings are familiar ground for our licensed electricians. Each job gets a look from the weatherhead to the panel, then a mast set to code and a sealed roof opening, with the permit filed at booking and the price agreed first.',
    sharedFaqs: [
      {
        q: 'What decides the price of mast work on a rowhouse in the West End?',
        a: 'We inspect the service entrance and hand the owner a single flat figure. The size of the job drives it, since a reseal is minor and a new mast larger, and the amount of cable and flashing plus the permit all count. Work begins after approval, and financing is available for qualifying owners.',
      },
      {
        q: 'How long are tenants without power during mast repair?',
        a: 'In most cases our electrical work takes a single day. How long the building actually sits dark depends on three appointments, the utility’s shutoff, the inspection and the utility’s return, because power waits on a pass. Booking the inspection with the job keeps the tenants’ time without power as short as possible.',
      },
      {
        q: 'Are storms the main cause of mast damage on rowhouses?',
        a: 'Yes, in our experience. A limb lying across the line bends the mast, the flashing at the roof can split, and rain finds a path down inside the entrance cable to the meter. Strong wind leans one gradually as well. Storm damage on the owner’s side goes through insurance, not the utility.',
      },
    ],
  },
};
