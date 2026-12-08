import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const amelia: LocationServiceCopy = {
  localParagraph:
    'Here in Amelia, plenty of calls start with a Duke Energy Ohio door hanger that says the power stays dark until an electrician corrects a problem. Reconnection follows a licensed repair to the parts the homeowner owns, usually with an inspector’s approval on top. By Census figures, the typical home in Amelia dates to 1995 and roughly four in ten are rented, a lot of them in apartment complexes, so storm damage and newer work that failed inspection come up more than worn-out panels. We diagnose before quoting, in writing.',
  emergencyParagraph:
    'Around Amelia, a dead service idles the heat pump or furnace, the air handler and the basement pump together, and each day costs more. Until help arrives, keep clear of a dangling meter box, and if a line comes down, ring 911 and then the utility. An electrician gets to most of these calls that day, Saturday and Sunday included.',
  commonIntro:
    'Subdivisions, apartment complexes and manufactured homes all lose power for their own reasons around Amelia, and these four lead the list.',
  localFaqs: [
    {
      q: 'Since the village dissolved, who handles electrical permits in Amelia?',
      a: 'Voters dissolved the village in 2019, and its old streets now fall in Pierce or Batavia Township. Both are unincorporated, which puts electrical permits with Clermont County Building Inspection whichever side your house is on. Our office files the paperwork and asks for the inspection the day the repair is scheduled, since the reconnect hangs on it.',
    },
    {
      q: 'My apartment in Amelia has no power. Who arranges the repair?',
      a: 'The complex office or your landlord should get a dated note from you, and you should save your copy. Ohio Revised Code 5321.04 requires a landlord to maintain the electrical equipment that comes with the unit, so booking us is the owner’s call. We restore the service and keep out of lease matters.',
    },
  ],
  overrides: {
    ctaLine: 'Disconnection repair and reconnects for homes in Amelia',
    band1Heading: 'Common Causes of Electricity Disconnection in Amelia',
    commonSituations: [
      'A door hanger after newer wiring failed inspection, with the reason printed on it',
      'A mast dragged down when a limb fell through the service drop in a storm',
      'A burned meter socket at a manufactured home, with the plastic around the meter melted',
      'Outlets dead along one wall of an apartment while the rest of the unit still has power',
    ],
    proseSections: [
      {
        title: 'Getting Your Power Reconnected in Amelia',
        body: 'Since the house is already dark, our electrician reads the service as one chain, from weatherhead and mast to entrance cable, meter base, panel and ground, and looks for the broken link. Newer homes in Amelia usually have only one, and finding it decides whether the permit covers a mast, a meter base or a panel. While everything is open we bring the grounding and bonding up to today’s code, because the inspector checks those whatever the original problem was. The inspection is requested the day we schedule the work. After the meter goes back, circuits are switched on singly and any concerns are written up for you.',
      },
      {
        title: 'Red Tags and Utility Disconnects in Amelia',
        body: 'Around Amelia, services get tagged over unsafe panels, grounding that was never installed, bare live conductors, a failed inspection, or work done with no permit at all. Treat the red tag as a firm stop from the utility; sprucing up the worst corner won’t move it. A licensed electrician has to correct whatever caused it, and an inspector has to approve that correction. Hold on to the door hanger, which usually names the problem and points us straight at it. A removed or locked meter stays untouched. Under Ohio law, interfering with a utility meter is a crime, and doing it would send current back into a service judged dangerous.',
      },
      {
        title: 'Vacant Homes and Service Upgrades in Amelia',
        body: 'Between tenants, a rental in Amelia can sit dead for some time, and a long-idle service gets extra scrutiny before we ask for power. Newer homes often pass after a short inspection, while an older one can turn into a panel replacement, and you’ll know which after we look. Refit or upgrade, the labor, permit and inspection come to roughly the same, so the quote shows both options.',
      },
    ],
    whyTitle: 'Why Homeowners and Landlords in Amelia Choose Us for Disconnection Repair',
    whyParagraph:
      'A house in Amelia with its meter pulled has no heat and a sump pit filling, so these jump our queue. Licensed electricians make the fix the utility wants, file the permit, walk the inspector through it and quote first.',
    sharedFaqs: [
      {
        q: 'What will it cost to get my power back in Amelia?',
        a: 'The fault sets the cost, and a new meter socket on a 1990s house is a different order of job from a full service rebuild. After diagnosing, we put one flat figure in writing ahead of the job, and utility charges never get folded into ours. Qualifying homeowners can apply for financing.',
      },
      {
        q: 'How long does a disconnection repair take in Amelia?',
        a: 'Most repairs here take a single day of our time. How long you wait after that depends on the county inspection and its timetable. Asking for it when the job is booked, rather than when we pack up, is the biggest single way to shorten the outage.',
      },
      {
        q: 'Am I allowed to reconnect the meter myself in Amelia?',
        a: 'No. A meter seal cut by anyone outside the utility counts as tampering, and Ohio prosecutes it as a crime. The cut was also made because of a fault, so switching power back on before the repair and the inspection runs it straight into the problem.',
      },
    ],
  },
};
