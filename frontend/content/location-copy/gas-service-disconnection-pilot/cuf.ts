import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const cuf: LocationServiceCopy = {
  localParagraph:
    'Landlords take most gas shutoff calls in CUF, because Census figures count more than eight in ten homes here as rentals, and the utility will keep every one of those meters closed until a licensed plumber has mended the defect in the building’s own gas pipe and demonstrated that it no longer loses pressure. Gas heats over half the homes, so a shutoff in January can leave a whole house of tenants shivering as well as skipping showers. About four in ten units predate the Second World War, and the old threaded pipe and abandoned stubs inside them are exactly what a test exposes, which is why owners get a diagnosis and a signed flat quote first.',
  emergencyParagraph:
    'A tenant or owner who notices a gas odor should head straight outside, skipping switches and phone calls, and phone 911 or the gas company from the sidewalk. If the odor stays after the service was cut, gas is still trapped in the pipes. Without gas the water heaters go cold, and about 100 nights a year dip to freezing or below, putting gas-heated units at risk, so we reach most shutoff calls within the day, weekend calls included.',
  commonIntro:
    'In the rentals, two-families and prewar houses of CUF, gas tends to be cut off for reasons like these.',
  localFaqs: [
    {
      q: 'What should a renter in CUF do when the gas gets cut off?',
      a: 'Anyone smelling gas walks out first and makes the call from the street, and after that the landlord or property manager needs to hear about it, because the utility’s notice and the repair both fall to whoever owns the building. That owner hires us and signs off on the quoted price, and tenants get word from us on when to expect hot water again.',
    },
    {
      q: 'Is a landlord in CUF required to deal with a gas shutoff?',
      a: 'Ohio’s landlord statute, ORC 5321.04 (A)(4), obliges an owner to keep supplied plumbing, heating and appliances in good and safe working order, and lost gas on a rental generally lands there. Our trade is gas, not leases, so rent questions stay between the parties while we take care of the repair, testing and relighting.',
    },
    {
      q: 'How is a two-family house in CUF with separate meters handled?',
      a: 'Every unit gets traced from its own meter, since the utility sometimes clamps one side and leaves the other flowing, and sometimes shuts the entire building after a leak it couldn’t locate. One written figure covers whatever turns up across both units, and each side is tested and has its burners lit before our truck leaves.',
    },
  ],
  overrides: {
    ctaLine: 'Bringing gas back to rentals, two-families and older houses in CUF, tested and burning again',
    band1Heading: 'Why Gas Service Gets Shut Off in CUF',
    commonSituations: [
      'A two-family whose meter got clamped shut after an upstairs tenant reported an odor',
      'A prewar rental with a red-tagged furnace waiting on repair or replacement',
      'An apartment idle between leases that the utility wants tested before restarting gas',
      'Unpermitted pipe a previous owner ran inside an older building, now flagged by an inspector',
    ],
    proseSections: [
      {
        title: 'Getting Your Gas Turned Back On in CUF',
        body: 'An owner in CUF facing a building without gas has four hurdles ahead, and we clear each in turn. Diagnosis begins at the meter and moves room by room through couplings, connectors and appliances, because the defect might be one fatigued connector behind a stove or a corroded stretch of line that must come out, and no work proceeds until you’ve heard which. A failed water heater or furnace earns two quotes, one for fixing it and one for replacing it. Then comes the gauge test the utility insists on, then the Department of Buildings & Inspections signs off on permitted work, and finally we arrange the utility’s reconnect and light every unit’s appliances.',
      },
      {
        title: 'Red-Tagged Gas Appliances and Meter Locks in CUF',
        body: 'In older buildings around CUF, meters get padlocked over leaks, failed inspections and gas work done with no permit, while furnaces and water heaters collect red tags for a split heat exchanger, a ruined vent or a connector the utility distrusts. Whichever it is, nothing comes off until the defect is corrected, the system holds on a gauge and any needed inspection carries a signature. Hand us the tag or the notice from the doorknob, because it normally states the cause and saves the owner paying for detective work. Ohio law makes cutting that padlock a criminal act, and relighting a tagged unit simply reignites the hazard.',
      },
      {
        title: 'Vacant Homes and Gas Restoration in CUF',
        body: 'An older apartment in CUF that sits vacant between leases with its gas shut is a prime candidate for failing its first test in a long time. Pipe that has gone a long stretch without carrying gas, behind joints decades old, often hides leaks that only appear under pressure, and the utility won’t restart service there until someone shows the system staying tight. Sound pipe turns that into paperwork, leaky pipe turns it into a repair job, and we get it done before the new tenant arrives.',
      },
    ],
    whyTitle: 'Why Landlords and Residents in CUF Call Us After a Gas Shutoff',
    whyParagraph:
      'Owners hear from a licensed gas plumber, in ordinary words, what shut the gas off and what fixing it requires, along with a written price before work begins. Tenants without gas lose hot water and often heat, so we hurry, manage testing and filings, and relight everything.',
    sharedFaqs: [
      {
        q: 'What does it take for a landlord in CUF to get gas restored?',
        a: 'It takes a licensed plumber fixing the defect inside the building’s gas pipe and a test showing the system no longer drops, since the utility reconnects nothing short of that and another phone call won’t change its mind. We cover the diagnosis, the repair, the test and the filings, then line up the reconnection so tenants have gas again.',
      },
      {
        q: 'Could the owner or a tenant just cut the lock off the meter?',
        a: 'Neither may, because Ohio treats cutting a utility’s lock as a criminal offense, and the practical danger is worse, since a meter shut for a leak would send gas back into a known leak inside an occupied building. The lock remains until our work and the test are finished, at which point the utility removes it.',
      },
      {
        q: 'How is the price set for restoring gas to a rental in CUF?',
        a: 'Because the price hinges on what actually failed, we diagnose first and then put a flat figure in writing for the owner to approve before any work. Any reconnect fee the utility charges appears as its own line on our estimate, so the landlord can tell our charge apart from the utility’s.',
      },
    ],
  },
};
