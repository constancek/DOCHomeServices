import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const fairfield: LocationServiceCopy = {
  localParagraph:
    'A house in Fairfield that stays dark after a storm, while the rest of the block has power again, nearly always has damage somewhere on the owner’s run from weatherhead to panel. The median home went up in 1978 by Census figures, mostly ranches and split-levels from the 1960s and 1970s, so we tend to find yanked meter boxes and surge-killed control boards more often than worn-out masts. Roughly a quarter of the housing is apartments, and those runs get handled in the same order as a house: photos first, then a price you approve, then the work.',
  emergencyParagraph:
    'Electric heat outnumbers gas in Fairfield, so a storm outage usually leaves a house with no heating, no cooling and a sump pump losing to the rain. If a wire is down, keep everyone well away and leave it for 911 and whichever utility serves your address. Storm mornings are packed, yet most people who call us have an electrician there that day, weekends too.',
  commonIntro:
    'From 1960s ranches to apartment blocks, Fairfield has plenty of each, and storms bring us these repairs:',
  localFaqs: [
    {
      q: 'What should a renter in Fairfield do when a storm knocks out power?',
      a: 'Tell the landlord or the management office in writing, with pictures if they can be taken safely. Ohio’s landlord statute, ORC 5321.04, says the owner keeps supplied electrical systems in good and safe working order, so the owner books the work. We restore power, not leases, and if the building runs on a shared meter bank, what happens to it is the building’s decision as well.',
    },
    {
      q: 'Does it matter which utility serves my address in Fairfield?',
      a: 'Only at the reconnect. Some streets are on Duke Energy Ohio and some on Butler Rural Electric Cooperative, depending on the address. The repair on your side is identical either way, and once it passes inspection we send the right utility what it needs to turn you back on.',
    },
  ],
  overrides: {
    ctaLine: 'Storm repairs for houses and rentals in Fairfield',
    band1Heading: 'Storm Damage We Repair in Fairfield',
    commonSituations: [
      'A scorched or melted meter socket on a 1970s ranch',
      'Entrance cable stretched thin where a falling branch yanked the drop',
      'A meter box ripped off the siding with its conduit torn away',
      'A dead heat pump and furnace board after lightning hit near the line',
    ],
    proseSections: [
      {
        title: 'When Your House Stays Dark After a Storm in Fairfield',
        body: 'Porch lights are burning up and down the street and your switches do nothing, which points to damage past the meter, where utility crews finish their work. On your side sit the weatherhead, mast, entrance cable, meter box and panel, and any of them the storm damaged stays cut off until a licensed electrician repairs it and it passes inspection. Inside city limits, the Building & Zoning Division wants an electrical permit for replacement service work, and only a contractor registered with Fairfield can pull it. We photograph, repair, file that permit and meet the inspector, after which your utility switches the service back on.',
      },
      {
        title: 'Storm Safety Before the Repair in Fairfield',
        body: 'Should a wire end up across your driveway or lawn in Fairfield, assume it’s live. Bring the kids and pets in, give it room, and let the branches lie. 911 and the utility hear about it first, before any electrician, us included. If you run a generator while you wait, keep it in the open yard, never in the garage, with each appliance on its own cord. Fed into the house through a dryer outlet or the panel without a transfer switch, it backfeeds the street and can kill the lineworker restoring it. Once a main breaker trips a second time, leave it off, and mention any meter or mast damage to us before the yard gets cleared.',
      },
      {
        title: 'Surge Damage After a Storm in Fairfield',
        body: 'Electric heat is the rule in many houses here, so one nearby strike can do more damage indoors than out. A spike runs the wiring into whatever was plugged in, typically taking out heat pump inverters, furnace boards, oven controls and televisions. Surge protection for the whole home, added at the panel while the service is being rebuilt anyway, is the least expensive protection we offer.',
      },
    ],
    whyTitle: 'Why Homeowners and Landlords in Fairfield Call Us After a Storm',
    whyParagraph:
      'A storm outage in a house or rental here is emergency work for our licensed electricians. They photograph damage for the adjuster, fix the entrance cable, mast or meter base, meet the city inspector and set a flat price first.',
    sharedFaqs: [
      {
        q: 'Why is my home in Fairfield without power when the street has it?',
        a: 'Utility crews restore their own lines and stop at the meter. If wind pulled the meter box off the siding, leaned the mast over or tore the entrance cable, they won’t connect to it. Your house waits for a licensed electrician’s repair and the city inspector’s sign-off.',
      },
      {
        q: 'What does an adjuster want to see for storm damage in Fairfield?',
        a: 'Storm damage on the homeowner’s side is your insurance claim, and the utility isn’t part of it. Adjusters want the damage photographed as found and a bill that itemizes each part, and we hand over both. If the claim takes its time, financing is there for qualifying homeowners.',
      },
      {
        q: 'How fast can you get to a home in Fairfield after a storm?',
        a: 'Faster if you call early. A bad storm sets off a wave of calls across the city the next morning, and electricians and inspectors work through them as they land. Our electricians still reach most of those homes that day, weekends included, and a typical repair wraps up as a one-day job.',
      },
    ],
  },
};
