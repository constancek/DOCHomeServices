import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const miamitown: LocationServiceCopy = {
  localParagraph:
    'Most Miamitown AC calls come from apartments, and the owner or manager usually makes the call, since Census figures show 80.3% of homes here are rented. Most homes heat with electricity, so the work leans toward heat pumps and electric air handlers that run in winter too. Homes on the riverfront streets can flood when the Great Miami runs high, so equipment that took on water stays off until it’s tested. We trace what broke and settle the price with the owner before touching it.',
  emergencyParagraph:
    'Heat is hardest on older residents in Miamitown and anyone living alone, and it comes often enough to matter: in an average year, the National Weather Service tallies 21 Cincinnati days that reach 90 degrees. When cooling fails on one of those days, most broken heat pumps and central air units get a same-day technician once the owner or manager signs off, weekends too.',
  commonIntro:
    'Miamitown’s housing is mostly small apartment buildings from the 1970s to the 1990s, plus a share of prewar buildings. These are the calls we get most:',
  localFaqs: [
    {
      q: 'I rent in Miamitown. Can I call you about my AC myself?',
      a: 'Ask your landlord or building manager first, since in Miamitown they normally pick the contractor and pay for the work. Ohio Revised Code 5321.04 holds landlords to keeping supplied appliances in good and safe working order, so the AC in your unit is theirs to keep running. Before you report it, see whether the thermostat says cool and whether the filter looks gray, because both details help the owner’s contractor. Leases aren’t our department; air conditioners are.',
    },
    {
      q: 'Can I run my Miamitown AC after the Great Miami floods?',
      a: 'Not if water reached the outdoor unit or an air handler. Homes east of Front Street are among the first to take water when the Great Miami floods, and wet motors and controls in that equipment can short out once they are powered. Before the system goes back on, we test the electrical parts so a soaked component isn’t switched on blind.',
    },
  ],
  overrides: {
    ctaLine: 'Miamitown AC repair for apartments and their owners',
    band1Heading: 'Common AC Problems in Miamitown Apartments',
    commonSituations: [
      'A heat pump serving an upstairs apartment running nonstop while the rooms stay warm',
      'A drain pan overflowing in a utility closet and staining the ceiling of the flat below',
      'Several condensers behind one building, with the tenant unsure which one is theirs',
      'A prewar building split into flats where a later split system can’t keep up',
    ],
    proseSections: [
      {
        title: 'Signs Your AC Needs Repair, and When It Doesn’t',
        body: 'A tenant in Miamitown can settle two things before reporting a fault. Set the thermostat on cool and drop it a few degrees below what the room reads, and if your lease allows, change the filter. Cold air within an hour means you’re done. If not, report it when the indoor fan blows but the air stays warm, when water pools below the air handler, or when a breaker won’t hold after a single reset. Once the owner hires us, we check the equipment inside and out and describe the fault without jargon, and no repair happens until the owner agrees to a fixed price. Afterward, a thermometer at the vents proves the fix.',
      },
      {
        title: 'Repair or Replace Your AC in Miamitown?',
        body: 'Each Miamitown apartment unit carries its own age on a data plate, and that date matters more than the building’s. One 1970s block can hold condensers from three different decades. A heat pump under ten with one dead part gets fixed. One deep into its teens with a failing compressor usually gets swapped, and owners with a row of same-age units often come out ahead replacing them on a plan. Heat pumps that also heat apartments rack up hours faster than units that only cool, and climbing electric use with no change in habits usually means one of them is tired. We handle the permit on replacements.',
      },
    ],
    whyTitle: 'Why Miamitown Landlords and Tenants Call Us',
    whyParagraph:
      'In Miamitown, owners see the flat price first and tenants get a straight account of what failed. Every technician is licensed and insured and has been through background and drug screening. If a repair fails, you don’t pay.',
    sharedFaqs: [
      {
        q: 'How is AC repair priced in Miamitown?',
        a: 'We price by the fault, after finding it. Clearing a blocked drain line in an apartment utility closet is short work; tracing a leak in a heat pump coil is not. The owner approves one flat figure before anything starts, and nights or weekends cost no extra.',
      },
      {
        q: 'Should a Miamitown landlord repair or replace an apartment AC?',
        a: 'Fix a younger unit when one part gives out, like a fan motor or contactor. An older unit that loses its compressor or leaks a second time should go. Most Miamitown homes sit in buildings of five or more units, so an owner who replaces aging systems on a schedule spares tenants a July wait.',
      },
      {
        q: 'Why is my Miamitown AC blowing warm air?',
        a: 'Most apartments in Miamitown heat with electricity, so check that the heat pump isn’t still set to heat. After that, look at the filter and the breaker. Warm air past those points usually means lost refrigerant or a reversing valve that won’t shift, and the repair belongs to whichever technician the landlord sends.',
      },
    ],
  },
};
