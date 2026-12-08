import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const arlingtonHeights: LocationServiceCopy = {
  localParagraph:
    'Squeezed between the lanes of I-75, Arlington Heights is mostly houses from before 1940, nearly two in three by Census figures, and just over half are rented. When the utility pulls a meter here, it stays out until whatever the owner is answerable for gets a licensed repair and, most of the time, an inspector’s approval. Fuse-era panels, thin ground wires and sockets browned by years of load are what we usually open up. We explain the fault and price it in writing first.',
  emergencyParagraph:
    'In Arlington Heights, a cut service silences the furnace or the air conditioning along with the basement pump, and each dark day adds to the bill. While you wait, keep children clear of a meter box hanging by its wires, and if a line is lying in the street, ring 911 first and then the utility. Most such calls get an electrician the same day, weekends too.',
  commonIntro:
    'Pre-war houses and small apartment buildings fill the village, and in Arlington Heights, the cut usually comes down to one of these.',
  localFaqs: [
    {
      q: 'Can a 1930s house pass the inspection after a repair in Arlington Heights?',
      a: 'Often it can, once the grounding and bonding are corrected, which we do on every job here because the inspector checks them. When an original panel can’t be brought up to code, a panel replacement price sits next to the repair price before anything starts, and the choice is yours.',
    },
    {
      q: 'I rent a house in Arlington Heights and the power is off. What should I do?',
      a: 'Your landlord needs to hear about it in writing, and you need a dated copy of what you sent. In Ohio, section 5321.04 of the Revised Code puts upkeep of a rental’s electrical systems on the owner, so they arrange the repair. Our work stops at the service, and we don’t take sides on the lease.',
    },
  ],
  overrides: {
    ctaLine: 'Reconnect repairs for pre-war houses in Arlington Heights',
    band1Heading: 'Common Causes of Electricity Disconnection in Arlington Heights',
    commonSituations: [
      'Browned, sagging plastic where the meter plugs into a 1930s house',
      'A red tag over grounding that an original panel never had by modern standards',
      'A service that failed inspection during a sale, with the utility waiting on the sign-off',
      'A unit in a small apartment building left empty so long that its service needs checking',
    ],
    proseSections: [
      {
        title: 'Getting Your Power Reconnected in Arlington Heights',
        body: 'With the lights already out, our electrician checks the full service from the roof down, taking in the mast, the entrance cable, the meter base, the panel and every ground connection. Houses of this age in Arlington Heights tend to have more than one weak point, and what we find settles whether the job is a mast, a meter base or a panel, and the permit it needs. Grounding and bonding come up to code as part of the work. We get the inspection booked while we’re working, arrange the reconnect, then restore circuits one by one and write down anything that needs watching.',
      },
      {
        title: 'Red Tags and Utility Disconnects in Arlington Heights',
        body: 'In Arlington Heights, most red tags trace to an unsafe panel, grounding that isn’t there, live conductors left bare, or work done without a permit or rejected at inspection. The tag means no power, and it stays on after the obvious mess is cleaned up. It is lifted only when a licensed electrician fixes the cause and an inspector approves what was done. Any note or door hanger the utility left is worth keeping, since it normally names the reason. Whatever it says, leave a pulled or locked meter alone: Ohio counts interfering with utility metering as a criminal act, and it energizes equipment someone already judged dangerous.',
      },
      {
        title: 'Vacant Homes and Service Upgrades in Arlington Heights',
        body: 'In Arlington Heights, rentals can sit dark between leases and inherited houses can wait for a buyer. Before power goes back to either, we go slowly, because pre-war breakers and the grounding behind them rarely meet today’s rules. Some pass after a quick look and others need a new panel, and we say which. Rebuilding the old setup and installing a modern service cost about the same in labor, permit and inspection, so both figures go on the quote.',
      },
    ],
    whyTitle: 'Why Homeowners and Landlords in Arlington Heights Choose Us for Disconnection Repair',
    whyParagraph:
      'No service means a cold house and a basement pump that can’t run, so this is emergency work to us. Licensed electricians make the repair, pull the permit, walk the inspector through it and agree a price before starting.',
    sharedFaqs: [
      {
        q: 'In Arlington Heights, what price should a homeowner expect for a reconnect?',
        a: 'The failed part decides it, and re-setting one meter base runs far below rebuilding a service from the roof down. Once we’ve diagnosed it, a flat price arrives on paper before work starts. If the utility charges anything, that stays between you and them, off our invoice. Qualifying homeowners can finance the work.',
      },
      {
        q: 'How soon is the meter put back after repairs in Arlington Heights?',
        a: 'Our share of the work usually fits in a single day. After that you are waiting on the inspector, whose calendar we don’t control, so the inspection request goes in the day you hire us. The utility reinstalls the meter once that approval lands.',
      },
      {
        q: 'Can I cut the lock and turn the power back on myself?',
        a: 'No. Ohio law treats breaking a utility lock or pulling its meter as a crime, and both pieces belong to the utility, not the house. They cut the service because of a fault, so power that goes back in before the repair and the inspection lands right on top of that fault.',
      },
    ],
  },
};
