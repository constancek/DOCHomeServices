import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const downtown: LocationServiceCopy = {
  localParagraph:
    'Water reaching the lowest floor of a building in Downtown Cincinnati, whether sewage pushed up a floor drain, storm runoff down a ramp or a pump that stalled, leaves plumbing that looks untouched yet may fail within weeks, so we find what the water reached before the building returns to full use. Census figures show most homes here sit in buildings of fifty or more units and close to nine in ten households rent, so this page is for owners, property managers and the tenants who report to them. The city floodwall along the Ohio River shields the west edge, but drains still let water into a building from below, and each repair is priced before work begins.',
  emergencyParagraph:
    'If a building’s water heater or boiler burns gas and its burner sat underwater, it stays off until replaced, because relighting drowned gas controls invites a dangerous failure, and anyone smelling gas in a corridor should leave and call 911 or the gas company from the street. MSD asks that sewer backups be reported within 48 hours, and most of our calls like this in Downtown Cincinnati get a plumber the same day, weekends included.',
  commonIntro:
    'From restored prewar buildings to the newest residential blocks, most of what we find in Downtown Cincinnati after water gets in falls under these four problems.',
  localFaqs: [
    {
      q: 'I rent an apartment in Downtown Cincinnati, so what do I do after water gets in?',
      a: 'Tell management at once and describe where the water went, such as a floor drain that backed up or water around the laundry room or the heater closet, and leave any gas appliance alone. The owner or property manager books the inspection, and we coordinate with them, checking the building and quoting each repair before any of it starts.',
    },
    {
      q: 'Does a building owner in Downtown Cincinnati need to report a sewer backup?',
      a: 'Yes, a backup into a building should go to MSD, and the findings from our scope of the line can go along with that report. We run a camera from the lowest floor out along the main to show whether silt is blocking it or the pipe has broken, so the owner knows what sits on the building’s side of the connection and what fixing it costs.',
    },
  ],
  overrides: {
    ctaLine: 'Plumbing checks after backups and storm water for apartment buildings in Downtown Cincinnati',
    band1Heading: 'Plumbing Problems After a Flood in Downtown Cincinnati',
    commonSituations: [
      'Sewage coming up a floor drain on the lowest level of a building',
      'Water heaters and pumps standing in water in a mechanical room',
      'Main valves in a prewar building seized after soaking',
      'A building’s sewer main choked with silt',
    ],
    proseSections: [
      {
        title: 'Checking the Plumbing After a Flood in Downtown Cincinnati',
        body: 'Water in a building in Downtown Cincinnati pools on the lowest floor, so we start there, looking over the heaters and any gas valves, the main shutoffs and any sump or ejector pump before following the risers and drains outward to the sewer main, which gets a camera wherever drains are slow. Clearing that before the building returns to full use matters, because every unit restarting laundry, dishwashers and showers at once drives water through any blocked main or damaged heater, and the second flood then starts inside. The owner sees which parts failed and which only got wet, and approves one flat price first.',
      },
      {
        title: 'Flooded Water Heaters and Gas Appliances in Downtown Cincinnati',
        body: 'Big residential buildings may run electric tanks, gas tanks or a central boiler, so we start by finding out which ones stood in the water. An electric tank whose elements and thermostats were drowned is finished. A gas tank or boiler whose burner and control valve went under is one the makers want replaced, never aired out and fired up, because scale and rust grow inside that valve where no inspection reaches, and such a valve tends to quit in a hazardous way. Equipment that kept its base above the waterline usually carries on, and we put that in writing for the owner, along with a price for anything that must go.',
      },
      {
        title: 'Drains and Drinking Water After a Flood in Downtown Cincinnati',
        body: 'Silt and debris rushing into a building’s floor drains settle in the drain lines and sewer main, where a partial blockage lets enough by to seem fine until the whole building’s morning laundry and showers push it back up. A camera shows whether that is a blockage we clear or a collapsed section. Don’t judge the tap water by its looks, and follow any boil notice the water utility issues for Downtown Cincinnati until it is lifted.',
      },
    ],
    whyTitle: 'Why Owners and Residents in Downtown Cincinnati Call Us After a Flood',
    whyParagraph:
      'Our licensed plumbers trace every riser, valve and heater the water reached instead of answering one tenant complaint, hand the owner photos separating dead equipment from merely damp equipment, and fix a flat price before starting, usually arriving downtown on the day you ring.',
    sharedFaqs: [
      {
        q: 'Does a flooded water heater in a building have to be replaced?',
        a: 'It does once the waterline climbed over the burner and valve of a gas tank or the elements and thermostats of an electric one, since the makers say so and the damage hides inside those parts. Tanks in a mechanical room that stayed dry above their pads usually keep running, and the owner gets that verdict from us in plain words.',
      },
      {
        q: 'Why are the drains in our building slow since the water went down?',
        a: 'Backed-up sewage and storm runoff leave sludge lining the building drain, and a pipe narrowed that way copes with a quiet afternoon but not with the evening rush of tubs and washers upstairs, so the lowest floor drain spits it back. Our scope run tells the owner whether jetting will do or a broken stretch has to be cut out, with the cost settled first.',
      },
      {
        q: 'Is the tap water safe to drink in my building after a flood?',
        a: 'Don’t take it for granted. Follow any boil notice the water utility issues until it is lifted, and tell management if the water looks or smells off, because supply lines that sat in floodwater can crack and let dirty water in. We check those lines as part of the inspection and price any repair before starting.',
      },
    ],
  },
};
