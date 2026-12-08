import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const westwood: LocationServiceCopy = {
  localParagraph:
    'Westwood is Cincinnati’s biggest neighborhood by population and area, and its houses mostly arrived between the 1940s and the late 1970s; Census figures put just a fifth of homes before 1940. Close to two households in three rent, while a third of homes stand alone as detached houses. Whichever kind you have, age is what we watch: on a house from the 1950s or 1960s, the pipe up the side wall and the cable inside it may never have been swapped. We trace the whole entrance, cap to meter, and quote before lifting a tool.',
  emergencyParagraph:
    'A limb that wrenched the pipe off the siding, crackling or sparks up at the cap, or lights gone in half the rooms all count as urgent. If wires are lying in the yard, they may still carry power, so keep everyone away and phone Duke Energy Ohio. The utility handles its own lines, and for your side of the hookup, we’re usually out the same day, weekends included.',
  commonIntro:
    'Owners of Westwood’s houses and apartment blocks tend to notice one of these first:',
  localFaqs: [
    {
      q: 'Can a tenant in Westwood call you about a leaning mast?',
      a: 'Your landlord or the management office has to book it, so send them the details in writing for a record. Ohio’s landlord law, ORC 5321.04, puts the duty of keeping supplied electrical systems safe and working on the owner. We handle the mast, not the lease, so booking and price approval sit with the owner.',
    },
    {
      q: 'Who signs off on mast work for an address in Westwood?',
      a: 'Inspection Bureau, Inc. (IBI) handles electrical plan review and inspections for the City of Cincinnati, which covers nearly every street of Westwood. A small corner near Werk Road sits outside city limits, and there we confirm the right office first. Either way, the permit goes in the day you book.',
    },
  ],
  overrides: {
    ctaLine: 'Bent mast and weatherhead repair for houses and rentals in Westwood',
    band1Heading: 'Signs You Need Service Mast Repair in Westwood',
    commonSituations: [
      'The pipe on a 1960s house tipping toward the gutter after a gusty night',
      'Insulation flaking off the wires where they leave the cap',
      'A brown streak down the wall under the mast of a small apartment building',
      'A meter can tilted out from the siding at its bottom edge',
    ],
    proseSections: [
      {
        title: 'Repair or Replace Your Service Mast in Westwood',
        body: 'Since a lot of the houses here were framed between the 1940s and the 1970s, we expect original parts more often than not. Where the pipe still stands plumb, the fix is usually small, such as a new strap, fresh sealant at the cap or a reworked boot where it exits the roof. Kinks, rust that has eaten into the pipe, or a mast folded by a limb all call for a new one. Stiff, crumbly or chalky cable never gets patched. We size the replacement only after opening the panel and the meter socket, and if the house wiring itself looks tired, we’ll show you.',
      },
      {
        title: 'Storm Damage to Service Masts in Westwood',
        body: 'Wind and falling branches cause most of the bent masts we straighten in Westwood. Picture a limb draped across the overhead wires to your house: the pole shrugs it off, so the strain travels to the pipe on your wall instead, and months of gusts can lean it the same way. Once the roof boot or the clamp holding the wires pulls loose, rain finds a path in, and the utility won’t restore service until that’s sorted. The bill follows the equipment, so storm damage on the owner’s side goes to insurance, not the utility. After a rough night, stand at the curb to see that the pipe is plumb and the meter can sits snug.',
      },
      {
        title: 'The Utility’s Side and Yours in Westwood',
        body: 'The utility’s property ends where its overhead wires clamp onto your house, and it owns the meter. The weatherhead, the mast and riser pipe, the entrance cable inside and the meter can all belong to whoever owns the building. On job day the utility pulls the power, we usually finish in a single day, an inspector looks it over, and the utility turns things back on. Filing the permit when you book keeps that last step from dragging.',
      },
    ],
    whyTitle: 'Why Homeowners and Landlords in Westwood Choose Us for Mast Repair',
    whyParagraph:
      'Owners here get a licensed electrician who checks the cap, pipe, cable, meter can and panel before quoting, then rebuilds or replaces the mast to code, seals the roof boot and files the permit before the utility shows up.',
    sharedFaqs: [
      {
        q: 'How do you price a mast job in Westwood?',
        a: 'It’s one flat number, given once we’ve looked at everything from the cap to the panel. A strap and a reseal costs far less than a new pipe, and the length of cable to replace, the roof flashing and the permit all move it. Nothing starts until the owner says yes, and qualifying homeowners can finance.',
      },
      {
        q: 'How long will the power be off for mast work in Westwood?',
        a: 'Our part normally wraps up inside a single day. What stretches the time without power is waiting on the utility to cut it, the inspector to pass the work and the utility to come back, in that order. We line up the inspection when you book, which trims that gap more than anything.',
      },
      {
        q: 'Is a storm usually behind a mast that leans?',
        a: 'Most of the time, yes. A branch hung on the overhead wires drags the pipe sideways, which can tear the roof boot and let rain wick down the cable into the meter base. Steady wind leans one more slowly. On the owner’s side, that’s a claim for your insurer to look at, not the utility.',
      },
    ],
  },
};
