import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const lockland: LocationServiceCopy = {
  localParagraph:
    'In Lockland, central air was usually added to houses that were never built for it. Census figures show 47.9% of homes went up in 1939 or earlier, so the ducts and coils came decades after the plaster, and second floors often run warm. Most homes heat with gas, which puts the coil on a basement furnace. Plenty of homes are rented, often in apartment buildings, and there the owner approves the work. Whoever signs off, you get the diagnosis and a set price before we start.',
  emergencyParagraph:
    'Heat collects under the roofs of prewar homes in Lockland and in second-floor flats once an AC fails, and the oldest and youngest residents struggle first. Those hot spells come around often, since per the National Weather Service the Cincinnati area logs 21 days of 90 or hotter in an average year. Our technicians handle split-system and heat pump repairs, frequently the same day, and we work weekends.',
  commonIntro:
    'Nearly half of Lockland’s homes predate 1940, and their central air was fitted in later through basements and attics. The repairs we make most:',
  localFaqs: [
    {
      q: 'Can an old Lockland house get decent cooling upstairs?',
      a: 'Usually, though the fix may be airflow, not the AC. Houses built before 1940 generally had cooling added through ducts first meant for a furnace, and small returns and long runs to the second floor leave bedrooms warm. We measure airflow and say whether a repair or a duct change makes sense.',
    },
    {
      q: 'I rent an apartment in Lockland. Can I call you about the AC?',
      a: 'Usually the owner books it. Check the filter, the breaker for your unit and the thermostat setting first. If it still won’t cool, tell the building owner or manager in writing, since they hire the contractor and approve the cost. When the owner books us, they get a fixed price before anything starts.',
    },
  ],
  overrides: {
    ctaLine: 'AC repair for Lockland’s older houses and apartment buildings',
    band1Heading: 'Common AC Problems in Lockland Homes',
    commonSituations: [
      'Second-floor rooms in a prewar house running warmer than the ground floor',
      'A coil fitted onto an old basement gas furnace icing over in humid weather',
      'An apartment building’s condensate line backing up into a ceiling below',
      'Undersized return ducts in an old house starving the system of air',
    ],
    proseSections: [
      {
        title: 'Signs Your AC Needs Repair, and When It Doesn’t',
        body: 'Before you book anyone, try the cheap fixes. A new filter, a thermostat confirmed on cool with live batteries, and a single reset of the AC breaker clear up a fair share of complaints. Cold air afterward means nothing needs repair. Older Lockland houses add one more check: upstairs registers left shut and returns hidden behind furniture choke the airflow. We’re worth a call when the condenser buzzes but its fan won’t spin, or the breaker refuses to hold. The technician goes over the basement coil and the condenser, tells you what broke, and starts once the price has your approval. A register reading afterward shows it works.',
      },
      {
        title: 'Repair or Replace Your AC in Lockland?',
        body: 'A Lockland house’s age tells you about the house, while the condenser’s nameplate tells you about the AC, and only the second matters when weighing a repair. A sound unit with one failed part deserves the repair. One with a seized compressor or a leaking coil, and plenty of years behind it, is usually due for replacement, sized to what the existing ducts can actually deliver, because oversizing on small ducts brings noise and short cycling. We handle the permit a replacement needs. Until that decision comes, keep an eye on the electric bill: one rising through mild weather usually means low refrigerant or a matted outdoor coil.',
      },
    ],
    whyTitle: 'Why Lockland Homeowners Call Us',
    whyParagraph:
      'Owners of old houses in Lockland want to know whether the problem is the AC or the ducts, and we tell them, even when the answer is a cheaper fix. Every technician passes background checks and drug tests.',
    sharedFaqs: [
      {
        q: 'How is AC repair priced in Lockland?',
        a: 'By the job, after diagnosis. Replacing a capacitor on a condenser is quick, while tracing a leak in a coil sitting on an old basement furnace takes longer. You see a flat price, approve it, and pay that amount, with no overtime fees on evening or weekend calls.',
      },
      {
        q: 'Should I repair or replace the AC in my Lockland house?',
        a: 'Repair makes sense when a reasonably young system has a single failed part, and replacement makes sense on an old one once the compressor fails or the coil keeps leaking. In Lockland’s prewar houses there is one more question to ask, which is whether the ducts were ever sized for cooling, because a new unit pushing air through the same cramped ducts can disappoint. We check that before quoting a replacement.',
      },
      {
        q: 'Why does my Lockland AC blow warm air?',
        a: 'Clear the simple suspects first: filter, breaker, thermostat mode. If warm air keeps coming, go outside and look. A condenser fan that won’t turn, or a compressor that clicks on and quits, calls for a technician. Frost on the larger copper line usually means low refrigerant or choked airflow inside.',
      },
    ],
  },
};
