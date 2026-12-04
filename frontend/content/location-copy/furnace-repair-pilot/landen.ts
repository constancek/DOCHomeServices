import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const landen: LocationServiceCopy = {
  localParagraph:
    'Heating repair in Landen almost always means electric equipment. Census figures put 88.4% of homes on electric heat and only about one in ten on gas, so the typical call is a heat pump with an indoor air handler, or an electric furnace. Most houses were built in the 1980s and 1990s, and condos and townhomes often hide that air handler in a closet or attic. Nearly nine in ten homes are owner-occupied, so you usually make the call yourself. We pin down the fault and price it before starting.',
  emergencyParagraph:
    'Under NOAA normals the CVG station logs about 100 nights a year at or below freezing. A home in Landen that loses heat on one of them chills fast, which is hardest on babies, older relatives and anyone unwell, and cold rooms can freeze pipes. We repair heat pumps as well as electric and gas furnaces, mostly the same day, weekends included.',
  commonIntro:
    'Almost every Landen heating call is electric: a heat pump, an air handler with backup strips, or an electric furnace. These are the usual repairs:',
  localFaqs: [
    {
      q: 'Why does my Landen heat pump switch to emergency heat?',
      a: 'The thermostat calls for backup strips when the heat pump can’t keep up, which is normal on the coldest mornings. If it stays on backup for days, something is wrong: low refrigerant, a defrost fault or a failing outdoor fan. Your Duke Energy Ohio bill will climb fast, so call before it runs a whole month.',
    },
    {
      q: 'Do I need a permit to replace a heat pump or furnace in Landen?',
      a: 'Landen sits in unincorporated Deerfield Township, where the Warren County Building Department enforces the mechanical code. Whether a straight swap needs a county permit depends on the job, so we confirm it before installing. A repair to the system you already have doesn’t need one.',
    },
  ],
  overrides: {
    ctaLine: 'Landen heat pump and furnace repair for houses, condos and townhomes',
    band1Heading: 'Common Furnace and Heat Pump Problems in Landen Homes',
    commonSituations: [
      'A 1990s heat pump stuck in defrost with ice building on the coil',
      'An attic air handler in a townhome with a backup strip burned open',
      'An electric furnace whose relay clicks but no element heats',
      'Upstairs bedrooms that stay cold while the heat pump runs nonstop',
    ],
    proseSections: [
      {
        title: 'Signs Your Furnace Needs Repair, and When It Doesn’t',
        body: 'A few quick checks can save you a service call, so run through them before you book. The thermostat should be set to heat, not emergency heat or off, and its batteries shouldn’t be dying. Electric systems often have two breakers, one for the outdoor unit and one for the air handler, so reset both. Then change a dusty filter and make sure the air handler door is closed tight, since many units won’t run with it ajar. If heat comes back, you don’t need us. Safety comes ahead of all of this, though: in the few gas homes, smelling gas means get out, leave every switch alone and call the gas company from outside, and with a carbon monoxide alarm, everyone leaves first. If the furnace still won’t heat after those checks, we diagnose the fault and quote the repair before working.',
      },
      {
        title: 'Repair or Replace Your Furnace in Landen?',
        body: 'Go by the equipment, not the subdivision. A house in Landen from 1987 may have a heat pump put in a few years ago, and a bad capacitor, defrost board or fan motor on that one deserves a repair, while a failed compressor on an older outdoor unit usually doesn’t. In the gas homes, a cracked heat exchanger means replacement, because it can let carbon monoxide inside. When equipment is replaced, we take care of any Warren County paperwork. Heat pump owners can also compare winter bills year to year, since an electric bill that jumps without colder weather usually means the backup strips are doing the heating.',
      },
    ],
    whyTitle: 'Why Landen Homeowners Call Us for Heating Repair',
    whyParagraph:
      'Landen runs on electric heat, and heat pumps and air handlers make up most of our work here. Every technician is background checked and insured, you approve a flat price up front, and we’ve been family owned since 1993.',
    sharedFaqs: [
      {
        q: 'What does heating repair cost in Landen?',
        a: 'We price it after finding the cause. A burned heat strip or a contactor is a modest job; a reversing valve or compressor is a big one. You get one flat-rate figure to approve before work starts, and no overtime on nights or weekends. If a breaker reset was the answer, we tell you.',
      },
      {
        q: 'Should I repair or replace my Landen heat pump?',
        a: 'Repair it when one part has failed and the compressor is healthy. If the compressor is gone on an older unit, or the system needs repairs every winter, replacement starts making sense. Read the date on the outdoor unit’s label, not the year the house was built. We price both side by side.',
      },
      {
        q: 'Why is my Landen heat blowing cold air?',
        a: 'During defrost, a heat pump blows cool air for a few minutes, and that’s normal. Longer than that, check the thermostat mode and the outdoor unit’s breaker. If the heat pump has stopped and the backup strips have failed too, the vents blow room-temperature air. That needs a technician.',
      },
    ],
  },
};
