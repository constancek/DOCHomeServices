import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const harrison: LocationServiceCopy = {
  localParagraph:
    'Most houses in Harrison heat with electricity, so the costliest storm damage is often a heat pump or air handler fried by a surge, not the meter. When the neighbors have lights and you don’t, the failure lives on equipment you own, and Duke Energy Ohio won’t bring the meter back until that is repaired. Census figures date the median house here to 1992, young for this region, yet young houses catch falling limbs on the drop just as older ones do. Before lifting a tool, we show you pictures of the damage and a price.',
  emergencyParagraph:
    'In a town heated largely by electricity, a storm outage kills the heat pump or furnace and the sump pump at once, sometimes mid-downpour. Whoever finds a fallen line should ring 911 and Duke Energy Ohio first, and an electrician comes later. The day after a storm runs tight for us, though most calls still see us that same day, weekends included.',
  commonIntro:
    'Subdivisions from the last few decades, townhome rows and apartment buildings make up much of the city, and storms leave this damage on them:',
  localFaqs: [
    {
      q: 'Our heat pump quit after lightning hit near our house in Harrison. Is the panel damaged too?',
      a: 'Possibly. A spike strong enough to kill an inverter or a furnace board can burn breakers and the bus bars without marking the outside of the house. Breakers that won’t latch, or a section of rooms gone dead, are the signs. Stop flipping them and let us open the panel before power returns.',
    },
    {
      q: 'I rent a townhome in Harrison and it’s dark after the storm. Who fixes it?',
      a: 'Your landlord organizes it. In Ohio, ORC 5321.04 makes keeping the wiring a landlord supplied safe and working the landlord’s duty, and our trade is the repair, not the lease. So email or write the owner with pictures of the meter or mast attached. A townhome row sharing a meter bank might also need the association’s consent before the work goes ahead.',
    },
  ],
  overrides: {
    ctaLine: 'Storm and surge damage repaired for homes in Harrison',
    band1Heading: 'Storm Damage We Repair in Harrison',
    commonSituations: [
      'Surge damage behind the cover of a newer panel, breakers and bus ruined while the siding looks spotless',
      'A townhome or subdivision meter box ripped from its wall when a limb came down on the drop',
      'A side-mounted mast kinked or leaning since a branch settled on the service drop',
      'Half the rooms dead after the storm because one leg of the service dropped out',
    ],
    proseSections: [
      {
        title: 'When Your House Stays Dark After a Storm in Harrison',
        body: 'Up and down the street the lamps are back, and yours is the single black window. Damage on your own equipment is the usual reason, because the utility’s job ends where that equipment starts. Duke Energy Ohio’s share is the pole, the overhead or buried service up to the house and the meter, and its crew calls it done once those work. Past that, the meter box, mast, weatherhead and panel are the owner’s, and a mangled box stays de-energized until it is fixed. We photograph and repair it, Inspection Bureau, Inc., which carries out electrical inspections for the city, approves the work, and Duke then refits the meter.',
      },
      {
        title: 'Storm Safety Before the Repair in Harrison',
        body: 'A cable lying on the lawn may still be energized, so stay far from it and keep the children and pets indoors. That wire is a job for 911 and Duke Energy Ohio, and no electrician should be your first call about it. Set a portable generator up in open air, clear of doors and windows, and run each appliance off its own cord. Wiring it into a household socket or the breaker box with no transfer switch backfeeds the line, which can kill the person repairing it. Inside, if the main breaker trips twice, leave it off, and once the yard is safe, report meter or mast damage before you pick up branches.',
      },
      {
        title: 'Surge Damage After a Storm in Harrison',
        body: 'Lightning near the line drives a spike into everything with a plug, and because so many houses here heat electrically, the heat pump inverter is frequently the costliest loss, ahead of cooktops and TVs. Nothing we fit for protection costs less than surge protection for the whole house, mounted in the panel, and because we’re already rebuilding the service after the storm, adding it on that same visit is the obvious move.',
      },
    ],
    whyTitle: 'Why Homeowners and Landlords in Harrison Call Us After a Storm',
    whyParagraph:
      'When a storm darkens a house, our licensed electricians treat it like any other emergency. They photograph the damage for the adjuster, rebuild the riser, meter socket or service cable, and stand with the inspector at the end, with a firm price quoted before the work starts.',
    sharedFaqs: [
      {
        q: 'Why is my house still dark in Harrison when the rest of the street has power?',
        a: 'Duke’s work finishes at your meter. A meter box the storm tore loose, or a mast it bent, is unsafe to tie back into, so the crew leaves your service off. Power returns after a licensed electrician fixes the equipment and the inspector gives approval.',
      },
      {
        q: 'What does my insurer need for storm damage to my house in Harrison?',
        a: 'Adjusters generally want photographs and a line-by-line invoice. Damage to the owner’s equipment is settled with your homeowner’s insurer, and the utility plays no part, so that paperwork has to come from the repair. We take our photos before anything is moved, and every part and task is listed on the invoice. If the claim leaves a gap, qualifying homeowners may finance the repair.',
      },
      {
        q: 'How soon can you get to Harrison after a storm?',
        a: 'Ring as soon as the meter or mast looks wrong. On the morning after a storm, half the county picks up the phone together, and electricians and inspectors are booked strictly in sequence. Most calls still get us there that day, and repairs typically wrap up within a single day.',
      },
    ],
  },
};
