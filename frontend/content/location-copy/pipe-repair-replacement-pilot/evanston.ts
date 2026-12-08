import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const evanston: LocationServiceCopy = {
  localParagraph:
    'Evanston is mostly pre-war houses, and pipe repair here follows from that. Census figures put the median home at 1938, with about seven in ten built before 1940, so original iron stacks and steel water lines turn up in many of them. Most homes are single-family, with a fair number of two-family houses and some apartment buildings, where tenants report leaks to the landlord, who books the work. Once we find the failure, you approve a written price before we open a wall.',
  emergencyParagraph:
    'Inside an old plaster wall in Evanston, a burst line sends water down through the floors to the basement until the main valve is shut, and plaster that stays wet breeds mold, worst for anyone with asthma. The danger peaks when the January low dips to about 23°F, because pipe running along an exterior wall can freeze. Same-day help reaches most burst pipes, weekends as well.',
  commonIntro:
    'In Evanston, old houses tend to warn you about a failing pipe in a few familiar ways:',
  localFaqs: [
    {
      q: 'How do you inspect the iron stack in a house in Evanston?',
      a: 'We run a camera down the stack from a cleanout or the roof vent. It shows cracks, rusted-through spots and heavy scale, and whether the trouble is one section or the whole run. You watch the video with us and get a written price for repair or replacement.',
    },
    {
      q: 'Who repairs a leaking pipe in a rented house in Evanston?',
      a: 'Your landlord is. Ohio’s statute for landlords, ORC 5321.04 (A)(4), assigns upkeep of supplied plumbing to the owner. Put your report in writing, shut the nearest valve if it’s safe to reach, and keep a copy. Leases aren’t our business, and we come out when the owner calls and approves the price.',
    },
  ],
  overrides: {
    ctaLine: 'Same-day help with burst and leaking pipes in older houses in Evanston',
    band1Heading: 'Signs of a Damaged Pipe in Evanston',
    commonSituations: [
      'A brown stain on the first-floor ceiling below the bathroom',
      'Pressure that fades at the upstairs shower because steel pipe has closed up inside',
      'Gurgling or slow drains on more than one floor from an old iron stack',
      'Cracked plaster beside an exterior wall where a pipe froze',
    ],
    proseSections: [
      {
        title: 'What Causes Pipe Damage in Evanston',
        body: 'In Evanston, most of the pipe damage we see comes from age. Steel water pipe in pre-war houses rusts from inside, narrowing until pressure drops and the threaded joints weep. Iron drain stacks corrode and crack too, sometimes inside a wall where nobody sees it until a ceiling stains. Cold brings its own trouble, since pipes in exterior walls of older houses can freeze in a deep cold, and chemical drain cleaners speed up the corrosion already under way in old drains. Each cause has its own fix, so we confirm which one you have before pricing the job.',
      },
      {
        title: 'Pipe Repair or Replacement in Evanston',
        body: 'A lone failed joint, stop or short piece gets cut out and replaced, and sound pipe on either side stays. Pipe split, crushed or rotted through end to end means replacing that run, and for an iron drain under the cellar floor, a no-dig technique may limit how much concrete is broken, if the route cooperates. When steel is giving out in room after room, replumbing the house tends to beat patching over the long haul. The figure is on paper before cutting, permits are pulled where the code says so, and we test everything once it’s back together.',
      },
      {
        title: 'Leaky Pipe Repair and Leak Detection in Evanston',
        body: 'In an old house, water from a leak runs along pipes and lath before it shows, so the stain can sit well away from the source. Leak detection finds the worn valve, the joint inside the wall or the corroded pipe below. We open only that spot and repair it, instead of cutting into old plaster in several places looking for it.',
      },
    ],
    whyTitle: 'Why Homeowners in Evanston Choose Us for Pipe Repair',
    whyParagraph:
      'We pin the leak down before touching old plaster, tell you plainly whether a splice or a new run is the honest fix, and put the figure in writing. Licensed plumbers answer burst pipes that day.',
    sharedFaqs: [
      {
        q: 'How do you decide between repairing and replacing pipe in Evanston?',
        a: 'We look at the whole run, not only the leak. One bad joint on sound copper gets repaired. Steel rusted thin, or a stack cracked along its length, gets replaced, since patching it just moves the next leak. You decide with the written price in hand.',
      },
      {
        q: 'What does leak repair look like in an older house?',
        a: 'We trace the leak with detection tools before touching plaster, so we open one small section instead of a wall. Then we replace the joint, valve or pipe that failed and run water to check it. The rest of the wall stays as it was.',
      },
      {
        q: 'Is chemical drain cleaner safe for old drains in Evanston?',
        a: 'Not really. Caustic cleaners sit in the low bends of old iron and keep eating metal that rust has already thinned, and a clog can become a leak. In pre-war houses, we clear the line mechanically and run a camera to check what’s left.',
      },
    ],
  },
};
