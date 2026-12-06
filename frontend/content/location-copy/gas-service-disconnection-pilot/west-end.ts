import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const westEnd: LocationServiceCopy = {
  localParagraph:
    'Nearly nine in ten West End households are tenants, living in Italianate rowhouses, two-families and mid-rise apartment blocks between Central Parkway and the stadium, so the person reading about a gas lockout here is usually a landlord or property manager, or a renter wondering who to tell. Duke Energy Ohio keeps a locked-out meter that way until a licensed tradesman cures the defect on the building side and the piping survives a leakdown check. Close to half of homes run gas heat, which turns a winter lockout into a no-heat emergency for those families, and prewar buildings bring brittle joints and orphaned stubs. Owners receive our findings and a flat written quote first.',
  emergencyParagraph:
    'Renters or owners who notice a gas odor in a building in the West End should leave at once, skipping every switch and doorbell and keeping the phone pocketed until they reach the street outside, then call 911 or the gas company before texting the landlord. If that odor persists after a lockout, fuel is still held in the piping. Families here lose bathwater and frequently furnace heat together, so we get to most lockout calls that same day, weekend days included.',
  commonIntro:
    'Rowhouses, two-families and apartment blocks stand shoulder to shoulder in the West End, and the lockouts property owners bring to us there usually fall into these groups.',
  localFaqs: [
    {
      q: 'Who arranges the plumber when gas is locked out at my rented rowhouse in the West End?',
      a: 'Your landlord or management company arranges it, since the gas company sends its lockout notice to the owner, and under ORC 5321.04 Ohio landlords must keep the heat, plumbing and appliances they furnish in good and safe working order. Report the outage by email or letter and keep the utility’s card. Our job is reconnecting fuel, and lease questions belong elsewhere.',
    },
    {
      q: 'Why must an empty unit in the West End pass a gas check before the next tenant arrives?',
      a: 'An apartment that sat without fuel for months has to show its piping is still tight before service is reopened, and older lines left dry frequently leak on that first check. We charge the system, locate any drop, remake the faulty joint and recheck, so heat and hot water are ready on move-in day rather than a week afterward.',
    },
  ],
  overrides: {
    ctaLine: 'Gas lockouts cleared for rowhouses and apartment blocks in the West End',
    band1Heading: 'Why Gas Service Gets Shut Off in the West End',
    commonSituations: [
      'A lockout on a prewar rowhouse after a dripping old fitting was found',
      'An apartment sitting without fuel between leases until its piping is checked',
      'A two-family’s water tank tagged for a chimney that no longer drafts',
      'Leftover piping from an old renovation, never permitted, rejected by the inspector',
    ],
    proseSections: [
      {
        title: 'Getting Your Gas Turned Back On in the West End',
        body: 'Landlords whose tenants are already complaining about cold bathwater want to know where we start, and the answer is the meter outlet, from which our tradesman traces every riser and branch toward each range, tank and furnace until the defect the gas company cited shows itself, with the owner briefed before approving a cent. A cracked range hose is a short job, while corroded pipe hidden under a floor can mean installing a new section of gas line. Should a tank or furnace be the culprit, the owner sees one figure to fix it and another to replace it, with no nudge toward the costlier one. A leakdown check on a gauge follows, the Department of Buildings & Inspections approves permitted work, and we arrange reconnection and light each unit.',
      },
      {
        title: 'Red-Tagged Gas Appliances and Meter Locks in the West End',
        body: 'In the West End’s aging buildings, warning tags usually follow a furnace with a split heat exchanger, a tank whose chimney stopped drafting or a range hose overdue for replacement, and a meter lockout normally means a leak or gas piping somebody installed without permission. Nothing is lifted until the cause is corrected, proven tight and inspected where the rules call for it. Renters and owners should save that tag, which generally states the reason, and nobody should break the lock or strike a match to a pilot, because breaking a utility lock is treated as a criminal act in Ohio and relighting into a leak only feeds it.',
      },
      {
        title: 'Vacant Homes and Gas Restoration in the West End',
        body: 'Rowhouses in the West End that changed hands after standing vacant, along with apartments idle between leases, tend to have piping that leaks on its first leakdown check, since joints with nothing flowing through them dry and loosen over time. The gas company asks for evidence the system holds before reopening long-dormant service, so sound pipe clears without fuss and leaky pipe becomes repair work we schedule around turnover.',
      },
    ],
    whyTitle: 'Why Owners and Landlords in the West End Call Us After a Gas Shutoff',
    whyParagraph:
      'Property owners in the West End use our licensed gas plumbers because we lay out the lockout in plain language, quote in writing before starting, and own the leakdown check, permit and utility forms. Tenants without hot baths call the landlord daily, so we move quickly and light every unit.',
    sharedFaqs: [
      {
        q: 'What steps get gas reconnected to a building in the West End?',
        a: 'First a licensed tradesman cures the defect the gas company cited past the meter, then the piping passes a leakdown check, and finally the city inspector approves any permitted work. Our crew covers the diagnosis, repair, check and forms, then sets the reconnection date and lights the tanks, ranges and furnaces in every affected apartment.',
      },
      {
        q: 'May a landlord or tenant reopen a locked gas meter without a plumber?',
        a: 'Neither may, because the lock is utility property and breaking it is treated as a criminal act in Ohio. Where fuel was cut over a leak, reopening it drives gas back into pipe that already leaks, inside a building full of sleeping families. Repair, a passed leakdown check and a utility-scheduled reconnection are the only safe route.',
      },
      {
        q: 'What happens during the leakdown check the gas company requires?',
        a: 'Once repairs are finished, we close the piping off from the meter, raise it to test pressure and watch the gauge for any fall. A steady reading tells the gas company the building is ready, while a slipping one sends us hunting for the remaining leak, which we fix before checking again.',
      },
    ],
  },
};
