import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const downtown: LocationServiceCopy = {
  localParagraph:
    'Large apartment buildings hold most homes in Downtown Cincinnati, and close to seven in ten of them stay warm on electric heat, Census figures say, so when the gas goes off here it is usually cooking ranges and water heaters in the older buildings that go dark, and the utility leaves them that way until a licensed plumber corrects the defect beyond the meter and the building’s pipe stays tight under test. Nearly nine in ten households rent, which makes this page chiefly for owners, landlords and property managers, while any tenant who smells gas should leave, phone from the street and then alert management, who arranges the work. Owners see our written price before anything begins.',
  emergencyParagraph:
    'A resident who smells gas in a unit or corridor should take the stairs out of the building, leaving switches and phones alone, and call 911 or the gas company from the sidewalk outside. If the odor persists after the gas was shut, some remains trapped in the pipe. A building without gas loses hot water in each unit on that line, and heat where gas supplies it, so we reach most shutoff calls the same day, weekends included.',
  commonIntro:
    'Between the prewar buildings and the newer apartment blocks of Downtown Cincinnati, gas service usually gets cut for one of these reasons.',
  localFaqs: [
    {
      q: 'My apartment in Downtown Cincinnati has no gas, so whom should I contact?',
      a: 'Anybody who catches a whiff of gas walks out of the building before anything else and phones 911 or the gas company from the street, and only then gets word to the landlord or building manager. Both the shutoff notice and the fix fall to the owner, who hires us and signs off on our written price, and we coordinate with management to get into each affected unit.',
    },
    {
      q: 'Must an Ohio landlord restore gas to an apartment in Downtown Cincinnati?',
      a: 'ORC 5321.04 (A)(4) requires an Ohio landlord to keep the plumbing, heating and appliances they provide in good and safe working order, and gas supplied by the landlord usually falls within that duty. Our work is the gas, not the lease, so anything about rent stays between owner and tenant while we repair, test and relight.',
    },
    {
      q: 'With electric heat so common in Downtown Cincinnati, what does a gas shutoff knock out?',
      a: 'Mostly cooking ranges and water heaters, plus heat in the older buildings where gas supplies it, depending on how each building was designed. The path back is the same regardless, so the defect gets fixed, the pipe serving those units passes its test and we light every gas appliance before leaving.',
    },
  ],
  overrides: {
    ctaLine: 'Gas service returned to apartment buildings and rentals in Downtown Cincinnati, tested and relit',
    band1Heading: 'Why Gas Service Gets Shut Off in Downtown Cincinnati',
    commonSituations: [
      'A prewar apartment building with its meter locked after a resident reported gas',
      'A shared gas water heater tagged in an older building, leaving several units cold',
      'A floor emptied for renovation that now has to pass a pressure test',
      'Renovation gas work an inspector refused to approve',
    ],
    proseSections: [
      {
        title: 'Getting Your Gas Turned Back On in Downtown Cincinnati',
        body: 'For owners and managers in Downtown Cincinnati, getting gas back into a building takes four moves, and we handle all of them. We begin at the meter and test outward through the joints, connectors and appliances on that service until the defect appears, which might be one worn connector behind a range in a single apartment or a corroded line in an older building due for replacement, and you get the finding before approving any work. A failed water heater earns both a repair quote and a replacement quote. Following the repair comes the pressure test the utility demands, then sign-off from the Department of Buildings & Inspections on permitted work, and finally the reconnect we book and relighting in every unit.',
      },
      {
        title: 'Red-Tagged Gas Appliances and Meter Locks in Downtown Cincinnati',
        body: 'In the older stock downtown, a utility crew hangs its tag on any appliance showing a cracked heat exchanger, a vent no longer pulling exhaust up the stack or a connector it rejects, and padlocks a meter over escaping gas or over gas work that flunked inspection or skipped the permit office entirely. Whatever prompted it, the tag or padlock holds until the defect is put right, the building’s pipe passes its test and any inspection required is closed out. Owners and managers ought to file that tag or notice somewhere safe, since the written reason lets our plumber head straight for the trouble. Cutting a meter lock is a crime in Ohio, and relighting a tagged appliance in an occupied building exposes every resident to the same fault again.',
      },
      {
        title: 'Vacant Homes and Gas Restoration in Downtown Cincinnati',
        body: 'An apartment, a floor or an entire building in Downtown Cincinnati left empty with the gas off, whether for renovation or between leases, frequently fails its first pressure test, since older pipe idle for a long stretch reveals its leaks once pressure comes back. The utility won’t restart service until the system holds, which makes the test a formality when the pipe is sound and a rescue when it isn’t, and we see it through in both cases.',
      },
    ],
    whyTitle: 'Why Owners and Building Managers in Downtown Cincinnati Call Us After a Gas Shutoff',
    whyParagraph:
      'A licensed gas plumber explains to owners and managers, in plain terms, why the gas is off and what the fix requires, with a written price before work starts. Residents without gas lose hot water, so we act fast, cover the test and filings and relight every appliance.',
    sharedFaqs: [
      {
        q: 'What must a building owner in Downtown Cincinnati do to get gas restored?',
        a: 'The owner needs a licensed plumber to correct the defect beyond the meter and the pipe to hold through a test, because the utility restores gas on no other terms and another call won’t speed it up. We take care of diagnosis, repair, testing and inspection, then book the reconnect and relight appliances in each affected unit.',
      },
      {
        q: 'Can someone in the building turn the gas back on without a plumber?',
        a: 'Nobody may, since Ohio classes breaking a utility’s padlock as a criminal matter, and reopening a meter shut over a leak would push gas into pipe already leaking, with residents asleep in the units above. The lock stays until our repair and the test are finished, and removing it is the utility’s job.',
      },
      {
        q: 'How is the cost set for restoring gas to a building in Downtown Cincinnati?',
        a: 'Cost depends on what failed and how many units that pipe serves, so we diagnose first and hand the owner a flat written price before starting. The utility may bill its own reconnect fee, which we show on a separate line of the estimate so the owner can tell our charge from the utility’s.',
      },
    ],
  },
};
