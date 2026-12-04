import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const evanston: LocationServiceCopy = {
  localParagraph:
    'Inherit an older house in Evanston, or leave one empty for a season, and the lights may not come back with a phone call. The utility needs a licensed electrician’s repair of the service and, nearly every time, an inspector’s approval. Census figures date roughly seven of every ten homes in the neighborhood to before 1940, which means the panel, the socket and the ground wire could all be originals that would fail today. We go over the whole thing and set a written price before work.',
  emergencyParagraph:
    'With the service off, there’s no furnace, no air conditioner and no sump pump working below the house, so the trouble grows the longer it waits. Keep clear of a meter box that has torn loose, and when a wire is down, hold everyone back and ring 911 and Duke Energy Ohio before anyone else. In Evanston, our electricians reach most calls the same day, weekends as well.',
  commonIntro:
    'In the pre-war houses, two-families and apartment buildings around Evanston, these are the usual reasons a service gets cut or refused:',
  localFaqs: [
    {
      q: 'Why does only half of my house in Evanston have power?',
      a: 'Half working and half dead almost always points to a lost leg on the incoming service, either where the drop meets the house or inside the panel. Don’t leave it that way, because when a house runs on one leg, motors and electronic controls, the furnace blower and the refrigerator among them, take odd voltages, and that can damage them.',
    },
    {
      q: 'Who pays to repair the meter box on a rental in Evanston?',
      a: 'The landlord. The utility stops at its line and meter, and everything from the meter enclosure through the mast, roof cap and breaker panel belongs to the building, meter box included. In Ohio, ORC 5321.04 holds owners to keeping the electrical systems they furnish safe and repaired. Renters should put the problem in writing so the owner can book us. We restore power, not leases.',
    },
  ],
  overrides: {
    ctaLine: 'Power reconnected for older and inherited houses in Evanston',
    band1Heading: 'Common Causes of Electricity Disconnection in Evanston',
    commonSituations: [
      'An inherited pre-war house whose service has been off since the last owner left',
      'A two-family panel red-tagged for live conductors showing',
      'A meter socket that ran warm for decades until it finally scorched',
      'Half the rooms dark after one leg failed inside an old panel',
    ],
    proseSections: [
      {
        title: 'Getting Your Power Reconnected in Evanston',
        body: 'In a dark pre-war house, we check the service end to end, cap and mast at the top, then the cable, the socket, the panel and the grounding. The scope and permit come out of that. The city contracts Inspection Bureau, Inc. (IBI) to review and inspect electrical work, and our inspection request goes in on the same day as the booking, because the inspector’s visit, not the repair, usually ends the outage. We also bring bonding and grounding to current code, cause or no cause. After the meter is set, power returns breaker by breaker, and old wiring that may one day want a rewire gets a written mention.',
      },
      {
        title: 'Red Tags and Utility Disconnects in Evanston',
        body: 'Tags on the older houses here usually come down to a worn-out panel, no ground or live wiring left bare, and they tell the utility one thing: keep it off. Making the hazard look tidier won’t change that. What does is a licensed electrician correcting the root problem, followed by an inspector’s signature. Keep the tag or hanger for us so the reason is in hand; if it’s gone, we start from the service entrance. A meter the utility has locked or removed stays as it is, because under Ohio law meddling with metering equipment is a criminal offense, and it would put power into wiring judged unsafe.',
      },
      {
        title: 'Vacant Homes and Service Upgrades in Evanston',
        body: 'Estates and slow sales can leave a house here dark for a long stretch, so before re-energizing one we look harder, because pre-war panels and grounds can trail the code by decades. One house clears with a quick check while the next needs a new panel, and you hear which once we’ve seen it. On original equipment, a like-for-like rebuild only holds until you end up paying for labor, permit and inspection again, so we quote an upgrade alongside it and let you compare the two.',
      },
    ],
    whyTitle: 'Why Homeowners and Landlords in Evanston Choose Us for Disconnection Repair',
    whyParagraph:
      'Old houses lose heat and their sump pumps when the service dies, which leaves the family cold and the basement unprotected, so we move fast. Our licensed electricians do whatever repair the utility is holding out for, handle the permit and the inspector, and agree the price with you first.',
    sharedFaqs: [
      {
        q: 'What should I expect to pay for disconnection repair in Evanston?',
        a: 'The bill depends on what broke. Swapping a scorched socket takes far less than rebuilding the entire service, and the diagnosis tells us which you’re facing. You agree a flat rate on paper before work starts, and the utility bills its own charges, if any, apart from ours. Qualifying homeowners can finance it.',
      },
      {
        q: 'How long will the power be off at my house in Evanston?',
        a: 'Expect our repair to fit in a single day. The wait after that belongs to the inspector, who keeps a separate diary. Because we ask for the inspection when you book, not when we finish, the approval tends to follow closely and the meter goes back sooner.',
      },
      {
        q: 'Can I take the lock off the meter myself?',
        a: 'Please don’t. Removing the lock or reseating the meter is tampering with utility property, which Ohio treats as a criminal offense, and it would also send power straight back into the fault that got you cut off. Let us repair it, and we’ll arrange for the utility to reconnect.',
      },
    ],
  },
};
