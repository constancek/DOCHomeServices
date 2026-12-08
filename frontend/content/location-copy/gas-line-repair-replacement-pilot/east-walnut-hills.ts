import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const eastWalnutHills: LocationServiceCopy = {
  localParagraph:
    'Gas service in East Walnut Hills changes character from one side of DeSales Corner to the other. Census figures put roughly half the housing before 1940, mostly detached and attached houses on threaded black iron, while tall postwar apartment and condo towers along Madison Road hold a large share of the rest. Under six in ten homes heat with gas, so a high-rise unit may have nothing on gas but a cooktop. Older houses bring stiff unions and a plugged branch where a parlor heater once stood, while in the towers the building manager or association usually places the call. Every job ends with a steady gauge and a price you approved beforehand.',
  emergencyParagraph:
    'Anyone in East Walnut Hills who notices that sulfur smell indoors should leave first, whether that means the front porch or the tower lobby, and avoid working any switch, elevator button or phone until they are outside. Call 911 or Duke Energy Ohio from the sidewalk. Their technician seals off the meter and leaves it that way until the faulty piping is mended and holds test pressure, and a plumber from our crew can usually reach you on the day you call, weekends as well.',
  commonIntro:
    'The clues below cover most of the gas calls we answer in East Walnut Hills, from the older houses off Woodburn Avenue to the apartment towers along Madison Road.',
  localFaqs: [
    {
      q: 'In a condo tower in East Walnut Hills, who owns which piece of the gas line?',
      a: 'Usually the association is responsible for the risers and common piping, and each owner is responsible for the branch inside the unit, though your declaration has the final word. Renters go through the management office. Whoever owns the section, anyone smelling gas leaves first and calls from outside, and we coordinate with the manager to isolate the right riser.',
    },
    {
      q: 'Our house near DeSales Corner heats electrically. Can it still get a gas cooktop?',
      a: 'In most cases, provided a gas service already reaches the house for a water heater or dryer, or the utility can bring one in. We check what the existing pipe feeds, choose a size for the cooktop, run the branch to code and hold it under test, and the permitted work passes inspection before the gas is opened.',
    },
  ],
  overrides: {
    ctaLine: 'Gas leak repair and cooktop or fireplace lines for houses and towers in East Walnut Hills',
    band1Heading: 'Signs of a Gas Line Problem in East Walnut Hills',
    commonSituations: [
      'Sulfur odor drifting into the corridor of a postwar apartment tower',
      'Black streaks above the burners of a cooktop in an electrically heated unit',
      'A thin whistle at the meter of an older house off Woodburn Avenue',
      'An original iron line that needs checking before a gas dryer joins it',
    ],
    proseSections: [
      {
        title: 'Gas Line Repair or Replacement in East Walnut Hills',
        body: 'Inside the older houses of East Walnut Hills, the usual repair targets one stubborn union that has started to seep, a length of iron gone flaky near an outer wall or a cooktop hose split during a kitchen refit. Our plumber remakes that piece, charges the line and watches the needle, and when it stays parked, that one fix is the whole job. Things change when the needle wanders again after each repair, which tells us the iron itself is spent, or when generations of appliance changes have left the run dotted with plugged tees, because then new pipe beats sealing each relic. In the towers, a missing bond on CSST often explains an inspector’s note with no leak present. You get both routes, priced, before we cut anything.',
      },
      {
        title: 'New Gas Lines for Appliances in East Walnut Hills',
        body: 'Putting a gas fireplace, range or dryer into a house in East Walnut Hills begins with sizing up the old trunk, which was laid out long before anyone imagined a modern kitchen range. We trace the runs, add up every appliance’s demand, choose pipe size and fittings for the total, extend the branch to code and hold it under test pressure before lighting anything. We file the permit with the Department of Buildings & Inspections, whose inspector approves the work before the utility reopens the valve. For a tower unit, management signs off before any shared riser is opened.',
      },
      {
        title: 'What Causes Gas Line Leaks in East Walnut Hills',
        body: 'Prewar houses here mostly leak at threaded unions that decades of seasonal movement have slackened, or where iron rusts beside damp masonry. In the towers, connectors get jostled whenever a unit is renovated or an appliance is swapped. A newer CSST run usually draws a bonding note rather than a leak. Our plumber closes one branch at a time and reads the dial until the fault shows itself.',
      },
    ],
    whyTitle: 'Why House Owners and Condo Boards in East Walnut Hills Call Us for Gas Line Service',
    whyParagraph:
      'Licensed plumbers follow the dial to the exact failing fitting, so the flat figure you approve beforehand pays for the real fix. No burner is relit until the needle holds steady, and we reach most calls near DeSales Corner the day they come in.',
    sharedFaqs: [
      {
        q: 'What warns a resident of East Walnut Hills that the gas piping is failing?',
        a: 'The rotten-egg smell is put into natural gas on purpose, and catching it means walking out and calling from the street. Less dramatic warnings include a faint hiss near a pipe, soot on a cooktop, a pilot that keeps dying and a bill rising with no change at home, and tower residents should pass any of them to management.',
      },
      {
        q: 'How do you judge whether old gas pipe can be fixed or must go?',
        a: 'We charge the line and watch it. A single bad union or hose that holds once remade calls for a fix. Repeated drops in new places, or a run cluttered with plugged tees from long-gone heaters, point to new pipe as the cheaper path. You see what the dial showed and the price of each.',
      },
      {
        q: 'Why do gas lines start leaking in older Cincinnati houses?',
        a: 'Mostly from age, because a century of warm and cold seasons loosens threaded unions and damp walls corrode iron. Kitchen refits knock connectors out of place, digging can nick a buried service, and on newer CSST the usual note is a missing bond rather than escaping gas. A test confirms which before we recommend anything.',
      },
    ],
  },
};
