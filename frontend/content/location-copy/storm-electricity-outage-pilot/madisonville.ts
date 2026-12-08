import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const madisonville: LocationServiceCopy = {
  localParagraph:
    'In Madisonville, Duke Energy Ohio won’t restore a storm-damaged service until it has been repaired and inspected, so getting the repair booked comes first. The neighborhood splits into two housing halves, Census figures show, and what the repair involves depends on which half you live in. Around Whetsel Avenue roughly two-thirds of homes predate 1940, many with roof masts and old panels, while the streets near Red Bank Road hold newer houses and large apartment buildings. About half of all homes are rented. We photograph the damage and set the price before any work.',
  emergencyParagraph:
    'In Madisonville, a storm outage means no furnace or air conditioning and a sump that sits idle while rain keeps falling. Report wires lying in the street to 911 and the power company before ringing us. Next-morning bookings pile high, though most homes here still see one of our electricians that day, Saturdays and Sundays as well.',
  commonIntro:
    'Between the old houses and the newer buildings, these are the storm repairs we see most in Madisonville:',
  localFaqs: [
    {
      q: 'I rent an apartment in Madisonville and lost power after a storm. Who fixes it?',
      a: 'The landlord does. ORC 5321.04, Ohio’s landlord duty, leaves the electrical fixtures a landlord put in the unit for that landlord to keep working and safe. Report it to them in writing, ideally with a picture of the meter or mast taken from somewhere safe. We get power back on and stay out of the lease.',
    },
    {
      q: 'Lightning struck close to our house in Madisonville. Is the panel damaged?',
      a: 'Maybe, even when the box looks spotless. A surge can damage breakers and the panel bus with nothing showing outside. If circuits are dead or the main trips again, leave it off and have us test it. We also check the furnace and anything else the spike may have reached.',
    },
  ],
  overrides: {
    ctaLine: 'Storm-damaged services repaired and reconnected in Madisonville',
    band1Heading: 'Storm Damage We Repair in Madisonville',
    commonSituations: [
      'A meter box wrenched off an older house near Whetsel Avenue, conduit torn from the siding',
      'A mast folded over a pre-war roof after a branch came down on the drop',
      'A broken weatherhead letting rain pour straight into the service cable',
      'A meter socket scorched or melted past the point of reuse',
    ],
    proseSections: [
      {
        title: 'When Your House Stays Dark After a Storm in Madisonville',
        body: 'Across the road the windows are lit, and in your front room there is nothing. In Madisonville that contrast nearly always pins the fault on hardware you own. Within city limits the power company answers for the poles, the line to the house and the meter, while the owner holds the weatherhead, the riser and its brackets, the box and the panel, the box catching nearly everyone out. Restoration crews stop at that meter, leaving any wrecked service cold. Our electrician photographs it, puts it right, sends the permit to Inspection Bureau, Inc. (IBI), which handles electrical inspections inside the city, and books your reconnection.',
      },
      {
        title: 'Storm Safety Before the Repair in Madisonville',
        body: 'Sparking or silent, a fallen line near the house may still be energized, so keep well away from it. Keep children and pets indoors, leave branches exactly where they dropped, and make your calls in order, 911 first, the power company second and us third. If you run a portable generator, it sits outdoors away from windows and doors, with cords going straight to the fridge or a lamp, because plugged into a wall outlet or the panel without a transfer switch it can feed current back up the street and kill a lineworker. Quit flipping a main breaker that keeps dropping, since each reset pushes power into whatever fault tripped it. Then tell us about the mast, and leave the cleanup to us.',
      },
      {
        title: 'Surge Damage After a Storm in Madisonville',
        body: 'Lightning that lands close to the wires along Madison Road can do more damage indoors than the blackout. Its surge slips in through each cord, so older houses lose furnace circuit boards and heat pump electronics while apartments lose cooktops and TVs. Before we close up the rebuilt service, a whole-home surge protector mounted beside your breaker panel guards the house, and it is the cheapest safeguard we carry.',
      },
    ],
    whyTitle: 'Why Homeowners and Landlords in Madisonville Call Us After a Storm',
    whyParagraph:
      'Owners and landlords ring us after storms because the licensed electrician who shows up moves fast, takes the adjuster’s pictures, replaces whatever tore between weatherhead and breaker box, stays for the inspector and quotes before starting.',
    sharedFaqs: [
      {
        q: 'Why does my house in Madisonville stay dark after the street comes back?',
        a: 'Your neighbors’ services came through and yours didn’t. Crews restore power only as far as each meter, and they won’t energize a loosened box or a bent mast, so your power waits on a licensed repair and a signed-off inspection.',
      },
      {
        q: 'What should I give my insurer after storm damage in Madisonville?',
        a: 'Damage on the owner’s side of the meter is a claim with your insurer, not the utility, and the adjuster will want photos showing that damage before work began, along with an invoice broken into parts and labor. We take those pictures on arrival and write the invoice that way, and qualifying homeowners can finance the repair.',
      },
      {
        q: 'How soon can an electrician get to Madisonville after a storm?',
        a: 'Most calls still see us the same day, though calling early helps. After a bad storm the whole city is calling electricians and inspectors at once, and the list fills in order. Once we start, the job rarely runs past a single day.',
      },
    ],
  },
};
