import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const california: LocationServiceCopy = {
  localParagraph:
    'California sits where the Little Miami meets the Ohio, at the far southeast corner of Cincinnati. Census figures show nearly every home here is a detached house and close to nine in ten are owner-occupied, with the median house dating from 1968. Masts on houses from that era have faced decades of weather at the weatherhead seal and roof flashing, and one limb on the wires is often enough to finish them. We inspect the full entrance and settle the price before starting.',
  emergencyParagraph:
    'Some calls can’t wait until tomorrow. A mast knocked off the wall by a falling branch, sparks around the weatherhead and half the house going dark all count. Keep people away from any line that has come down and let the utility know, as it might still be energized. We repair your side same day on most calls, weekends included.',
  commonIntro:
    'Along Kellogg Avenue and the side streets of California, these are the mast signs we watch for:',
  localFaqs: [
    {
      q: 'Who inspects mast work in California, given it’s inside Cincinnati?',
      a: 'Because it’s inside city limits, electrical permits in California are reviewed and inspected by Inspection Bureau, Inc. (IBI) under contract with Cincinnati. Our office files that permit at booking and gets the inspection on the calendar, and the utility puts the power back once the inspector approves.',
    },
    {
      q: 'What do rust streaks below the mast fittings mean on a house in California?',
      a: 'They usually mean a seal has been leaking for a while. Water getting in at the top can travel inside the cable down to the meter box and panel and corrode connections nobody sees. We find how far it’s gone, swap out the damaged cable and flash the roof penetration.',
    },
  ],
  overrides: {
    ctaLine: 'Mast repair for owner-occupied houses in California',
    band1Heading: 'Signs You Need Service Mast Repair in California',
    commonSituations: [
      'Brown rust lines running down from the fittings on a 1960s mast',
      'Chalky, cracked insulation along the cable on the side of the house',
      'A weatherhead pried away from the wall after a branch brushed the wires',
      'A pipe leaning off true above an aging roof',
    ],
    proseSections: [
      {
        title: 'Repair or Replace Your Service Mast in California',
        body: 'For a 1960s house, we size up the pipe and the cable as two separate questions. A straight, firm mast normally needs only a targeted fix, perhaps a fresh strap, a resealed weatherhead or new flashing where it meets the roof. A pipe that is bent, rusted through or storm-damaged gets replaced. Cable with cracked or chalky insulation is never patched, only replaced. In California, any replacement follows a look at your panel, meter socket and cable, and if the indoor wiring shows its years, home rewiring is something we’ll bring up.',
      },
      {
        title: 'Storm Damage to Service Masts in California',
        body: 'In California, most of the mast calls we take follow rough weather. Let a limb come down on the wires to your house and the pull travels to the pipe on your roof; the pole was built heavier and shrugs it off. A gusty season can coax the pipe over too. It matters once the tilt cracks open the roof boot or drags the wire clamp loose, since rain gets inside and the power company won’t re-energize. Storm damage on the homeowner’s side is a question for your insurer, not the utility. When limbs come down, step into the yard and check that the weatherhead still hugs the wall.',
      },
      {
        title: 'The Utility’s Side and Yours in California',
        body: 'Two things belong to Duke Energy Ohio, the line from the pole and the meter, while the pipe, weatherhead, riser, cable and the box holding the meter belong to whoever owns the house. Repairs on the owner’s side follow a set order: Duke shuts off the service first, our crew generally needs a single day, an inspector then reviews the work, and Duke restores power after a pass. Because the inspection has to happen before power comes back, the permit is filed the day you book.',
      },
    ],
    whyTitle: 'Why Homeowners in California Choose Us for Mast Repair',
    whyParagraph:
      'On owner-occupied houses near the river, our licensed electricians inspect every part of the entrance and repair or replace the mast to code. They flash where the pipe passes through the roof, and we file the permit and quote first.',
    sharedFaqs: [
      {
        q: 'Is there a flat price for fixing a mast in California?',
        a: 'Yes, once we’ve inspected the entrance. The figure turns mostly on whether the mast is saved or replaced, then on how much cable and flashing gets renewed, with the permit folded in. You approve that number before a wrench comes out, and homeowners who qualify can finance.',
      },
      {
        q: 'From start to finish, how long does a mast job take?',
        a: 'Count on a single day for the electrical part. The rest belongs to the utility, which switches you off before we arrive and back on once the inspector has passed the job. Because we ask for that inspection on booking day, the outage is no longer than it needs to be.',
      },
      {
        q: 'How can I tell if a storm has damaged my mast?',
        a: 'Usually you can see it from the yard: a pipe leaning off true, a weatherhead pulled from the wall or a meter box tipped away from the siding. Most of these follow a limb landing on the wires during a storm. Don’t let it sit, because once the roof seal loosens, water starts getting in. Your homeowner’s insurance, not the utility, deals with damage on your side.',
      },
    ],
  },
};
