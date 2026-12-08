import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const ludlow: LocationServiceCopy = {
  localParagraph:
    'Ask what we find first in Ludlow and it’s usually a basement with no GFCI. By Census count, the median house dates from 1938 and about six in ten predate 1940, wired when a basement held a coal bin and a single bulb. Upstairs, rooms come up short on outlets and some still lack a ground. We check the device, its feed and the breaker box before quoting, tell you if a reset or a breaker is the real answer, and set the price first.',
  emergencyParagraph:
    'Heat, crackling or scorch marks at a switch or outlet, a plug melted into its socket, or a shock from a plate means calling us that day. While you wait, shut that circuit off at the panel if your hands are dry and the path there is safe. Smoke or fire means getting outside and calling 911 instead. Most calls are seen same day, weekends included.',
  commonIntro: 'In the older houses and rowhouses of Ludlow, these four account for most calls:',
  localFaqs: [
    {
      q: 'Floodwater reached the outlets in my basement in Ludlow. Can I use them again?',
      a: 'Please don’t. When the river rises, the low north end of Ludlow can take water, and an outlet or switch that sat under it should be replaced, not dried and reused. Keep that circuit off until we’ve tested the wiring and boxes. Then we replace the devices and add GFCI protection where code calls for it.',
    },
    {
      q: 'Can you add outlets to an old rowhouse in Ludlow?',
      a: 'Yes. Attached houses take a little more planning because shared walls limit where cable can run, so we usually work from the basement or the attic. First we check that the panel and circuit can handle more outlets. You get the price before we cut a single opening.',
    },
  ],
  overrides: {
    ctaLine: 'Outlet and switch work for older houses in Ludlow',
    band1Heading: 'Common Outlet and Switch Problems We Fix in Ludlow',
    commonSituations: [
      'A basement or laundry area with no GFCI outlet anywhere near the water',
      'An upstairs bedroom where everything runs through one outlet and a strip',
      'An outlet so loose the charger slides out by itself',
      'A light switch that crackles or makes the bulbs flicker across the room',
    ],
    proseSections: [
      {
        title: 'GFCI and USB Outlet Upgrades in Ludlow',
        body: 'A GFCI does its job by counting current both ways. It sends power out to the appliance and expects the same amount back, and when some doesn’t return because it’s running through a person instead, it shuts the circuit quickly. It doesn’t sense water at all, though water is usually how those leaks begin. Code requires GFCI protection in kitchens, bathrooms, garages, basements and outdoors, and in Ludlow, older houses often have none in the basement laundry or by the back steps. While we’re working on receptacles, a USB outlet is a convenience we’re happy to add where phones and tablets charge, usually the kitchen or a bedroom.',
      },
      {
        title: 'Checks to Try Before Calling About an Outlet in Ludlow',
        body: 'In Ludlow, a dead outlet is often the victim of a GFCI that tripped somewhere else, and in these older houses that might be a basement laundry, a bathroom or the back porch, so find the button marked reset and push it. If nothing changes, the next stop is the breaker panel to look for anything tripped, and after that each wall switch in the room, because one may feed that outlet. Power back means no visit needed. USB outlets and smart switches make life easier, but they don’t repair a fault. Warmth, buzzing, scorching, sparks, or a breaker that trips again at once are the signs to call us.',
      },
      {
        title: 'When an Outlet Job Points to Panel or Wiring Work in Ludlow',
        body: 'Houses built before 1940 can hit the ceiling of their breaker panel or their cable long before you run out of uses for new outlets, so we measure both before adding anything. If either can’t cope, Electrical Panel Replacement or Home Rewiring appears on the quote as its own line beside the outlet job, and you decide. The work follows code, and if the job needs a permit, we pull it and set up the inspection.',
      },
    ],
    whyTitle: 'Why Homeowners in Ludlow Choose Us for Switches and Outlets',
    whyParagraph:
      'Every job starts with a licensed electrician testing the switch or outlet and what feeds it. If a reset or one new device fixes it, you’ll hear so, and whatever we do fit is grounded and wired to code at a price you’ve already agreed.',
    sharedFaqs: [
      {
        q: 'How do you price outlet and switch repairs in Ludlow?',
        a: 'We test, then name one flat price, and you decide before we lift a screwdriver. The count of devices, whether you want GFCI or USB, and whether old cable or the panel needs work all move it. Larger jobs can be financed, and weekend visits carry no overtime fee.',
      },
      {
        q: 'How does a GFCI keep people safe in a basement in Ludlow?',
        a: 'It compares the current it sends out with what comes back. A mismatch means current is escaping, possibly through someone standing on a damp floor, so it cuts the power fast. It doesn’t detect water directly. In a basement in Ludlow, that’s what makes it the outlet to have by the washer and sink.',
      },
      {
        q: 'Why hire an electrician to change an outlet in Ludlow?',
        a: 'In an older house, the wiring behind an outlet can date from several eras, and some boxes have no ground. Fitting a device safely means checking the circuit, grounding it correctly and meeting code. A licensed electrician does that, then tests the outlet under load before we leave.',
      },
    ],
  },
};
