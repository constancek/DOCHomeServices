import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const carthage: LocationServiceCopy = {
  localParagraph:
    'A call from Carthage often starts with half the lights out, which usually means one leg of the service has gone, either at the drop or inside an old panel. If the meter has also been pulled, Duke Energy Ohio won’t reconnect until a licensed electrician sets the owner’s side right and, usually, an inspector approves. Roughly two homes in three in this Mill Creek valley neighborhood predate 1940, Census figures show, so first-generation panels and weak grounds are routine. You get a written price before any tools come out.',
  emergencyParagraph:
    'Once the meter is out, the furnace blower, air conditioner and basement sump pump are all dead, and the losses mount daily. Even so, don’t touch or stand under a meter box sagging off the wall, and treat a downed wire as live, with 911 and the utility called first. In Carthage, we reach most calls the same day, including weekends.',
  commonIntro:
    'Carthage has pre-war houses, doubles and a few larger apartment buildings along its main streets, and these causes come up most:',
  localFaqs: [
    {
      q: 'Is it safe to keep using the half of my house in Carthage that works?',
      a: 'Not for long. With one leg missing, motors and control boards in the furnace, refrigerator and washer see voltages they were never built for. Switch off what you can and get it diagnosed soon; most of the time the break is up at the drop or inside the panel.',
    },
    {
      q: 'What should a renter in Carthage do about a disconnection notice?',
      a: 'Photograph the notice, then give the landlord a dated written copy. Ohio’s ORC 5321.04 obliges landlords to keep the electrical systems and fixtures they provided in safe working condition. Booking the electrician is the owner’s call. We repair the service, not the lease, and we schedule as soon as the owner rings.',
    },
  ],
  overrides: {
    ctaLine: 'Dead services and red tags sorted out for older houses in Carthage',
    band1Heading: 'Common Causes of Electricity Disconnection in Carthage',
    commonSituations: [
      'Lights out in half the rooms after a leg failed in a panel from another era',
      'Melted plastic on the meter socket of a house built before the war',
      'A red tag naming missing grounding on a service nobody had ever updated',
      'A family house that stood vacant for a long stretch, now needing a look before power',
    ],
    proseSections: [
      {
        title: 'Getting Your Power Reconnected in Carthage',
        body: 'Half a house without power still gets a whole-service test from us, because pre-war houses here tend to hide more than one fault. We read the weatherhead, mast, entrance cable, meter socket, panel and each ground and bond before deciding between a socket, a mast and a new panel, and before filing its permit. Grounding and bonding go to current code, since the inspector will check them. In the city, Inspection Bureau, Inc. (IBI) reviews and inspects electrical permits, and we book their visit with the repair so the reconnect isn’t left waiting. After the reconnect, circuits return singly, and anything like aluminum branch wiring is noted in writing.',
      },
      {
        title: 'Red Tags and Utility Disconnects in Carthage',
        body: 'Plenty of owners here first hear where the ownership line sits on the day a tag goes up. The utility’s responsibility stops at its line and its meter, and past that, the box, mast, weatherhead, riser and panel are the homeowner’s. The red tag forbids energizing any of it, commonly because a panel is unsafe, a ground is missing or live parts are exposed. Making things look tidier won’t remove it; only a corrected cause plus a passed inspection will. Keep the tag, since it normally says why it went up. The meter is a separate matter: a locked meter is the utility’s, and Ohio law makes tampering with one a criminal offense.',
      },
      {
        title: 'Vacant Homes and Service Upgrades in Carthage',
        body: 'An estate, a slow sale or a long gap between tenants can leave an old house here unpowered for ages. We bring that kind of service back gingerly, as pre-war panels and grounds are often well short of code. Sometimes a short inspection is all it takes and sometimes the panel has to go, and you hear which after we look. Because restoring the old setup and installing a correctly sized modern service take the same labor, permit and inspection, we quote both so you can compare.',
      },
    ],
    whyTitle: 'Why Homeowners and Landlords in Carthage Choose Us for Disconnection Repair',
    whyParagraph:
      'In Carthage, a pulled meter means a basement sump pump that won’t run and a furnace that won’t fire, so we move fast. Licensed electricians make the repair, file the paperwork, meet the inspector and quote before starting.',
    sharedFaqs: [
      {
        q: 'What should I budget to restore power to a house in Carthage?',
        a: 'The fault decides it. Replacing one meter base on a pre-war house and rebuilding the service from the roof down are days apart in work, so we price only after diagnosing. That price is a flat rate in writing, yours to approve first, and the utility bills its own fees. Qualifying homeowners can finance.',
      },
      {
        q: 'How long is the wait for reconnection in Carthage?',
        a: 'Plan on our repair taking a single day in most cases. The inspector’s calendar governs what comes after, and we can’t speed that up directly. What we can do is request the visit the day you hire us, which trims the outage more than any other step.',
      },
      {
        q: 'Can I put the meter back myself in Carthage?',
        a: 'Leave it where the utility left it. Meters and their locks are utility property, and in Ohio tampering with them is a criminal offense. The bigger issue is the fault the service was cut for, which is still there until we fix it, and that same fault is why a main breaker that trips the instant you reset it means you should stop trying.',
      },
    ],
  },
};
