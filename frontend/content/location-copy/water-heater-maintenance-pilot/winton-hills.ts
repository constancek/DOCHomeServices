import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const wintonHills: LocationServiceCopy = {
  localParagraph:
    'Tenants in Winton Hills don’t book tank service; the owner does. Census figures count 97.0% of homes as rented, most of them CMHA units at Winton Terrace and Findlater Gardens, where the housing authority handles heaters through its own work orders. Our maintenance customers are the private owners: two-family houses and small buildings, typically one tank per unit in a basement or closet, plus a handful of owner-occupied homes. Each heater is quoted before work, and a tank not worth servicing is called that.',
  commonIntro:
    'Private landlords in Winton Hills usually schedule a tank service after one of these:',
  localFaqs: [
    {
      q: 'I’m a CMHA tenant in Winton Hills. Can I schedule water heater maintenance?',
      a: 'Not with us. CMHA or its property manager is responsible for heaters in its units, so submit a work order describing the noise, the smell or the leak. If there’s water on the floor, say that clearly so it’s handled first. Please don’t open the burner cover or the breaker panel yourself.',
    },
    {
      q: 'I own a two-family in Winton Hills. What are my tenants entitled to?',
      a: 'Under ORC 5321.04, division (A)(4) requires you to keep appliances you supply safe and working, and (A)(6) requires running water and reasonable hot water. A yearly round on both tanks is an easy way to avoid a cold-shower complaint. We look after water heaters; the lease terms are yours.',
    },
  ],
  overrides: {
    ctaLine: 'Yearly tank checks for privately owned rentals in Winton Hills',
    band1Heading: 'Signs a Water Heater in Winton Hills Is Due for Maintenance',
    commonSituations: [
      'A two-family with a tank on each floor and no dated service record',
      'A tenant’s note about popping noises from the basement',
      'Hot water that runs out before the kids are through the bath',
      'A rental just bought from another owner, heater age unknown',
    ],
    proseSections: [
      {
        title: 'What Water Heater Maintenance Includes in Winton Hills',
        body: 'Sediment is what the visit is built around. The water brings minerals in, they settle under the tank’s contents, and the burner or elements have to heat through them, which tenants report as popping or hot water that won’t last. So we drain and flush the tank, making sure the drain valve in that basement or closet closes cleanly after. The anode rod, whose job is to corrode in the tank’s place, gets inspected and priced if it’s gone, and we test the relief valve and its discharge line. On a gas tank we also check the burner, pilot, vent and gas line, on an electric one the elements and thermostats, and on both the shutoff and supply lines. The owner approves any repair before we do it.',
      },
      {
        title: 'When Water Heater Maintenance Is Worth It, and When It Isn’t',
        body: 'For a landlord in Winton Hills with tanks in several units, a yearly round is the plainest case for maintenance. It also makes sense on a working tank never flushed, a rental bought without records, and a heater that’s just started popping. It makes no sense on a tank with water seeping from its body; that’s replacement territory, and flushing won’t change it. A tank giving rusty hot water or nearing its end gets the same call from us: keep the money for its replacement. For healthy tanks once a year is enough, and owners comfortable with tools can drain a few buckets between visits.',
      },
      {
        title: 'Tank and Tankless Water Heater Maintenance in Winton Hills',
        body: 'Most private rentals we see here have tanks, and those get the flush and anode check, with burner and vent attention on gas units and an element and thermostat test on electric ones. Should you own a tankless unit, it gets descaled by circulating cleaning solution through the heat exchanger, and its inlet filter gets cleaned. When a tank reaches replacement time, we can compare tankless with you, without any push.',
      },
    ],
    whyTitle: 'Why Landlords in Winton Hills Book Water Heater Maintenance With Us',
    whyParagraph:
      'Owners of doubles and small buildings in Winton Hills keep every unit’s heater on a yearly list with us. Our technicians are licensed and insured, all staff pass background checks and drug tests, and every price is approved first.',
    sharedFaqs: [
      {
        q: 'How is water heater service priced for rentals in Winton Hills?',
        a: 'Per heater, at a flat rate set before work begins. The type of unit, the fuel and how cramped the space is decide the figure. A basement tank is quicker than one packed into a hall closet. Several units on one trip are each priced separately, and there’s no overtime charge.',
      },
      {
        q: 'How often should I have the tanks in my rental serviced?',
        a: 'Yearly is the usual advice. A tenant reporting popping or rumbling is your cue to move one up, because sediment is building faster in that tank. Keeping each unit on the same date also gives you a tidy record if a hot water complaint ever comes up.',
      },
      {
        q: 'Can I flush my rental’s water heaters myself?',
        a: 'If you’re handy, letting some water out of each drain valve between visits is fine. Old valves that might not reseal, gas burners and the relief valve test are where we take over. Tenants should report problems to you instead of touching the tank.',
      },
    ],
  },
};
