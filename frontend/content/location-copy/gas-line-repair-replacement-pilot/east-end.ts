import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const eastEnd: LocationServiceCopy = {
  localParagraph:
    'Along the river strip of the East End, two generations of gas piping share the same blocks, and the one behind your walls decides what our plumber goes looking for. Census figures date more than half the housing to before 1940, and those older rowhouses and doubles usually run on hand-threaded black iron, where a fitting creeps loose over many winters and an abandoned stove branch may still be plugged off. The newer places on Riverside Drive tend to have yellow CSST, and the usual write-up there is a missing ground strap, not escaping gas. Roughly four in five homes here burn gas for heat, so we prove every fix with a gauge reading and quote it in writing first.',
  emergencyParagraph:
    'A whiff of rotten eggs indoors anywhere in the East End is your cue to leave with the whole household, flipping nothing and dialing nobody until you are outside on the sidewalk. From there, ring 911 or Duke Energy Ohio. Their crew stops at the meter and keeps the valve shut until the broken piping is mended and proven tight, and our plumbers usually get to a gas call on the day it comes in, Saturdays and Sundays too.',
  commonIntro:
    'Riverside houses old and new give off different clues when their gas piping starts to fail, and owners along Eastern Avenue most often describe one of these.',
  localFaqs: [
    {
      q: 'What are all the plugged pipe ends I keep finding in my old rowhouse in the East End?',
      a: 'Those are leftovers from appliances that left long ago, like space heaters and second stoves, each sealed off where it branched instead of being pulled back. Any one of those plugs is a threaded joint that can begin to seep, so when our gauge drops on a run full of them, we quote sealing them and quote fresh pipe, and you pick.',
    },
    {
      q: 'After the Ohio River gets into a house in the East End, is the gas safe to turn back on?',
      a: 'Not until someone has looked. River water leaves grit in regulators, valves and flex connectors, and the current can shove piping off its hangers, so anything gas that sat underwater gets inspected, repaired where needed and held under test pressure before the utility reopens the meter. We do that check and the repairs it uncovers.',
    },
  ],
  overrides: {
    ctaLine: 'Leak repair, repiping and new gas branches for rowhouses and riverside homes in the East End',
    band1Heading: 'Signs of a Gas Line Problem in the East End',
    commonSituations: [
      'Sulfur odor near the meter of an old attached house off Eastern Avenue',
      'A water heater flame that sputters out on century-old black iron',
      'Unbonded yellow tubing called out when a newer Riverside Drive house sold',
      'A winter gas bill that jumped while the thermostat never moved',
    ],
    proseSections: [
      {
        title: 'Gas Line Repair or Replacement in the East End',
        body: 'Nine times out of ten, the trouble we find on a gas line in the East End comes from a single culprit, maybe a coupling that has begun to seep, a rust-pitted stretch of black iron near a damp wall or a flex connector that split when somebody slid the dryer back. Our plumber cures that one spot, reloads the line and reads the dial, and a needle that sits still means you are finished. Fresh pipe earns its cost when the dial keeps dropping after each fix, because then the iron itself is giving out, or when a run is so studded with plugged branches that sealing them one by one runs higher than new pipe. On Riverside Drive, clamping a bonding wire onto the CSST frequently clears the inspector’s note with no gas work at all, and you hear both options before anyone cuts.',
      },
      {
        title: 'New Gas Lines for Appliances in the East End',
        body: 'Somebody converting an electric kitchen to a gas cooktop in the East End, or adding a fireplace insert, first needs to know whether the old trunk can feed one more burner, since many of these lines were laid out for a single furnace and a tank heater. We trace the existing runs, total the demand of everything connected, then choose pipe diameter and fittings to suit, extend the branch to code and hold it under test pressure before the new appliance is ever lit. Our office files with the Department of Buildings & Inspections, whose inspector signs off before the utility reopens the gas. In houses still on original iron, the old section gets examined before anything new is tapped in.',
      },
      {
        title: 'What Causes Gas Line Leaks in the East End',
        body: 'On the older blocks, ninety-odd years of seasonal swelling and shrinking work threaded fittings loose, and iron near damp foundations rusts through. Kitchen and laundry makeovers jostle connectors, and a shovel in a side yard can gouge a buried service. Water that once sat around a regulator leaves its own damage. Whatever the source, our plumber walls off one section at a time and reads the dial until the drop is pinned to a fitting.',
      },
    ],
    whyTitle: 'Why Riverside Owners and Landlords in the East End Call Us for Gas Line Service',
    whyParagraph:
      'Our licensed plumbers hunt down the exact seep rather than replacing pipe on a hunch, and you sign off on one flat figure first. Nothing gets relit until the dial holds steady, and gas calls along the river usually get a visit that day.',
    sharedFaqs: [
      {
        q: 'Which clues suggest trouble with the gas piping in a house in the East End?',
        a: 'That sulfur odor is deliberate, an additive called mercaptan, and noticing it means getting out and phoning from the curb. The slower clues are a faint hiss at a fitting, a burner flame that leaves black marks, a water heater that keeps losing its flame and a bill drifting upward in a house where nothing changed, and each calls for a test.',
      },
      {
        q: 'Should an old gas line in the East End be patched or swapped out?',
        a: 'The gauge settles it. When a single coupling or connector caused the drop and the line holds once it is redone, patching is the honest answer. When the needle keeps sliding after each fix, or the run is crowded with plugged branches from old stoves, new pipe is cheaper over time, and we price both side by side.',
      },
      {
        q: 'Why does gas piping get treated more strictly than water plumbing?',
        a: 'A failing water fitting drips on the floor where you can see it, while a failing gas fitting leaves no trace except an odor that may not reach you. So the dial reading, not the wrench, says when the work is done, and city gas jobs carry a permit and inspection that a sink swap never needs.',
      },
    ],
  },
};
