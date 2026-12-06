import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const overTheRhine: LocationServiceCopy = {
  localParagraph:
    'Building owners, landlords and associations in Over-the-Rhine are who we write this for, since most households here rent and the bulk of units sit stacked inside multi-family buildings, which puts a closed gas meter squarely on the owner’s desk. Service stays off until a licensed plumber corrects the defect downstream of the meter and the risers and branches keep their pressure on a gauge. Seven in ten units went up in 1939 or earlier and only about half are gas-heated, Census figures show, so a shutoff may silence the tank heaters and kitchen ranges while electric heat keeps tenants warm. We isolate the cause and agree a written price with ownership before any work.',
  emergencyParagraph:
    'Any resident of a building in Over-the-Rhine who smells gas should take the stairwell down and out, skipping elevator buttons, buzzers and light switches, and call 911 or Duke Energy Ohio from the street outside, then let the manager know so the owner can book the fix. Odor that lingers in a hallway after the meter was closed means some gas remains in the risers. We reach most shutoff calls within the same day, weekends included, so apartments do not go long without hot water.',
  commonIntro:
    'Shutoffs in Over-the-Rhine nearly always land on owners of old walk-ups and the risers that feed them, and they typically begin with one of these:',
  localFaqs: [
    {
      q: 'My apartment in Over-the-Rhine has no gas. What should a tenant do first?',
      a: 'Smell gas and you leave first, phoning from out on the sidewalk. With no odor, send your landlord a written note and pass along whatever tag the utility left. Ohio’s ORC 5321.04 makes landlords keep the heating and appliances they provide in good and safe working order, so the owner books us, because we repair gas piping, not leases.',
    },
    {
      q: 'Can one apartment in a building in Over-the-Rhine get gas back while the rest stay on?',
      a: 'Frequently, yes, though it depends on how the building was piped and metered over the decades. We start at the meter serving that unit, repair and test its branch, and if the defect lives in a riser shared by several apartments, the owner hears which units must be isolated, and why, before we close anything.',
    },
  ],
  overrides: {
    ctaLine: 'Gas restored to walk-ups and rowhouses in Over-the-Rhine for owners and associations',
    band1Heading: 'Why Gas Service Gets Shut Off in Over-the-Rhine',
    commonSituations: [
      'An apartment sitting vacant between leases whose branch now needs a gauge test',
      'Escaping gas at old riser fittings in a building put up before 1940',
      'A tagged tank heater serving a whole stack of units',
      'Piping run during a past renovation that never had a permit',
    ],
    proseSections: [
      {
        title: 'Getting Your Gas Turned Back On in Over-the-Rhine',
        body: 'Once a walk-up in Over-the-Rhine has lost gas, ownership gets a call from us standing at the meter bank, where we begin tracing each riser and branch through its fittings and valves to the appliances it serves, and no repair is authorized until the owner hears what we turned up. Sometimes a single range hookup in one unit is the whole problem, while other buildings need a corroded riser replaced floor by floor. A failing tank heater gets two prices, one to mend it and one to swap it. Afterward the repaired piping is sealed and held at test pressure on a gauge, the result the utility requires, and the Department of Buildings & Inspections approves the permitted work before we schedule the reconnect and light every unit’s burners.',
      },
      {
        title: 'Red-Tagged Gas Appliances and Meter Locks in Over-the-Rhine',
        body: 'Inside the older walk-ups of Over-the-Rhine, a technician will tag a furnace or tank heater after spotting a split heat exchanger, a flue that won’t draft up the chimney or a hookup worn thin, and will padlock a meter over escaping gas or piping that skipped its permit or flunked review. Each stays until the defect is remedied, holds on a gauge and, where permitted, clears inspection. Owners should file the tag or door hanger, because the reason noted there speeds our search. Cutting that padlock is a criminal offense under Ohio law, and relighting a tagged heater with a building full of renters returns gas to the very hazard the utility shut down.',
      },
      {
        title: 'Vacant Homes and Gas Restoration in Over-the-Rhine',
        body: 'Units that sat idle between leases, and whole buildings in Over-the-Rhine left empty ahead of a rehab, often carry riser piping that slips on its first gauge reading, and the utility wants a pass before supplying a property dark that long. Sound pipe turns that into paperwork, while a leak means we locate it, repair it and retest so the apartment can be leased again.',
      },
    ],
    whyTitle: 'Why Owners and Landlords in Over-the-Rhine Call Us After a Gas Shutoff',
    whyParagraph:
      'Owners in Over-the-Rhine get a plain account from our licensed gas plumbers of what silenced the meter and what it costs to revive, written down beforehand. We handle the gauge test, the permit and the utility forms, hurry because renters lose hot water, and relight every unit.',
    sharedFaqs: [
      {
        q: 'How does a building owner get gas turned back on in Over-the-Rhine?',
        a: 'The defect on the building side of the meter has to be corrected by a licensed plumber and the risers have to hold pressure on a gauge, and no amount of calling the utility changes that order. We trace it, repair it, test the system, get the city sign-off and then request the reconnect.',
      },
      {
        q: 'May a landlord or tenant reopen a locked meter on their own?',
        a: 'Neither may. Ohio treats breaking a utility lock as illegal, and in a stacked building it endangers every household, because a meter closed over a leak reopens straight into that leak with neighbors above and below. The lock comes off after our repair passes its test.',
      },
      {
        q: 'What exactly happens during a gas pressure test?',
        a: 'We close off the piping, pump it up to test pressure and watch a gauge to see if the needle stays put. Either it holds or it drifts, and a drift means we keep hunting the leak until it holds. The utility relies on that reading before it supplies piping it does not own.',
      },
    ],
  },
};
