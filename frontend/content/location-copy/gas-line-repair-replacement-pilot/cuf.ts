import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const cuf: LocationServiceCopy = {
  localParagraph:
    'Clifton Heights, University Heights and Fairview sit just below the UC campus, and in CUF the person who smells gas is usually a renter while the person who books the plumber is a landlord, since Census figures count well over eight in ten homes as rented. The old core west of Ravine Street is full of frame houses and doubles older than 1940, where the iron gas pipe has been extended, cut back and capped by owner after owner, and the larger 1970s buildings bring their own long branch runs. For any of them, we work out which joint is losing gas, give the owner one fixed number to approve, and keep the piping under pressure until it stays put.',
  emergencyParagraph:
    'Tenant or owner, anyone in CUF who catches a sulfur smell should get out of the unit and the building without touching a switch or a phone, then call 911 or the gas company from the sidewalk outside, then tell the landlord. The gas company will not feed piping it cannot stand behind, so our plumbers repair the broken section and hold it under a pressure check before the supply is restored, and most such calls are reached the same day, weekends too.',
  commonIntro:
    'Below the UC campus, where old houses have been divided into apartments many times over, these are the gas warnings tenants and landlords pass along to us.',
  localFaqs: [
    {
      q: 'As a landlord in CUF, am I responsible for a tenant’s gas leak?',
      a: 'Yes, because everything from the meter into the building is the owner’s piping, not the tenant’s and not the utility’s. Ohio’s ORC 5321.04 asks landlords to keep the plumbing and appliances they provide in good and safe working order, though we fix gas lines, not leases. Once your tenant is outside and the gas company has been called, we set up access with both of you.',
    },
    {
      q: 'Is a city permit required for gas pipe work in CUF?',
      a: 'Often it is, since CUF lies within the City of Cincinnati, and when a job calls for a permit, the Department of Buildings & Inspections has to inspect the work before the gas company will open the supply. We file at booking and request the inspection right after our pressure check passes, so a house full of tenants isn’t stuck without a stove longer than the repair requires.',
    },
    {
      q: 'Why are there so many capped pipes in my old double in CUF?',
      a: 'A building converted and reconverted over a century gathers capped ends wherever a stove, a space heater or a gas light was pulled out, and every one of those caps is another threaded joint that can loosen. When testing shows several of them seeping, rerunning clean pipe to the appliances still in use is often cheaper than resealing each cap.',
    },
  ],
  overrides: {
    ctaLine: 'Gas pipe repair for rentals, doubles and older houses in CUF, held under pressure before relighting',
    band1Heading: 'Signs of a Gas Line Problem in CUF',
    commonSituations: [
      'A tenant noticing a sulfur smell in the back stairwell of a divided house',
      'A whistle at the meter where old iron passes through the foundation',
      'A pilot on the shared water heater in a double that won’t keep burning',
      'One unit’s gas shut off after a kitchen remodel on the floor above',
    ],
    proseSections: [
      {
        title: 'Gas Line Repair or Replacement in CUF',
        body: 'How a gas line in CUF should be handled depends partly on how many owners the building has had, because each round of remodeling tends to leave its own fittings behind. A loose union or a cracked range connector in one apartment kitchen is a contained repair, and once the system passes a pressure check the gas goes back on. When every fix just exposes another weak joint further along, the old iron has run its course, and rerunning pipe to the units that still use gas is usually the better investment for the landlord. We walk the owner or manager through both routes, with a written price on each, and nothing begins until one is chosen.',
      },
      {
        title: 'New Gas Lines for Appliances in CUF',
        body: 'Landlords renovating units in CUF often want a gas range in each kitchen or a gas dryer in a shared laundry, which means planning for every appliance the building could run at once rather than just the newest one. We follow how the existing pipe branches from floor to floor, list what it already feeds, and size the addition so a top-floor stove still gets enough gas when a furnace lights below. The pipe and connectors go in to code, the full system is pressure-checked, the city inspects where a permit applies, and the gas company then restores service. In a house nearing its hundredth year, we test the original pipe before tying anything new into it.',
      },
      {
        title: 'What Causes Gas Line Leaks in CUF',
        body: 'In the older frame houses that fill much of CUF, leaks mostly start with corroded iron and with joints loosened by a century of warm summers and cold winters, followed by connectors knocked during unit turnovers and renovations. The hillsides add one more risk, since ground that shifts on a steep slope can strain a buried service line. Testing one branch at a time and watching the reading fall tells us exactly where to work.',
      },
    ],
    whyTitle: 'Why Landlords and Residents in CUF Call Us for Gas Line Service',
    whyParagraph:
      'Licensed plumbers trace the leak through a crowded building instead of guessing, give the owner a written price before a single joint is opened, and keep each repair or new run pressurized until it proves sound. If a modest repair will do, we say so, and most gas calls are handled the same day.',
    sharedFaqs: [
      {
        q: 'What should tenants in CUF watch for with gas piping?',
        a: 'The sulfur odor suppliers blend into natural gas is the main alert, and a hiss near a pipe, black soot on a burner or a pilot that keeps failing all deserve a report to the landlord. Anyone who feels dizzy indoors along with the smell should leave the building at once and call from outside.',
      },
      {
        q: 'How do landlords in CUF decide between fixing and rerunning gas pipe?',
        a: 'A fix replaces the single part that failed, perhaps a seeping union, a rusted fitting or a worn appliance connector, and keeps the rest of the building’s pipe in service. Rerunning puts in new pipe for a section or an entire run, which pays off when leaks keep appearing in different spots or the run is cluttered with caps from appliances removed long ago.',
      },
      {
        q: 'What does an emergency gas repair in a building in CUF involve?',
        a: 'With residents outside and the gas company’s valve closed, we isolate the damaged branch, pinpoint the escaping gas by testing rather than guesswork, and replace whatever failed. The piping is then pressurized and watched until the reading holds, the city inspects if a permit is involved, and only then does the gas company reopen the supply.',
      },
    ],
  },
};
