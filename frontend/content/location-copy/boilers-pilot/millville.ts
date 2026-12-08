import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const millville: LocationServiceCopy = {
  localParagraph:
    'Millville is an old village with a lot of older basements, and that is where its boilers live. Census figures put the median home at 1958, with 23.4% built in 1939 or earlier, so radiators are common in the older houses. When Indian Creek flooded in March 2026, the mayor said almost every basement in the village took water, and a boiler that sat in it needs checking before it runs. Away from flood damage, the usual calls are lost pressure and worn pumps. We find the fault and quote it before work starts.',
  emergencyParagraph:
    'Millville sits in the same cold as the rest of the area: January lows near 23F (NOAA normals, CVG). Without heat, an older house cools quickly, which is hardest on babies, older relatives and anyone ill, and radiator pipes can be at risk in a long cold spell. Most no-heat calls get a technician the same day, weekends included.',
  commonIntro:
    'Most Millville boiler calls are older single houses heated by radiators. What we see:',
  localFaqs: [
    {
      q: 'Indian Creek flooded my Millville basement. Can I turn the boiler back on?',
      a: 'Leave it off until it is checked. Floodwater that reached the burner, gas valve, wiring or controls can ruin safety parts with no sign from the outside. We inspect the boiler, replace what was under water and tell you plainly whether it is worth repairing or should be replaced.',
    },
    {
      q: 'I rent in Millville. Who fixes the boiler?',
      a: 'The landlord does, if the boiler came with the rental. Under Ohio law (ORC 5321.04), landlords must keep supplied heating equipment in good and safe working order and furnish reasonable heat, so report the problem to them in writing. We fix boilers, not leases, and whoever books the visit approves the price.',
    },
  ],
  overrides: {
    ctaLine: 'Boiler repair for Millville’s older homes',
    band1Heading: 'Common Boiler Problems in Millville Homes',
    commonSituations: [
      'A 1930s house where the radiators farthest from the boiler barely warm',
      'A circulator pump that runs but no longer moves enough water',
      'Pressure that keeps falling and needs refilling every few days',
      'A boiler that shuts down on a lockout code on the first cold night',
    ],
    proseSections: [
      {
        title: 'Signs Your Boiler Needs Repair, and When It Doesn’t',
        body: 'Many cold-radiator problems in Millville end with a radiator key. Bleed off air where a radiator’s top stays cool. If it’s hot water heat and the needle sits low afterwards, feed in water until it reads normal. The thermostat should say heat and the boiler switch should be on. Heat back on means there’s no visit to book. A needle that keeps dropping, drips under the boiler or at a valve, a kettle-like rumble, a lockout code, a yellow flame or a cold floor mean it’s time for us. For a gas odor, leave, don’t flip anything, and call the gas company or 911 outside.',
      },
      {
        title: 'Boiler Maintenance or Replacement in Millville?',
        body: 'Read the year off the boiler’s plate; a Millville house from the 1930s can be on a boiler from the 2000s. A pump, valve, igniter or expansion tank going bad is a fix, even on an old boiler, provided the vessel stays dry. Water coming from the vessel or heat exchanger, or a fresh repair every winter, is the point where we draw up a replacement quote to sit next to the repair quote. Service in late summer or early fall takes about 60 to 90 minutes: we test pressure and the tank, hunt for leaks, run the safety controls, look over burner and venting, and bleed radiators.',
      },
    ],
    whyTitle: 'Why Millville Homeowners Call Us',
    whyParagraph:
      'Most of Millville is owner-occupied older houses in a small village just west of Hamilton. Each technician is licensed, insured and background-checked, we charge no overtime, and you approve the flat-rate price before work begins.',
    sharedFaqs: [
      {
        q: 'How much does a Millville boiler repair cost?',
        a: 'The fault decides. Replacing an igniter or bleeding a stubborn radiator is quick; fixing a leaking cast-iron section is a big job. We diagnose it, give you one flat-rate quote and begin only when you say so. Financing is available if the answer turns out to be a new boiler.',
      },
      {
        q: 'Repair or replace: what’s better for a Millville boiler?',
        a: 'Repair when the boiler holds water and a single part has failed; pumps, valves and controls are parts, not a reason to replace. When the vessel or heat exchanger leaks, or you are calling for repairs every winter, we show you both prices and let you choose.',
      },
      {
        q: 'Why are some radiators cold in my Millville home?',
        a: 'Most of the time it is air. Bleed the radiator until water comes out, then check the boiler pressure on a hot water system and top it up if needed. Radiators that stay cold after that usually point to a stuck valve, sludge in the pipes or a circulator pump that is wearing out.',
      },
    ],
  },
};
