import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const overTheRhine: LocationServiceCopy = {
  localParagraph:
    'Over-the-Rhine is a neighborhood of walk-up flats more than single houses, and Census figures put nearly nine in ten homes in buildings holding two or more units, with about seven in ten households renting. So water treatment here is mostly decided by whoever owns the building, and this page speaks to those owners and to the tenants who should flag murky, metallic or chlorine-heavy water with management. Most of the buildings predate the Second World War, and pipes and heaters that old shed rust and grit, so complaints often arrive from several floors in the same week. We sample the building’s water first and the owner signs off on a set figure before installation.',
  commonIntro:
    'In walk-up flats and attached rowhouses across Over-the-Rhine, these are the water complaints that climb the stairwell to the owner most often.',
  localFaqs: [
    {
      q: 'Can a single unit treat the water for every flat in my building?',
      a: 'Usually, as long as one supply pipe feeds all the flats, because equipment placed where that pipe enters the building cleans the water before it climbs to any floor. Older buildings in Over-the-Rhine that were carved into flats over the decades sometimes ended up with more than one feed, so we follow the piping during the sampling visit and price an arrangement covering every tenant.',
    },
    {
      q: 'My rented flat in Over-the-Rhine has murky water. Who handles it?',
      a: 'Start with your landlord or property manager, since the building’s pipes are theirs and they schedule our visit. Under ORC 5321.04 (A)(4), an Ohio landlord must keep the plumbing fixtures and appliances they provide in good and safe working order. Our job is the water, not the lease, so the owner books the sample and hears the results from us directly.',
    },
  ],
  overrides: {
    ctaLine: 'Building-wide water sampling and treatment for owners of walk-ups and rowhouses in Over-the-Rhine',
    band1Heading: 'Signs of Poor Water Quality in Over-the-Rhine',
    commonSituations: [
      'Murky water reported from several floors of one walk-up in the same week',
      'Chalk rings around the faucets of a long-rented rowhouse flat',
      'A strong chlorine smell in a freshly finished unit',
      'Rusty marks spreading through a shared laundry room',
    ],
    proseSections: [
      {
        title: 'Water Quality Testing and Treatment in Over-the-Rhine',
        body: 'Guessing gets costly when one building holds many flats, so in Over-the-Rhine, we always start by sampling the water for minerals, chlorine, suspended grit and metals. Rust shed by aging pipe will sail straight past a carbon bed, and a softener will not touch a chlorine smell, which is why the readings decide between softening, straining, a drinking faucet or a blend. We sit down with the owner, go through what the numbers mean in everyday terms, and put one set figure on the arrangement that suits the building. Nothing is connected until the owner approves it, and larger building-wide projects can be financed.',
      },
      {
        title: 'Water Quality Systems We Install in Over-the-Rhine',
        body: 'For walk-ups and rowhouses here, the main equipment usually sits where the supply enters at street level, so every flat, shower and washer upstairs is served from that one spot. A wound cartridge catches the rust and grit that aging pipe releases, and a carbon bed clears out the chlorine smell tenants complain about first. When readings show heavy minerals, a softener or conditioner pulls them out before they cake on heaters and fixtures throughout the building. Owners who want to offer tenants cleaner drinking water can add reverse-osmosis faucets in the kitchens, and we assemble the pieces around the sample.',
      },
      {
        title: 'Why Water Quality Matters for Homes in Over-the-Rhine',
        body: 'A carbon stage keeps chlorine, germs and metals such as lead and mercury out of the water tenants drink, and the improvement in smell is obvious from the first glass. For the owner, keeping rust and mineral cake out of old pipes, heaters and faucets means fewer drips and blockages to chase between leases. A jug in one fridge helps one household, while equipment sized for the building treats every flat, and we come back to confirm it is working.',
      },
    ],
    whyTitle: 'Why Owners and Landlords in Over-the-Rhine Call Us for Water Quality',
    whyParagraph:
      'Licensed technicians sample the building’s water before recommending gear, price one set figure for whatever the readings support, and connect it where the supply enters so every flat is covered, and they never sell a softener against a chlorine smell.',
    sharedFaqs: [
      {
        q: 'What does it cost to treat the water in a walk-up in Over-the-Rhine?',
        a: 'The figure depends on the equipment and on what the sample shows, and a walk-up with many flats on one supply is priced differently from a single unit. We sample first, explain the choices, and hand the owner one set figure before anything is connected, so the cost is settled at the start.',
      },
      {
        q: 'Which water treatment options suit apartment buildings?',
        a: 'Wound cartridges catch grit and rust, carbon beds handle chlorine smell, reverse-osmosis faucets supply drinking water, and softeners or conditioners deal with minerals. In apartment buildings in Over-the-Rhine, a cartridge and carbon bed where the supply enters are common, with a softener added when the readings call for one.',
      },
      {
        q: 'Do heavy minerals in the water damage old building pipes?',
        a: 'Greater Cincinnati Water Works puts hardness at 126 to 140 mg/L, about 7 to 8 grains per gallon. Water like that is safe to drink but rough on plumbing, because mineral cake grows inside pipes, heaters and faucets until flow drops and appliances wear out early, and a softener keeps that cake from forming.',
      },
    ],
  },
};
