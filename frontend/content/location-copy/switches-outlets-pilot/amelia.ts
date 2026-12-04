import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const amelia: LocationServiceCopy = {
  localParagraph:
    'The village of Amelia was dissolved in 2019, yet most houses there are young. Census figures put the median one at 1995, with roughly four in ten finished since 2000, and close to four in ten households rent. With wiring that recent, newer places here mostly want additions rather than repairs: GFCIs where code asks, USB ports, or a separate line for a garage bench. In the apartment complexes, outlet trouble goes through the office. Either way, we meter the receptacle, trace its circuit and check the panel, own up when a reset did it, and lock the price before work.',
  emergencyParagraph:
    'Around Amelia, a receptacle letting off smoke, a switch that flashes, a plug fused into the wall, or a jolt from a metal plate should be phoned in at once, since each one means heat or current is going where it shouldn’t. While you wait, throw that breaker only if you’re standing on dry ground, and when flames or smoke show, leave first and ring 911. Most calls get same-day service, weekends too.',
  commonIntro:
    'Between the newer subdivisions and the apartment complexes, Amelia keeps us busy with these.',
  localFaqs: [
    {
      q: 'Can I book you for a dead outlet in my apartment in Amelia?',
      a: 'That call is for the landlord or the leasing office to make. Ohio’s ORC 5321.04(A)(4) leaves owners on the hook for keeping supplied electrical fixtures safe and working. Send a written note, and in the meantime feel free to push a GFCI reset or a tripped breaker back. We work on receptacles, not rental terms.',
    },
    {
      q: 'Who handles electrical permits for houses in Amelia since the village dissolved?',
      a: 'Clermont County Building Inspection covers the unincorporated townships, and each address in Amelia, as of now, belongs to Pierce or Batavia Township depending on which side of the old line it sits. Where outlet or circuit work needs a permit, we file it with the county and set up the inspection.',
    },
  ],
  overrides: {
    ctaLine: 'GFCI, USB and outlet repair for houses and apartments in Amelia',
    band1Heading: 'Common Outlet and Switch Problems We Fix in Amelia',
    commonSituations: [
      'A patio or garage GFCI in a newer house that trips after every heavy rain',
      'An apartment receptacle gone dead and reported through the leasing office',
      'A bonus room over the garage short on outlets and USB charging spots',
      'A light switch in a late-1990s house that makes the fixture flicker',
    ],
    proseSections: [
      {
        title: 'GFCI and USB Outlet Upgrades in Amelia',
        body: 'Houses built in Amelia since the 1990s mostly arrived with GFCIs in the baths, kitchen and garage, though a basement finished later or a patio receptacle added by a previous owner may have skipped them. The way the device works explains why those spots matter. It tallies current going out against current returning, and when the totals split, it treats the gap as current crossing a person and drops the power. It never senses water; water is merely the commonest way that stray path forms, which is why code expects them in kitchens, bathrooms, garages, basements and outdoors. USB ports are a convenience upgrade rather than a safety one, and they suit a teenager’s room or a breakfast nook.',
      },
      {
        title: 'Checks to Try Before Calling About an Outlet in Amelia',
        body: 'In Amelia, a fair number of silent outlets wake up without a service call. Hunt for the GFCIs, normally in a bath, the garage or along an outside wall, and press whichever reset popped, because one can protect receptacles across the house. Then scan the breaker rows for a handle that jumped, and work the wall switches as well, since one may feed the outlet. Renters can run through every step before phoning the office. Heat, buzzing, scorch marks, sparks, or a breaker that won’t stay put are a different matter and mean electrician work. A USB port or a smart switch upgrades things, but it doesn’t repair them.',
      },
      {
        title: 'When an Outlet Job Points to Panel or Wiring Work in Amelia',
        body: 'Before adding outlets or a garage line in Amelia, we test the panel and the wiring feeding it, since new circuits are only as sound as what supplies them. A panel without spare capacity gets Electrical Panel Replacement priced as its own item, and Home Rewiring is quoted the same way if the wiring falls short, so you decide on each one separately. All of it meets code, and Clermont County receives the permit request whenever one is required.',
      },
    ],
    whyTitle: 'Why Homeowners and Landlords in Amelia Choose Us for Switches and Outlets',
    whyParagraph:
      'Licensed electricians check the receptacle, its circuit and the panel before replacing a thing, and speak up when a reset solves it. Each device we install is grounded and wired to code at a flat price you approve.',
    sharedFaqs: [
      {
        q: 'How is the price set for outlet work in Amelia?',
        a: 'Testing comes before any number. Afterward, a flat rate climbs or falls with the outlet and switch count, the GFCI or USB choices, and whatever the circuit or panel needs. Landlords with several units may bundle them into a single quote, and financing is offered.',
      },
      {
        q: 'What does a GFCI do that a regular outlet doesn’t in a house in Amelia?',
        a: 'A plain receptacle just delivers power. A GFCI also follows the current flowing out and back, and if some goes missing, meaning it may be passing through someone, it shuts off fast. It isn’t a moisture detector; it detects the leak that moisture usually causes.',
      },
      {
        q: 'Can a handy homeowner swap outlets alone in Amelia?',
        a: 'We’d advise against it. The outlet has to suit its circuit, the ground has to exist and be connected, and the finished work has to meet code. A licensed electrician confirms those with a tester rather than by eye, and a wrong guess tends to show up later as a scorched box.',
      },
    ],
  },
};
