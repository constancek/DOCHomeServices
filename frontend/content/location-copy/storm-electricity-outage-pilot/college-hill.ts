import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const collegeHill: LocationServiceCopy = {
  localParagraph:
    'A generator can keep the fridge and sump pump going at a house in College Hill while it waits for a storm repair, as long as the generator stays outdoors and never feeds the panel without a transfer switch. The repair itself almost always lands on parts the owner pays for, and here those parts tend to be old: Census tallies show 1,659 of the 4,692 homes at its core predate 1940, with most others built from the 1940s through the 1960s, so original masts and panels are common. Photos come first, then a price you okay.',
  emergencyParagraph:
    'A storm that cuts your supply also stops the furnace, the air conditioner and the pump guarding the basement, sometimes in the middle of a downpour. If a line is down, back away from it and ring 911, then the utility, before calling anyone else. Calls pile up after a storm and tomorrow’s calendar fills by breakfast, but most callers still see us that same day, Saturdays and Sundays included.',
  commonIntro:
    'Houses from before the war and from the 1950s and 1960s make up most of College Hill, and storm calls there tend to look like these.',
  localFaqs: [
    {
      q: 'How do I run a generator safely in College Hill while I wait for the repair?',
      a: 'Run it outdoors only, well back from doors and windows, with heavy-duty cords running to each appliance. Unless there is a transfer switch, keep it off every wall outlet and away from the panel, because it can energize the utility line and kill a lineworker. If you want a safe way to feed the house next time, we can quote a transfer switch while we’re there.',
    },
    {
      q: 'I’m a landlord in College Hill with a unit left dark by the storm. What do I need to know?',
      a: 'Ohio’s landlord statute, ORC 5321.04, expects you to keep the electrical systems you supplied safe and working, so a dark unit needs quick attention. Ask tenants to put the problem in writing and attach photos. Our work stops at the service, the lease stays yours, and you receive the photos plus an itemised invoice for the insurer.',
    },
  ],
  overrides: {
    ctaLine: 'Storm repairs for pre-war and mid-century homes in College Hill',
    band1Heading: 'Storm Damage We Repair in College Hill',
    commonSituations: [
      'A 1950s mast leaning off the roof after a limb tugged hard on the drop',
      'Original entrance cable crushed under a fallen branch, which gets replaced, never taped',
      'A meter box hanging off the side of a pre-war house by its conduit',
      'Breakers in an older panel ruined by a surge though the outside shows nothing',
    ],
    proseSections: [
      {
        title: 'When Your House Stays Dark After a Storm in College Hill',
        body: 'Most people notice from a dark hallway, as the house next door lights up. Duke Energy Ohio looks after the poles, the span of wire reaching your eaves and the meter, and its repair work ends there. Ownership passes to you at the weatherhead and carries down the mast and its fittings to the meter enclosure and the panel, which startles nearly everyone who learns it. That split matters after a storm, because crews won’t put power onto a ripped-off enclosure or a bent mast until your side is repaired. Once we fix it, Inspection Bureau, Inc. (IBI) inspects the electrical work for the city, and only then does the utility restore service.',
      },
      {
        title: 'Storm Safety Before the Repair in College Hill',
        body: 'Handle every downed wire as if it’s live, even when it makes no sound, and keep children and pets inside. Leave limbs that landed on a line where they are and ring 911 and the utility first, since a wire on the ground isn’t an electrician’s call to make. The generator stays outdoors and off the house wiring unless a transfer switch is fitted. If the main breaker trips a second time, quit resetting it, because each attempt drives fault current through equipment that may already be damaged. Phone about meter or mast damage before starting on the branches, since slots go early.',
      },
      {
        title: 'Surge Damage After a Storm in College Hill',
        body: 'Lightning landing close by frequently leaves a bigger bill than the blackout itself, because its surge chases through anything plugged in and settles on furnace boards, heat pump inverters, ovens and TVs. An older breaker box in College Hill can also hide burnt breakers behind a cover that looks fine. While your service is being rebuilt after a storm, it makes sense to add a whole-home surge protector at the panel, the least costly protection we put in.',
      },
    ],
    whyTitle: 'Why Homeowners and Landlords in College Hill Call Us After a Storm',
    whyParagraph:
      'A storm-dark house jumps the queue for our licensed crews. They photograph each break for your insurer, rebuild the mast, meter base or service cable, walk the inspector round, and fix the price before a single tool comes out.',
    sharedFaqs: [
      {
        q: 'Why is the street lit up but my house in College Hill still dark?',
        a: 'Utility crews mend the lines they own and stop at the meter. A damaged meter box, mast or weatherhead stays disconnected until a licensed electrician repairs it and an inspector passes it. We handle that work and the permit paperwork, after which the utility can reconnect the house.',
      },
      {
        q: 'What do I need for an insurance claim after storm damage in College Hill?',
        a: 'An adjuster looks for photographs taken while the damage is untouched, then an itemized bill for what we did. Storm damage from the weatherhead to the panel is the homeowner’s to claim on their own policy, not something the utility settles, so those two records carry the claim. You get both from us before we leave the job.',
      },
      {
        q: 'How soon can someone come after a storm in College Hill?',
        a: 'Ring early. Once a big storm clears, phones ring all over Cincinnati at the same moment and we book strictly in turn. Most callers still see one of our electricians that same day, weekends too, and a typical repair finishes in a single day.',
      },
    ],
  },
};
