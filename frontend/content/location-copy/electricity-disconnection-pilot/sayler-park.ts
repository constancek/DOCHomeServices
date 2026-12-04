import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const saylerPark: LocationServiceCopy = {
  localParagraph:
    'Sayler Park, the city’s westernmost neighborhood, hands us a lot of old houses that have sat dead after an inheritance, a sale or a gap between tenants. Before the utility will put power back on one, our licensed electrician repairs the owner’s side and the electrical inspector, nearly every time, approves it. About half the homes here date from 1939 or earlier, Census figures show, so first-generation panels, thin grounding and sockets that have run warm for decades are what that inspector studies. We diagnose, then quote on paper.',
  emergencyParagraph:
    'Lose the service to a house in Sayler Park and the furnace, the air conditioner and the sump pump all fall silent at once. While you wait, give a meter box torn from the siding plenty of room, and leave any downed wire between the hill and US-50 to 911 and Duke Energy Ohio first. An electrician reaches most calls that day, including Saturday and Sunday.',
  commonIntro:
    'Between the old houses under the hill and the busy stretch of US-50, these are the disconnections we handle most in Sayler Park:',
  localFaqs: [
    {
      q: 'Who pays to fix storm damage to the mast on a house in Sayler Park?',
      a: 'Usually the owner, through their insurer, rather than the utility. The utility owns the line and the meter, but the meter box, mast, weatherhead, entrance cable and panel belong to you, which surprises most people. That is why storm damage to them is an insurance question. We can’t say what your policy covers, but we price the repair in writing.',
    },
    {
      q: 'What should a renter in Sayler Park do when the power is cut?',
      a: 'Tell the landlord what happened in a dated email or letter, keep it, and photograph the tag before it goes missing. Ohio’s landlord statute, ORC 5321.04, covers the electrical systems an owner provides, so fixing the service falls to them. They book us; we handle the wiring and leave the lease alone.',
    },
  ],
  overrides: {
    ctaLine: 'Disconnection repair for older and inherited houses in Sayler Park',
    band1Heading: 'Common Causes of Electricity Disconnection in Sayler Park',
    commonSituations: [
      'An inherited house from before the war, dark long enough that the utility wants the service checked',
      'A meter socket on an old frame house with melted plastic and heat marks',
      'A two-family red-tagged for grounding that falls well short of current code',
      'A limb off the hillside trees that pulled the drop and bent the mast',
    ],
    proseSections: [
      {
        title: 'Getting Your Power Reconnected in Sayler Park',
        body: 'Sayler Park is inside the city limits, so Inspection Bureau, Inc. (IBI) does the electrical permit review and the inspection, and waiting for its inspector is normally the longest stretch without power. We ask for a date as soon as you book. Then comes a proper diagnosis, from the spot where the drop lands on the house to the ground rod in the yard, which fixes the scope of work and the permit. Bonding and grounding are corrected to present code. Once the meter is in, the house comes back one circuit at a time, with notes on anything to watch, aluminum branch wiring for instance.',
      },
      {
        title: 'Red Tags and Utility Disconnects in Sayler Park',
        body: 'Old houses in Sayler Park get tagged mostly for grounding that is missing or failed, an unsafe panel or bare conductors, and now and then for wiring added years ago with no permit behind it. A tag forbids anyone to energize the service. It lifts only once our licensed electrician corrects what earned it and an inspector approves that correction; hiding the obvious hazard achieves nothing. The tag or door hanger tends to name the reason, so save it. A meter that has been locked or removed belongs to the utility, and interfering with it is a criminal offence in Ohio that would also energize wiring already ruled unsafe.',
      },
      {
        title: 'Vacant Homes and Service Upgrades in Sayler Park',
        body: 'Plenty of houses in Sayler Park still carry their original service, and one that sat dead through a long vacancy gets extra caution before it is switched on. A short inspection may clear it, or a new panel may be due, and we decide once we have looked. Rebuilding an original service only to pay labor, permit and inspection again soon makes little sense when an upgrade costs about the same, so both prices go on the quote.',
      },
    ],
    whyTitle: 'Why Homeowners and Landlords in Sayler Park Choose Us for Disconnection Repair',
    whyParagraph:
      'In Sayler Park, a pre-war house loses heat and its sump pump the moment the service goes, and we answer on that basis. Licensed electricians make the required repair, file the permit, meet the inspector and settle the price first.',
    sharedFaqs: [
      {
        q: 'What does it cost to fix a disconnected service in Sayler Park?',
        a: 'The failure decides it. A burned socket on an old frame house is a small day, while a whole new service on a pre-war house is a big one. Because the range is that wide, we diagnose first, and then you see one flat number on paper before we touch anything. The utility bills its own charges separately. Qualifying homeowners can finance.',
      },
      {
        q: 'How long until a house in Sayler Park has power again?',
        a: 'Our repair often fits inside a single day, but the inspection date, which the inspector controls, usually sets the overall wait. The request therefore goes in at booking, because of everything we can do, that step keeps an outage shortest in Sayler Park.',
      },
      {
        q: 'Can I break the meter seal to get power back in Sayler Park?',
        a: 'No. Seals, locks and meters are the utility’s, and Ohio makes it a crime to tamper with them. The cut also happened because something on your side was found unsafe, and forcing power back before the repair brings that hazard straight back into the house.',
      },
    ],
  },
};
