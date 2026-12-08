import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const newRichmond: LocationServiceCopy = {
  localParagraph:
    'Around New Richmond, gas piping often serves a single appliance rather than the whole house, since Census figures count only a little over a third of village homes heating with gas, and electric heat covers most of the others. That leaves many kitchens with a gas range, or a laundry corner with a gas dryer, hanging off a short run from the meter. Houses here typically date from about 1986, so black iron joints with decades on them sit alongside yellow CSST in the newer builds, where we look for the ground bond. Whatever we find, you see the flat figure before a wrench turns, and the line must sit steady on our gauge afterward.',
  emergencyParagraph:
    'Should that sulfur odor turn up indoors, walk everyone outside before you flip, unplug or dial anything, and only then ring 911 or the gas company from the street or a neighbor’s porch. Service stays shut until the damaged piping is mended and holds pressure, because the utility refuses to refill pipe nobody has shown to be sound, and in New Richmond, we usually get there the day you call, Saturdays and Sundays too.',
  commonIntro:
    'Riverfront houses and the newer streets of New Richmond tend to show gas trouble in the following ways.',
  localFaqs: [
    {
      q: 'Why would a house in New Richmond with electric heat ever need a gas plumber?',
      a: 'Because electric heat doesn’t mean electric everything, and a fair number of village houses still send gas to a cooktop, a clothes dryer or a water heater through a modest branch off the meter. That branch has threaded joints and a flexible connector at each appliance, both of which wear or get yanked over time, so we trace it end to end and quote the repair before touching it.',
    },
    {
      q: 'Is it safe to relight appliances after the Ohio River gets into the house?',
      a: 'Not until someone has checked them, because muddy water can pack grit into valves and regulators and can nudge a run of pipe off its hangers. We go over every connector, appliance and length of piping that went under, repair whatever the water spoiled, and hold the system under pressure before the gas company brings service back.',
    },
    {
      q: 'Who pays for a gas line repair in a rented house in New Richmond?',
      a: 'The owner pays, although the renter’s part comes first, which is getting outside, phoning the gas company or 911 and then telling the landlord, ideally in writing. Ohio’s ORC 5321.04 makes landlords keep the heat and appliances they provide safe and in good repair, and since our job is the piping rather than the lease, we schedule around both of you.',
    },
  ],
  overrides: {
    ctaLine: 'Leak repair, CSST bonding and new gas runs for houses across New Richmond',
    band1Heading: 'Signs of a Gas Line Problem in New Richmond',
    commonSituations: [
      'An eggy whiff by the laundry where a gas dryer shares an otherwise electric house',
      'A water heater pilot in a 1980s home that keeps blinking out',
      'A monthly gas bill swelling though nothing new has been hooked up',
      'A kitchen remodel that jostled the range connector loose',
    ],
    proseSections: [
      {
        title: 'Gas Line Repair or Replacement in New Richmond',
        body: 'Fixing a gas line in New Richmond rarely means tearing everything out of the house. Most of the time we remake one seeping union, swap a few feet of pitted black iron or change a flexible range connector that split when the stove was slid out for cleaning, and once the needle stays put, the work is done. Full replacement earns its keep only when the test keeps tripping in fresh spots, a sign the metal is spent, or when an old run carries so many dead capped outlets that new pipe costs less than nursing them along. Newer village houses with CSST often need nothing more than a ground bond, and we spell out each route before you pick.',
      },
      {
        title: 'New Gas Lines for Appliances in New Richmond',
        body: 'Electric heat is so common in New Richmond that a new gas run here usually exists for one appliance someone really wants, maybe a range for a serious cook, a dryer, a fireplace insert or a standby generator for outages. Before any pipe is cut we map where the meter sits, what already burns gas and how far the new branch has to travel, then size it so the water heater or furnace never starves when everything fires at once. We build it to code, handle the permit wherever the job calls for one, hold it on a gauge through inspection, and the gas company then turns it on. An old branch already feeding several appliances gets a look before we add another.',
      },
      {
        title: 'What Causes Gas Line Leaks in New Richmond',
        body: 'What we usually find behind a leak in the village is time, in the form of threads that decades of warm summers and cold winters have slowly backed off, and rust on older black iron that runs close to damp soil or block walls. Appliance connectors kink when a dryer or range is dragged out, and a post-hole digger or a deck footing can bite into a buried service line. Closing off one section at a time and reading the needle tells us exactly which stretch is bleeding pressure.',
      },
    ],
    whyTitle: 'Why Homeowners in New Richmond Call Us for Gas Line Service',
    whyParagraph:
      'We send licensed plumbers who hunt down the actual leak, price it flat before a single union is loosened and keep every repair and new run on a gauge until it proves tight. They tell you straight when a small repair will do, and most callers in New Richmond see us that same day.',
    sharedFaqs: [
      {
        q: 'How would I know the gas piping in my house in New Richmond is in trouble?',
        a: 'Gas is odorless until the supplier adds mercaptan, the chemical behind that rotten-egg stink, so smelling it or hearing a faint hiss at a fitting means leaving and calling from outside. Slower clues include a pilot that won’t hold, black soot at a burner, a dead stripe of lawn above a buried line or a bill climbing without any new appliance to explain it.',
      },
      {
        q: 'What separates fixing a gas line from replacing it?',
        a: 'Fixing addresses one defect on otherwise sound pipe, perhaps a seeping union, a pitted few feet or a cracked connector, and it’s complete once the gauge stops moving. Replacing means new pipe for a run that fails in spot after spot or bristles with capped dead ends, and for village houses we price both side by side so the choice stays yours.',
      },
      {
        q: 'What actually happens on an emergency gas call in New Richmond?',
        a: 'With the household outside and the meter valve closed, we shut off the suspect branch and hunt for the exact point of escape instead of replacing pipe on a hunch. The repair is followed by pumping the line up to test pressure and watching the needle until it holds, then any required inspection, and only after that will the gas company reopen the meter.',
      },
    ],
  },
};
