import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const summerside: LocationServiceCopy = {
  localParagraph:
    'In Summerside, a home that’s fully or partly dark while the neighbors have power has usually taken storm damage past the meter, on gear the owner answers for, and that’s our repair. Census figures place most construction between the 1960s and the 1990s, with roughly a third of units in apartment buildings, so shared meter banks come up often. Being younger doesn’t spare a house, though, since even the newer ones catch limbs on the drop and surges through circuit boards. Everything gets photographed and priced before a tool comes out.',
  emergencyParagraph:
    'A storm that knocks out power in Summerside also stops furnaces and air conditioners and leaves sump pumps dead, sometimes as the rain keeps coming. Lines on the ground are for 911 and Duke Energy Ohio to deal with first. The next morning everyone books together, yet we still reach most homes before dark, Saturday and Sunday included.',
  commonIntro:
    'Detached houses, townhouse rows and apartment buildings mostly from the 1960s to the 1990s fill the area, and these are storm repairs we see in Summerside:',
  localFaqs: [
    {
      q: 'Who arranges repairs when one meter bank fails at my condo building in Summerside?',
      a: 'Usually the association or building owner, since the bank and the exterior are shared property. Send them a written report with photos if taking them is safe. Ohio’s ORC 5321.04 holds landlords responsible for keeping the electrical systems they provide in safe working condition. We fix the electricity, not the lease.',
    },
    {
      q: 'Is it safe to reset my main breaker after a storm in Summerside?',
      a: 'One try is fine. If it trips again immediately, leave it off, since each reset pushes fault current through parts that may already be hurt. That, or half the house dead with nothing visible outside, signals a lost leg or panel trouble needing a real diagnosis.',
    },
  ],
  overrides: {
    ctaLine: 'Storm damage repaired for houses and townhouses in Summerside',
    band1Heading: 'Storm Damage We Repair in Summerside',
    commonSituations: [
      'A 1980s meter can peeled off the siding after a branch landed on the drop',
      'A townhouse meter bank battered by wind, leaving several units without power',
      'Service cable frayed where the storm stretched the drop, replaced instead of taped',
      'A heat pump inverter or furnace board killed by a surge, the exterior untouched',
    ],
    proseSections: [
      {
        title: 'When Your House Stays Dark After a Storm in Summerside',
        body: 'Picture standing in a dark kitchen in Summerside, watching the townhouses across the lot light back up. When the neighbors have power and you don\'t, the damage is nearly always on equipment you own, because the utility’s crews stop at the meter. The utility’s property is the poles, the service line, overhead or buried, and the meter itself. Everything past that belongs to the owner: the weatherhead, riser, mounting hardware, meter box and panel, and the meter box is the piece nobody expects to be theirs. Until that damage is fixed, the service stays unhooked. We photograph what broke, rebuild it, file the permit with Clermont County Building Inspection and book the inspection, then supply the utility with the release it needs to reconnect you.',
      },
      {
        title: 'Storm Safety Before the Repair in Summerside',
        body: 'Every wire that falls in Summerside should be treated as hot. Keep youngsters and pets behind closed doors, and leave any branch draped on a line where it is. Your first calls are to 911 and the utility, and we follow. If a portable generator carries you through the wait, give it a spot outdoors that’s nowhere near a door or window and run each appliance on its own cord, because a generator plugged into a wall socket or the panel without a transfer switch pushes current onto the street wires and can kill the line crew. A main that trips twice stays off, and you should call us before starting the yard work.',
      },
      {
        title: 'Surge Damage After a Storm in Summerside',
        body: 'Homes in Summerside run on electronics, and lightning near the line can fry a houseful of them in one flash. Furnace boards, the heat pump’s inverter, the stove and the TVs bear the brunt, and replacing them can top the outage fix. Among the protection we install, a whole-home surge protector at the panel costs least, and it’s best fitted while we have the service apart.',
      },
    ],
    whyTitle: 'Why Homeowners and Landlords in Summerside Call Us After a Storm',
    whyParagraph:
      'A storm-dark home in Summerside gets emergency handling from our licensed electricians, who photograph the damage for your insurer, put the service back together, meet the inspector and quote before they start.',
    sharedFaqs: [
      {
        q: 'Why is my house in Summerside still dark when the power is back nearby?',
        a: 'The utility restores what it owns, and that stops at the meter. With the box torn off or the mast bent, the crew has no safe place to connect, so you wait on a licensed electrician’s repair and an inspector’s okay.',
      },
      {
        q: 'What paperwork will my insurer want after storm damage in Summerside?',
        a: 'Your insurer will want pictures of the damage from before the repair, and an invoice itemizing the work. Homeowner-side storm damage is between you and your insurer rather than the utility, so that paperwork carries the claim. We photograph on day one and itemize everything, and qualifying homeowners can finance.',
      },
      {
        q: 'How soon can you get to Summerside after a big storm?',
        a: 'Phone early, even before the branches are cleared, because electricians and inspectors book the same morning in the order calls come in. Most homes are still reached that day, and once we’re there, the repair itself usually fits inside a single day.',
      },
    ],
  },
};
