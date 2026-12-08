import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const amelia: LocationServiceCopy = {
  localParagraph:
    'Amelia is one of the newer places we work. Census figures put the median home at 1995, with 43.1% built since 2000, so most tankless jobs here are a garage or utility room wall and a vent that reaches the outside in a few feet. Many of these houses heat with electricity, and an electric tankless model can need more amps than the panel has free, so we check that before anything else. Renters make up a sizable share of the town too, and whether you own the house or rent it out, your price is agreed up front.',
  emergencyParagraph:
    'For a leak in the garage or utility room, shut the cold inlet valve under the heater first and the gas cock or breaker second. If you smell gas indoors, everyone walks out without flipping lights or relighting anything, and the utility gets called from outside. When a carbon monoxide detector sounds, empty the house. No hot water with a newborn or frail parent at home is urgent, and most calls get us that day, weekends too.',
  commonIntro:
    'Around Amelia, these are the usual reasons people call about tankless:',
  localFaqs: [
    {
      q: 'Amelia isn’t a village any more. Who handles my permit?',
      a: 'Since the village dissolved in 2019, addresses fall in Pierce or Batavia Township, both unincorporated. Clermont County Public Health issues plumbing permits either way, and Clermont County Building Inspection covers building and electrical work. We confirm the township for your address and file the paperwork.',
    },
    {
      q: 'Our rental unit in Amelia has a tankless heater with no hot water. Can the tenant call you?',
      a: 'The tenant should email or text the landlord a short description so a dated record exists, then let the owner arrange us. Ohio’s ORC 5321.04 (A)(4) and (A)(6) put supplied appliances, and reasonable hot water, on the owner, who also decides any change of equipment. We install and fix tankless water heaters, not leases.',
    },
  ],
  overrides: {
    ctaLine: 'Tankless water heater installs and repairs for newer homes in Amelia',
    band1Heading: 'Signs a Home in Amelia Needs Tankless Water Heater Service',
    commonSituations: [
      'A 2000s house whose builder-grade tank is giving out',
      'An all-electric home where the panel may be short on space for a tankless unit',
      'A wall unit flashing an ignition code on cold mornings',
      'A landlord deciding between a new tank and tankless for a rental',
    ],
    proseSections: [
      {
        title: 'Switching to a Tankless Water Heater in Amelia',
        body: 'A tankless water heater has no reservoir. It heats water as you use it, so a houseful of showers doesn’t leave the last person cold, and the unit hangs on a wall instead of taking a corner of the garage. Fit depends on simultaneous demand, meaning how many taps, showers and appliances overlap, and on the gas line and vent or the panel. In a newer house in Amelia the vent is usually easy; the panel is the question on electric homes. The plumbing permit goes through Clermont County Public Health. For a couple with a tank that still works, we’d say keep it.',
      },
      {
        title: 'Tankless Water Heater Repair in Amelia, and When You Don’t Need It',
        body: 'Before calling, see whether the gas valve got closed or the breaker tripped, since even a gas model has a plug or hardwired circuit and a GFCI trip or an outage turns it off. If pressure dropped, check the screen on the cold inlet, which catches grit and can be cleaned. Barely cracking a tap may not move enough water to start heating, and a few seconds of cold between one use and the next is normal. It becomes our job when the same code keeps returning, water won’t hold temperature, the heater dies mid-shower, ignition or flame sensing fails, or there’s water around the fittings, and we price both the repair and the replacement.',
      },
      {
        title: 'Tankless Water Heater Maintenance in Amelia',
        body: 'Our annual tankless visit in Amelia starts at the two service valves under the unit. We close them, run a cleaning solution in through one and out the other for a while, and that loosens the scale any heater accumulates. After the descale, the inlet strainer is washed, gas models have flue joints and the condensate tube inspected, and a hot tap shows us flow and temperature are back.',
      },
    ],
    whyTitle: 'Why Homeowners and Landlords in Amelia Choose Us for Tankless Water Heaters',
    whyParagraph:
      'Newer houses and electric panels are most of our tankless work in Amelia, alongside rentals. Every employee passes background checks and drug tests, and our guarantee is plain: we make it right, or you don’t pay.',
    sharedFaqs: [
      {
        q: 'What’s the cost of a tankless water heater in Amelia?',
        a: 'We quote one fixed figure and wait for your okay. The figure depends on the fuel, any change needed to the gas supply, flue or breaker box, and which wall the unit hangs on, and on an electric house here, panel capacity moves the number most. Financing is available, with an instant credit decision on approval.',
      },
      {
        q: 'Will a tankless heater work in my house in Amelia?',
        a: 'Think about your busiest morning. If showers, the dishwasher and laundry overlap and the house can supply the gas and flue, or the panel amps, a tankless unit earns its place. A sound tank in a small household, or a tight budget, says buy another tank, and we’ll tell you that.',
      },
      {
        q: 'How do I maintain a tankless water heater?',
        a: 'Book a professional descale each year, because scale forms inside every unit. In between, you can unscrew the little inlet strainer yourself and rinse it. Circulating cleaner through the service valves and the checks on the gas side are the parts we handle.',
      },
    ],
  },
};
