import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const corryville: LocationServiceCopy = {
  localParagraph:
    'Waiting on the inspector, not the repair, is the slow part of most disconnections in Corryville. Duke Energy Ohio only sets the meter again once a licensed electrician has fixed the owner’s equipment and the work is signed off, so we ask for the inspection the day we are hired. By Census figures 1,824 of 1,968 occupied homes here are rented, in a mix of old houses, about a third prewar, and large newer buildings. Owners get the diagnosis, then a written price.',
  emergencyParagraph:
    'When the service fails at a building in Corryville, tenants lose heat or air conditioning and the basement sump pump stops, which gets costly. While you wait, keep everyone back from a meter box hanging off the wall, and if a line is on the ground, call 911 first and the utility second. An electrician reaches most of these the same day, weekends included.',
  commonIntro:
    'In Corryville, owners of older houses and newer apartment blocks run into these causes most.',
  localFaqs: [
    {
      q: 'What should a tenant in Corryville do about a disconnection notice?',
      a: 'Hand the notice to your landlord or the leasing office along with a written note, and keep a photo or copy. Under Ohio’s ORC 5321.04, keeping supplied electrical systems safe is the landlord’s duty, so the owner calls us in. We handle the power and leave the lease to them.',
    },
    {
      q: 'Which office inspects the repair for a building in Corryville?',
      a: 'As a City of Cincinnati neighborhood, Corryville is covered by Inspection Bureau, Inc. (IBI) for electrical permit review and inspection. The owner books us, we file right away and ask for the inspector at the same time, because the utility holds off until that approval is in hand.',
    },
    {
      q: 'Does a condo association in Corryville have to approve meter bank work?',
      a: 'Usually, yes. A shared meter bank and the outside of the building tend to be common property, so work on them can need the association’s go-ahead. We speak with the board or the manager before starting, and the quote covers every unit the repair touches, not just the one that called.',
    },
  ],
  overrides: {
    ctaLine: 'Disconnection repair for landlords and owners in Corryville',
    band1Heading: 'Common Causes of Electricity Disconnection in Corryville',
    commonSituations: [
      'A converted prewar house whose original panel the utility tagged',
      'One burned socket in the meter bank of an apartment building',
      'Unpermitted wiring in a rental, caught during a tenant change',
      'A newer building’s service cut after recent work failed inspection',
    ],
    proseSections: [
      {
        title: 'Getting Your Power Reconnected in Corryville',
        body: 'For an owner in Corryville with a dark building, the order of the work matters more than anything. Our electrician walks the whole service, weatherhead, mast, entrance cable, meter bank, panels and grounding, which sizes the job and points to the right permit. Next, we repair what failed and bring grounding and bonding to present code, old building or new, because inspectors check both. The inspection request goes in the same day as your booking. Once the utility sets the meters, we turn on circuits one at a time, label each panel and leave a written note on anything to watch, such as an overloaded subpanel.',
      },
      {
        title: 'Red Tags and Utility Disconnects in Corryville',
        body: 'When the utility tags a service in Corryville, it has judged the equipment unsafe to energize, often a failing panel, missing grounding, bare conductors or a socket marked by heat. Patching the obvious damage does nothing to the tag, which comes off only after a licensed electrician fixes the cause and an inspector passes the repair. Hold on to the notice, since the reason printed on it shortens our search. Knowing who owns what helps too: the meter is the utility’s, while the box holding it, the mast and the panel are the owner’s. Nobody should open a locked meter, which is against the law in Ohio and puts current back into a faulted service.',
      },
      {
        title: 'Vacant Homes and Service Upgrades in Corryville',
        body: 'Turnover is high in a neighborhood this heavily rented, and a unit or house in Corryville that sat dark between leases gets a careful check before power returns, especially an old one on its original panel. A short inspection may do it, or it may become a panel replacement, and we say which after looking. Owners see two prices, since refitting old equipment costs about the same labor and permit as a properly sized upgrade.',
      },
    ],
    whyTitle: 'Why Landlords and Owners in Corryville Choose Us for Disconnection Repair',
    whyParagraph:
      'A building of tenants with no power, and a basement sump pump sitting idle, can’t be left for later. Licensed electricians repair what the utility asks for, file the permit, meet the inspector and give owners a written quote first.',
    sharedFaqs: [
      {
        q: 'What will a disconnection repair cost an owner in Corryville?',
        a: 'The failure sets it. One burned socket in a meter bank and a full new service on a converted house are far apart. After diagnosis, the owner approves a single written figure before any work, with our charges kept apart from the utility’s. Financing is available to qualifying homeowners.',
      },
      {
        q: 'How long are tenants without power in Corryville?',
        a: 'The repair itself is often a single day of work, and the inspector’s schedule decides the rest, since the power stays off until that inspection is done. Because the permit and the inspection request go in the moment the owner books, the building spends as little time dark as the process allows.',
      },
      {
        q: 'Can a tenant or owner switch the power back on in Corryville?',
        a: 'No. Opening the utility’s locked meter breaks Ohio law, and it also ignores why the lock is there: the service was cut because something on it was found unsafe. Putting power back without a repair and inspection feeds that problem directly. Once the work passes inspection, the utility reconnects.',
      },
    ],
  },
};
