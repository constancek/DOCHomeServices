import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const hebron: LocationServiceCopy = {
  localParagraph:
    'In Hebron, a fallen limb, a car backing into the meter or new work that flunked inspection is often what gets a service cut. The meter stays out until a licensed electrician repairs the homeowner’s equipment and, usually, an inspector passes the work. Census figures show half the homes built in 2002 or later, nearly all detached and owner-lived, so tired old equipment is less often to blame. Our written price follows the diagnosis.',
  emergencyParagraph:
    'With the meter out, a subdivision house loses its heat pump or furnace, its cooling and its sump pump together, and the cost builds with every hour. While you wait, give a sagging meter box plenty of room, and report a line on the ground to 911, then to whichever utility serves your street. Most calls get an electrician the same day, weekends too.',
  commonIntro:
    'Between the subdivisions off I-275 and the older homes around Hebron, these are the causes that usually lead to a cut service:',
  localFaqs: [
    {
      q: 'Which utility reconnects my power in Hebron?',
      a: 'It varies by street. Some Boone County addresses are on Duke Energy Kentucky and others on Owen Electric, and your bill says which. Either utility does the disconnect and reconnect, but the box, mast, weatherhead, meter cable and panel are the homeowner’s. We fix those parts and coordinate the reconnect.',
    },
    {
      q: 'After a storm in Hebron, is the damaged meter box my responsibility?',
      a: 'Usually, yes. Those parts are the homeowner’s, so storm damage to them is something for your insurer rather than the utility. What a policy pays is between you and the insurance company, and we won’t guess. We do the repair, file the permit, get the inspection scheduled and set up the reconnect.',
    },
  ],
  overrides: {
    ctaLine: 'Storm and disconnection repairs that get power back for homes in Hebron',
    band1Heading: 'Common Causes of Electricity Disconnection in Hebron',
    commonSituations: [
      'A mast bent double by a limb that came down in a summer storm',
      'A meter box knocked crooked when a car or trailer backed into the house',
      'A finished basement or added circuit that failed its electrical inspection',
      'A meter socket on a 2000s build showing heat marks and melted plastic',
    ],
    proseSections: [
      {
        title: 'Getting Your Power Reconnected in Hebron',
        body: 'With the service already dead, everything gets checked before anything gets changed. We start at the weatherhead and mast and work down through base, panel and grounding, so we know where the fault lives and which permit applies. The permit is filed and the inspection requested as soon as your repair date is set, since the inspector’s visit decides the wait. On a house from the 2000s, grounding and bonding usually need little, but they still get brought to current code. With the meter reinstalled, circuits come back one by one with a written note of anything to watch.',
      },
      {
        title: 'Red Tags and Utility Disconnects in Hebron',
        body: 'Around Hebron, tags on newer houses often follow a failed inspection or basement work nobody permitted, and storm damage can leave a panel or conductors unsafe enough to earn one too. While a tag is up, the meter stays out. Tidying the visible damage won’t lift it, since a licensed electrician has to correct the cause and an inspector has to pass the job first. Save the tag or hanger, because the reason is printed there. Leave any pulled or locked meter alone: Kentucky treats tampering with utility metering as a criminal offense, and it would drive power into equipment already ruled out.',
      },
      {
        title: 'Vacant Homes and Service Upgrades in Hebron',
        body: 'Houses here are mostly too young for a worn-out service, but one left empty through a long sale, or an older home from before the subdivisions, gets extra care before reconnection. A quick inspection clears some, others need a replacement panel, and you hear which after we look. Where a rebuild is needed, putting back the original setup costs about what a properly sized modern service does in labor, permit and inspection, so we price both.',
      },
    ],
    whyTitle: 'Why Homeowners in Hebron Choose Us for Disconnection Repair',
    whyParagraph:
      'A pulled meter costs the house its heat and sump pump, so we answer a disconnection in Hebron as an emergency. Licensed electricians make the repair, file the permit, meet the inspector and agree the price before starting.',
    sharedFaqs: [
      {
        q: 'In Hebron, what should I budget for disconnection repair?',
        a: 'What failed decides the number. Replacing one burned meter base is a lighter day than rebuilding a service a storm tore apart, so we diagnose first and you approve a flat price on paper before work begins. Utility charges stay on the utility’s bill. Qualifying homeowners can finance it.',
      },
      {
        q: 'How soon will a house in Hebron have power again?',
        a: 'Our repair is often done the same working day, and after that the inspector’s calendar sets the remainder of the wait. So putting the request in on the day you book, rather than after, shortens the outage more than anything else.',
      },
      {
        q: 'Can I reconnect the meter myself in Hebron?',
        a: 'No. Kentucky counts tampering with a utility meter or its lock as a criminal offense, and neither belongs to you. It is unsafe as well, because damage or a fault caused the cut, so restoring power ahead of the repair and inspection sends current into equipment that has already failed.',
      },
    ],
  },
};
