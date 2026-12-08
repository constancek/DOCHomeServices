import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const downtown: LocationServiceCopy = {
  localParagraph:
    'Between Central Parkway and the riverfront, most residents of Downtown Cincinnati live in large buildings, so water in a cellar or garage level is usually a question for the owner and the building engineer rather than one household. Census figures show about seven in ten homes sit in buildings of fifty or more units and nearly nine in ten are rented, and the stock splits sharply between prewar blocks, where aged waste and supply piping cracks or bursts, and recent residential towers, where pit pumps, one-way valves and outlet lines fail first. This page serves owners, managers and the tenants who report water, and we prove the cause and agree the cost with ownership before work.',
  emergencyParagraph:
    'Clear everyone off a flooded cellar or garage level in Downtown Cincinnati until the electricity to that floor has been cut, since current reaching standing water can seriously injure a person while storage is just money. If the electrical room sits down there and getting to it means wading, keep out and phone us. Sewage pushed up through a floor drain anywhere in the city should be reported to MSD within 48 hours, and a plumber generally reaches the building that same day, weekends too.',
  commonIntro:
    'From the prewar office and apartment blocks to the newer residential towers near the riverfront, these four failures cause most of the water we track down in the lowest floors of Downtown Cincinnati.',
  localFaqs: [
    {
      q: 'Who handles a flooded storage level if I rent an apartment downtown in Cincinnati?',
      a: 'Your property manager or the ownership group books the work, so let them know exactly where water first appeared, such as a drain in the garage floor, the boiler or heater room, or a drip from a pipe chase, because that shortens our hunt. Ohio’s ORC 5321.04 (A)(4) holds landlords to keeping supplied plumbing in good and safe working order, though our job is pipes rather than leases.',
    },
    {
      q: 'Can a high Ohio River push water into the lowest floor of a building in Downtown Cincinnati?',
      a: 'Downtown runs right to the Ohio River, with a floodwall along its western edge, and when the river stands high the sewers serving the deepest floors drain slowly, so water can rise at a floor drain or seep through a foundation wall. We sort out whether you are seeing groundwater, a sewer backup or a failed pipe before quoting anything.',
    },
  ],
  overrides: {
    ctaLine: 'Same-day help tracing water in cellars and garage levels across Downtown Cincinnati',
    band1Heading: 'Where Basement Water Comes From in Downtown Cincinnati',
    commonSituations: [
      'A garage-level floor drain surging when the building lateral clogs',
      'A riser in a pipe chase that burst above the cellar ceiling',
      'A pit pump in a newer tower that quit during a downpour',
      'A prewar waste line that parted beneath the cellar floor',
    ],
    proseSections: [
      {
        title: 'Finding the Source of a Flooded Basement in Downtown Cincinnati',
        body: 'In a tall building in Downtown Cincinnati, water that ends up in the cellar may have left its pipe many floors higher, so we start by tracking down whoever saw it first and asking where. Clear water collecting beneath a riser, inside the heater room or under a pipe chase is a supply leak, gray water surging from a garage drain with a sewer smell means the building lateral, and a damp tide line along the foundation after a soaking rain or a high river is groundwater, which makes it a drainage and pit question rather than a pipe one. That evidence vanishes as the floor dries and each answer leads to unrelated work, so we scope the lines, load test any pit pump and confirm the entry point before management sees one figure.',
      },
      {
        title: 'Pumps, Drains and Pipes Behind a Basement Flood in Downtown Cincinnati',
        body: 'What breaks depends on when the building went up. In prewar blocks downtown, a waste line under the cellar floor can split or separate at a joint so sewage seeps through the concrete, and risers that have carried water since before the war can burst inside a chase without warning. Newer towers lean on pit pumps, and when one ran all storm yet the garage level still filled, the inflow outran it, its outlet was plugged or iced so the water drained back, or it seized halfway. A lateral backing up through the floor drains happens in both, and after repairing what failed we run a serious volume through the drains to prove them.',
      },
      {
        title: 'Stopping the Next Basement Flood in Downtown Cincinnati',
        body: 'Shielding the lowest floor of a building in Downtown Cincinnati from a repeat follows from what failed. A choked lateral is scoured and fitted with a liner, a dead pit pump gets a standby unit and a dependable one-way valve, and an outlet line discharging against the foundation is rerouted. Groundwater means drainage work outside the walls, which we explain to ownership. Our restoration and drying crews can dry the space too, so a single company covers it.',
      },
    ],
    whyTitle: 'Why Building Owners and Residents in Downtown Cincinnati Call Us About a Flooded Basement',
    whyParagraph:
      'In a big building the leak almost never starts where the puddle sits, so our licensed plumbers establish the cause before touching anything, since repairing the wrong system costs ownership the most. Management sees the evidence, approves one flat figure and usually has us on site downtown the same day.',
    sharedFaqs: [
      {
        q: 'How can a property manager downtown tell pipe water from groundwater?',
        a: 'Find out where it pooled first and whether it stinks. Odorless water under a riser, in the heater room or below a pipe chase came from a supply line, and sewage climbing out of a garage drain points to the lateral. A seep through the foundation after heavy rain or while the river is up is groundwater, which calls for drainage outside the walls.',
      },
      {
        q: 'Why did the garage level of our building flood while the pit pump was running?',
        a: 'Three causes explain nearly all of these. Rain arrived faster than that pump could lift it, the outlet line was plugged or frozen so each cycle pushed water straight back, or the motor seized partway through the storm. Scoping the outlet and timing the pump under load shows which, and ownership receives a flat price.',
      },
      {
        q: 'When is it safe for staff to enter a flooded cellar in Downtown Cincinnati?',
        a: 'Only after electricity to that floor is off, because live panels, outlets or cords sitting in the water are the real hazard, more than anything stored there. If the electrical room is below and wading is the only way in, keep out and phone us, and keep everyone clear of sewage, which soaks deeper into concrete as hours pass.',
      },
    ],
  },
};
