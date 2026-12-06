import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const burlington: LocationServiceCopy = {
  localParagraph:
    'Electricity heats most households in Burlington, around six in ten by Census figures, so gas here tends to serve specific jobs, a furnace in some subdivisions, a cooktop, a tank heater or a fireplace, and a good share of our calls come from owners wanting gas brought in for something new. Boone County’s seat is also young, with a median build year of 1998, which means corrugated yellow CSST shows up often, and on that tubing the common finding is a missing bond to the electrical ground rather than escaping gas. Whatever we touch gets proven tight on a gauge, and you agree to the figure before any work starts.',
  emergencyParagraph:
    'If a rotten, sulfurous smell turns up in a townhouse, apartment or single-family home in Burlington, leave right away with everyone, keeping hands off switches, thermostats and phones until you’re outside, then call 911 or the gas company from the lawn. A damaged run stays dead until it has been rebuilt and has held pressure, since suppliers won’t charge pipe they can’t vouch for, and our plumbers reach most calls that same day, including weekends.',
  commonIntro:
    'Residents of newer subdivisions and apartment communities around Burlington most often call us after noticing these.',
  localFaqs: [
    {
      q: 'Does the yellow corrugated gas tubing in our newer subdivision in Burlington need attention?',
      a: 'It needs to be bonded, meaning a clamp and conductor tie that tubing into the electrical grounding system. Builders and later remodelers sometimes skipped it, and an inspector will flag the omission even when no gas is leaking. Our plumber checks the tubing and connections, installs the bond where it’s missing and pressure-tests the system so it is ready for review.',
    },
    {
      q: 'Can you add a gas fireplace to a mostly electric house in Burlington?',
      a: 'Yes, provided gas already reaches the meter for a tank heater, dryer or cooktop. We find where that existing tubing runs, add up what the fireplace plus everything else will draw, and size a new branch for it. Work follows code, passes Kentucky’s state plumbing inspection where a permit applies, and sits on a gauge before ignition.',
    },
  ],
  overrides: {
    ctaLine: 'CSST bonding, new appliance runs and leak repairs for homes around Burlington',
    band1Heading: 'Signs of a Gas Line Problem in Burlington',
    commonSituations: [
      'Unbonded yellow tubing written up by an inspector',
      'A gas hearth that keeps shutting off in a newer house',
      'Tubing gouged while digging postholes for a deck or fence',
      'An apartment gas bill drifting upward with steady habits',
    ],
    proseSections: [
      {
        title: 'Gas Line Repair or Replacement in Burlington',
        body: 'So much of Burlington went up from the 1980s onward that our repairs here rarely involve worn-out steel and far more often involve a connector crushed behind an appliance, a fitting knocked loose during a remodel, or buried tubing pierced during landscaping. Correcting that one fault and watching the needle hold steady is usually all a newer home requires. Replacement becomes worthwhile only when one run keeps failing tests at different points, which happens mostly on older steel. With CSST, adding the missing bond is often the whole job, and you hear every option before deciding.',
      },
      {
        title: 'New Gas Lines for Appliances in Burlington',
        body: 'Owners in Burlington regularly ask for a gas cooktop, a hearth, or a standby generator, and in a mostly electric house the gas tubing already present may be short and modestly sized. Our plumber maps that layout, totals demand from every appliance, selects tubing diameter and fittings, then installs the new branch to code. It goes through the state plumbing inspection whenever a permit applies, holds pressure on a gauge, and the supplier then sends gas through it. Where the house already heats with gas, we also check whether the furnace branch can spare enough volume for the new burner, because a generator kicking on during an outage should never leave the furnace short.',
      },
      {
        title: 'What Causes Gas Line Leaks in Burlington',
        body: 'Across the newer subdivisions in Burlington, outside interference causes more leaks than age does, from connectors shifted during appliance swaps to buried tubing struck by fence augers, deck footings and landscaping crews. The few older homes see rust and loosened threads on black iron, while CSST raises the bonding issue instead. Isolating one segment at a time on a gauge reveals the culprit.',
      },
    ],
    whyTitle: 'Why Homeowners in Burlington Call Us for Gas Line Service',
    whyParagraph:
      'Licensed plumbers locate the actual leak rather than guessing, settle a fixed price before loosening anything, and keep each repair or new branch on a gauge until it holds. When a bond or single fitting is enough, that is the job, and most calls are handled that day.',
    sharedFaqs: [
      {
        q: 'How would I recognize a gas pipe problem in my home in Burlington?',
        a: 'Utilities add mercaptan to natural gas, a chemical with a rotten-egg stench meant to make leaks obvious, so that smell is the top warning. A hiss near tubing or a fitting, sooty marks near a burner, a pilot that won’t hold and bills creeping upward without new usage also qualify. Notice the smell, go outdoors, then call.',
      },
      {
        q: 'Is repairing or replacing gas tubing the better choice in Burlington?',
        a: 'Repair fits a single problem, like a crushed connector, a loose fitting or a short rusted section, when the system then holds pressure. Replacement fits a run that fails test after test in new places. Newer CSST homes often need neither, only the missing bond. We explain which applies once testing is done.',
      },
      {
        q: 'What makes gas work in Burlington different from regular plumbing?',
        a: 'Water leaks show up as drips and stains, while gas escapes unseen, so the gauge rather than the repair itself tells us a gas job is done. Gas work also requires permits and inspections, and in Kentucky those go through the state plumbing code instead of a city building department.',
      },
    ],
  },
};
