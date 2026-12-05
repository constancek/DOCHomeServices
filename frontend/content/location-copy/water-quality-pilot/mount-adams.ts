import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const mountAdams: LocationServiceCopy = {
  localParagraph:
    'Up on the hill beside Eden Park, our water quality visits usually begin with someone who owns a double or a little apartment block, since roughly two out of three households in Mount Adams rent from a landlord. Half the buildings were standing before 1940, and a building that old hands its tenants water through decades of corroding iron and a tank heater that has seen better years, which explains the orange tinge in a bathtub or a crusty aerator. Renters who spot something odd in a glass ought to mention it to whoever collects the rent. Owners get a sample read first, then one agreed figure for the fix.',
  commonIntro:
    'In the old buildings perched above downtown, these are the water troubles that owners and renters on the hill describe when they phone us.',
  localFaqs: [
    {
      q: 'In Mount Adams, why does the water in my older building look rusty?',
      a: 'Orange or tea-brown water in a hundred-year-old building almost always starts inside its own walls, where iron flakes off corroded lines and silt gathers at the bottom of a tired tank heater. Our sample reading sorts out how much is grit and how much is dissolved metal, and a grit-catching cartridge where the supply comes into the building often brings back clear water while the owner weighs bigger repiping.',
    },
    {
      q: 'Is the water hard enough in Mount Adams to need a softener?',
      a: 'Greater Cincinnati Water Works puts hardness at 126 to 140 mg/L, about 7 to 8 grains per gallon, moderate by most measures yet plenty to cake a showerhead and lay a gritty floor of minerals inside a heater tank. For an owner who keeps replacing faucet cartridges and heaters in a double, a softener tends to earn its keep, and our sample confirms your number first.',
    },
    {
      q: 'I rent an apartment in Mount Adams and the water tastes off. What should I do?',
      a: 'Bring it up with your landlord or property manager, because the pipes and anything bolted onto them belong to the owner, who also chooses any filtering for the building. Ohio landlords carry a duty under ORC 5321.04 (A)(4) for the plumbing they provide. We filter and soften water, we don’t settle leases, so the owner schedules our sample visit.',
    },
  ],
  overrides: {
    ctaLine: 'Water sampling, softening and filtering for doubles, apartments and houses in Mount Adams',
    band1Heading: 'Signs of Poor Water Quality in Mount Adams',
    commonSituations: [
      'Orange-tinged bathwater in a building that predates the incline closing',
      'Chalky rings around faucets in a third-floor walk-up',
      'Rust marks in porcelain sinks that return within days of scrubbing',
      'A tank heater in a converted double gurgling with mineral grit',
    ],
    proseSections: [
      {
        title: 'Water Quality Testing and Treatment in Mount Adams',
        body: 'On the hill, reading a sample comes ahead of any sales talk, since a pre-war building often adds rust and silt of its own on top of whatever the city sends uphill. We look at mineral hardness, chlorine, suspended grit and dissolved metals, and the numbers sort the job, because softening resin ignores chlorine flavor and activated carbon leaves calcium free to crust a heater. Some doubles want one piece of equipment, others want two or three working in sequence, and some tenants mostly want cleaner glasses of water at the kitchen tap. Whatever the sample shows, we name one fixed figure and the owner signs off before we cut into a pipe.',
      },
      {
        title: 'Water Quality Systems We Install in Mount Adams',
        body: 'Most houses and doubles on the hill get their treatment at the spot where the city service first comes indoors, so baths, the laundry machine and the bathroom sinks all draw from treated supply instead of a lone kitchen spigot. First in line is usually a spun-polyester cartridge that grabs rust flakes, then a bed of activated carbon that pulls out the pool smell. When the sample confirms the minerals, a resin softener trades away the calcium before it can bake onto a heating element, and a membrane drinking setup in the sink cabinet suits the tenant who mostly cares about coffee. For apartment blocks we match capacity to the unit count.',
      },
      {
        title: 'Why Water Quality Matters for Homes in Mount Adams',
        body: 'For owners of century-old buildings, cleaner water means fewer calls from tenants about stained tubs and dribbling showerheads, because minerals and rust stopped at the service entry never get to settle inside the lines. Carbon and fine filtration hold back chlorine, mercury, lead and bacteria, so a glass from the tap tastes like water rather than a swimming pool. A countertop jug treats only the quart it holds, whereas proper equipment at the service entry covers every faucet in the building, and we come back to see it performing.',
      },
    ],
    whyTitle: 'Why Owners and Landlords in Mount Adams Call Us for Water Quality',
    whyParagraph:
      'Licensed technicians read a sample from your building before anybody suggests equipment, and the fixed figure we quote follows those readings. Treatment goes in where the service enters, so every unit benefits, and nobody here sells resin softeners as the fix for a chlorine flavor.',
    sharedFaqs: [
      {
        q: 'How much does water treatment cost in Mount Adams?',
        a: 'That turns on which equipment the sample calls for and how many units share the supply, so the reading happens before any figure is named. One rust cartridge for a single-family house runs well below softening plus carbon for a whole apartment block, and owners who prefer smaller payments on the bigger setups can ask about financing.',
      },
      {
        q: 'What types of water filtration systems are there?',
        a: 'Spun cartridges grab rust flakes and silt, activated carbon pulls chlorine flavor and smell, a membrane drinking setup purifies one faucet, and resin softeners or conditioners handle calcium. In older doubles around Mount Adams, the usual pairing is a rust cartridge feeding a carbon tank, with resin added once scale proves to be the bigger nuisance.',
      },
      {
        q: 'Can hard water damage the plumbing in an older building?',
        a: 'Mineral-heavy water poses no threat to your health, yet it punishes plumbing, laying calcium inside lines, tank heaters and faucet valves layer by layer. Where a building already has narrowed, decades-old iron, that crust chokes the flow even sooner and shortens the life of each heater it touches, and softening resin halts fresh buildup.',
      },
    ],
  },
};
