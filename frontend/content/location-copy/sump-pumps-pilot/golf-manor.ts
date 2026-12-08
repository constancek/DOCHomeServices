import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const golfManor: LocationServiceCopy = {
  localParagraph:
    'Well under a square mile between Pleasant Ridge and Roselawn, Golf Manor is full of doubles and fourplexes, and about half its homes are rented, so a soggy pit anywhere in the village usually involves both an owner who pays and a tenant who should flag the trouble quickly. Census figures put the typical house at 1954, built when the village was still filling the lots developers had mapped out decades earlier, and pumps in houses like that were mostly squeezed in afterward, plugged into a laundry outlet. We diagnose it at the pit and you sign off on a set price before a carton gets opened.',
  emergencyParagraph:
    'A pump that gives up in a cloudburst lets the pit brim over, and the furnace and water heater, set lowest in the house, get wet before anything else. When the same storm drops the power, a lone pump without a battery standby simply stops, and water that rises through a floor drain rather than the pit may be a sewer backup instead of a pump fault. Unplug what you can reach from dry ground, because we can usually be there that day, weekends too.',
  commonIntro:
    'With duplexes and small apartment buildings mixed among the single houses in Golf Manor, these clues tend to surface first.',
  localFaqs: [
    {
      q: 'What happens next if my tenant reports water downstairs in Golf Manor?',
      a: 'As the owner, you book the visit, and we start by lifting the cover off the pit to see whether the pump, the float or the pipe leading outside has failed. Ohio’s ORC 5321.04 puts keeping supplied plumbing and appliances in safe working shape on the landlord, though leases themselves are not our department, and you get a flat figure before any repair begins.',
    },
    {
      q: 'Does a battery standby pump make sense for a double in Golf Manor?',
      a: 'In a two-family building that has already taken on water, it usually does, since one dead pump means two households dealing with the mess, and the summer storms that fill a pit fastest are the same ones that cut the lights. The standby sits next to the main pump and switches on by itself whenever the power drops out.',
    },
  ],
  overrides: {
    ctaLine: 'Sump pump repair and battery standbys for doubles and houses in Golf Manor',
    band1Heading: 'Signs You Need Sump Pump Service in Golf Manor',
    commonSituations: [
      'A pump that clicks on every few minutes in a fourplex even after the rain has stopped',
      'A puddle creeping across the floor of a double after a summer storm',
      'A damp, stale smell that tenants notice on the stairs',
      'A sump pump older than the furnace with no standby beside it',
    ],
    proseSections: [
      {
        title: 'Sump Pump Repair or Replacement in Golf Manor',
        body: 'In houses and doubles around Golf Manor, we most often find a float switch that rubs against the pit wall and refuses to drop, a flapper-style check valve that leaks so every load slides back for another lift, or a pipe out to the yard that is packed with silt or frozen near the wall. Each of those can be swapped for a modest sum while the motor still spins cleanly. Once the pump itself starts to whine, runs with no breaks or lets the water creep up during a storm, the smarter spend is a new one, since most pumps serve about 7 to 10 years. We quote the fix and the replacement together, so the owner decides with both numbers in view.',
      },
      {
        title: 'Sump Pump Installation and Battery Backup in Golf Manor',
        body: 'For a new pump in Golf Manor, the first job is learning how fast water enters the pit and where the old pipe lets it out, because mid-century retrofits here often dump it beside the foundation and the same water seeps right back. Then we choose a submersible or pedestal model with enough muscle for that inflow, since an undersized one falls behind after a few hours of steady rain, fit a new check valve, extend the pipe away from the house and work the float by hand to confirm it trips. Finally, water goes into the pit so we can watch a complete cycle. Where the house or double has flooded before, a battery standby pump is what we propose first.',
      },
      {
        title: 'Why Sump Pumps Fail in Golf Manor',
        body: 'Plain old age leads the causes in Golf Manor, right alongside pumps wired into an outlet that was never meant for them, while storm blackouts, floats that hang up, frozen or silted pipes and pumps too small for the building make up the rest. Every few months, peek at the plug and the breaker, tip the float up gently to feel it move, splash a pail of water into the pit to hear the motor start, and keep the end of the pipe outside free of leaves and packed snow.',
      },
    ],
    whyTitle: 'Why Owners and Tenants in Golf Manor Call Us for Sump Pump Service',
    whyParagraph:
      'Our licensed plumbers trace the failure at the pit, explain it in plain terms to the owner and the tenant alike, and set the price before any box is opened. They prove the float and check valve before leaving, add a battery standby where it fits, and wrap up most calls the same day.',
    sharedFaqs: [
      {
        q: 'How many years will a sump pump keep working in Golf Manor?',
        a: 'Workload decides it, so a pump that kicks on through every wet spring under a busy double wears faster than one that hardly runs. Signs it is near the end include running without pause, a fresh grinding sound and a water level that climbs during storms, and it is far easier to have us test it on a dry week than at the height of a downpour.',
      },
      {
        q: 'What usually makes a sump pump stop in a house in Golf Manor?',
        a: 'Most stoppages trace back to a float that sticks, a pipe outside that silts up or freezes, a blackout during a storm, a pump too small for the inflow, or a motor worn out by age, and in houses of this era a borrowed outlet often adds to the risk. A battery standby handles the blackout failures on its own.',
      },
      {
        q: 'What happens during a sump pump repair visit in Golf Manor?',
        a: 'We open the pit and check the float, the check valve, the pipe running outside and the motor until the real fault turns up, and you approve a flat price before any work begins. After the fix, on a submersible or a pedestal model, we fill the pit and watch the pump empty it before we head out.',
      },
    ],
  },
};
