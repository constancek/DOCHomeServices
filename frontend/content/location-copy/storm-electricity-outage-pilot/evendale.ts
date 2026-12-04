import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const evendale: LocationServiceCopy = {
  localParagraph:
    'In Evendale, a storm’s biggest cost is often the surge, with the furnace board and other electronics ruined while the meter and mast look untouched. The typical home in the village was built in 1982, Census figures show, and they are all detached houses, so whatever breaks from the meter box inward is the owner’s to fix. Newer construction doesn’t rule out physical damage either, because a limb can still land on the service drop of a newer house. Whatever the storm did, we photograph the damage and settle the price before anything starts.',
  emergencyParagraph:
    'When a storm knocks the power out in Evendale, the furnace or air conditioner quits and the sump pump follows, usually mid-storm. Leave a fallen line to 911 and Duke Energy Ohio, and nobody should walk anywhere near it. The morning after gets booked solid, though we still reach most houses in the village by evening, weekends included.',
  commonIntro:
    'Houses built from the late 1960s into the 1990s here mostly need these repairs after a storm:',
  localFaqs: [
    {
      q: 'Does flooding along Mill Creek change a storm repair in Evendale?',
      a: 'It can. The National Weather Service gauges Mill Creek in the village, and the lowland floodplain floods at higher stages. A panel or wiring that took water stays out of service until it has been checked, and anything damaged is replaced. You get that price before we start.',
    },
    {
      q: 'Lightning struck near my house in Evendale and the furnace stopped. Is that storm damage?',
      a: 'Very likely. A nearby strike can send a spike through the furnace control board and the panel together. We test the panel and each circuit, show you what failed, photograph it for your insurer and quote the repair and surge protection side by side.',
    },
  ],
  overrides: {
    ctaLine: 'Storm damage repaired for houses in Evendale',
    band1Heading: 'Storm Damage We Repair in Evendale',
    commonSituations: [
      'Breakers or the panel bus ruined by a surge while the house looks fine from outside',
      'A meter box wrenched off the siding when a limb brought down the service drop',
      'A mast on a house from the 1980s knocked out of line by a falling branch',
      'Scorch marks on the meter socket, which means heat damage and a new socket',
    ],
    proseSections: [
      {
        title: 'When Your House Stays Dark After a Storm in Evendale',
        body: 'The street is lit again and your house isn’t, which almost always means storm damage to something you own. Duke Energy Ohio takes care of the poles, the line running in and the meter. You take care of everything after it, the meter box, mast, weatherhead and panel, and the box is the item owners least expect. So when the crew brings its line back, it leaves damaged equipment on your side unplugged. Our job starts there. We photograph it, repair it, take the electrical permit out through The Inspection Bureau, Inc., meet the inspector and line up the reconnect.',
      },
      {
        title: 'Storm Safety Before the Repair in Evendale',
        body: 'However harmless a fallen wire looks, act as if it’s live. The kids and pets come in, nobody goes close, and a branch lying across it is left exactly as it fell. 911 and the utility are your first phone calls. A portable generator sits out on open ground, away from doors and windows, each appliance running off its own cord. Joined to a socket or the panel without a transfer switch, it drives power backwards out to the street, where it could electrocute a lineworker. When the main breaker snaps off a second time, leave it. Tell us about the mast or meter before anyone starts hauling limbs.',
      },
      {
        title: 'Surge Damage After a Storm in Evendale',
        body: 'Lightning near the line forces a spike into the house, and a newer home here has plenty of electronics for it to find. The furnace board, a heat pump’s inverter, the oven and the TVs usually go first. A whole-home surge protector at the panel is the least expensive protection we sell against that kind of spike, and since a storm repair already has us working on the service, that is the natural moment to fit one.',
      },
    ],
    whyTitle: 'Why Homeowners in Evendale Call Us After a Storm',
    whyParagraph:
      'A dark house after a storm moves to the front of our queue. Licensed electricians photograph the damage for the insurer, put the mast, meter base or incoming cable in order, handle the inspection and confirm a price first.',
    sharedFaqs: [
      {
        q: 'Why does my house in Evendale stay dark after the street gets power back?',
        a: 'The utility’s restoration stops at your meter. When the storm has dragged the meter box away or bent the mast, the crew won’t connect to it, so the house stays without power until a licensed electrician has repaired it and the inspector has passed it.',
      },
      {
        q: 'What does an insurer ask for after storm damage in Evendale?',
        a: 'Usually photographs of the damage from before anything was repaired, and an invoice with each item listed. The homeowner’s side of the meter is your insurer’s concern rather than the utility’s. We take the photographs, write the invoice item by item, and qualifying homeowners can finance the job.',
      },
      {
        q: 'How soon can you get to Evendale after a storm?',
        a: 'Most houses in the village still see us that same day, weekends included. Half the region rings on the morning after a storm and we visit in the order calls land, so phone before anyone clears the yard. The repair itself typically fits in a single day.',
      },
    ],
  },
};
