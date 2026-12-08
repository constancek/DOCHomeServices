import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const amelia: LocationServiceCopy = {
  localParagraph:
    'A generator humming in the driveway is often the first thing we see on a storm call in Amelia, and it tells us the house has been dark a while. Damage is usually at the meter enclosure or the riser, which the homeowner owns. Housing here is mostly recent, with a median build of 1995, and roughly four in ten households rent, many in apartment complexes, Census figures show. Newer wiring doesn’t save a meter box from a falling limb, though, so when one comes down we photograph it and quote a fixed price first.',
  emergencyParagraph:
    'After a storm, a home in Amelia with no electricity has no heat pump, furnace, cooling or sump pump, sometimes in the middle of a downpour when the sump matters most. If a line is down, report it to 911 and Duke Energy Ohio before calling anyone else. The mornings after a storm book solid, though most calls still get an electrician that day, weekends included.',
  commonIntro:
    'In the subdivisions, townhouses and apartment complexes around Amelia, these are the storm repairs that keep coming up:',
  localFaqs: [
    {
      q: 'Does it matter which township my address is in for a storm repair in Amelia?',
      a: 'Not for the work itself. Since the village dissolved, homes here sit in Pierce Township or Batavia Township, but both are unincorporated, and Clermont County Building Inspection handles the electrical permit and the inspection in each. We file it either way and arrange the reconnect with the utility.',
    },
    {
      q: 'My apartment in Amelia is still dark after the storm. Can I hire you directly?',
      a: 'In a complex, the leasing office or the owner books it, so put the outage in an email or note to them with a couple of pictures from the walkway. Under ORC 5321.04, Ohio landlords must keep the electrical systems they supplied in good and safe working order. Our part is the wiring, and we take it up with management.',
    },
  ],
  overrides: {
    ctaLine: 'Meter and service repairs after storms for homes in Amelia',
    band1Heading: 'Storm Damage We Repair in Amelia',
    commonSituations: [
      'A meter enclosure ripped from the side of a newer house when a limb caught the drop',
      'A weatherhead cracked open, with rain trickling down into the entrance conductors',
      'A breaker panel full of surge damage in a home that looks untouched from the street',
      'Scorch marks at the socket behind the meter on a townhouse row',
    ],
    proseSections: [
      {
        title: 'When Your House Stays Dark After a Storm in Amelia',
        body: 'Every window on the cul-de-sac is glowing and yours is the one still dark, and the reason usually comes down to who owns what. Duke Energy Ohio has the poles, the overhead wire coming to your wall and the meter itself. The metal can holding that meter is yours, along with the riser, weatherhead, conductors and panel, and owning the can surprises nearly everybody. Duke’s crew puts its own side right and goes home, so a can swinging off its screws or a riser kinked sideways gets left without power. We picture it, rebuild it and get the county inspector out, and once it passes, the meter is plugged back in.',
      },
      {
        title: 'Storm Safety Before the Repair in Amelia',
        body: 'Assume a fallen wire is energized and give it plenty of room. Children and pets stay indoors until the utility clears it, and branches tangled in a line stay put, because 911 and Duke handle downed lines before an electrician ever should. While you wait, a portable generator works outdoors only, well away from doors and windows, feeding appliances through their own cords. Never plug it into a wall outlet or the panel unless a transfer switch is fitted, because that backfeed can kill a lineworker. Once power returns, a main that trips again is telling you something is wrong, so stop resetting it. If the storm damaged the meter, call us about that first and rake the yard afterwards, since the repair and the reconnection matter more than the cleanup.',
      },
      {
        title: 'Surge Damage After a Storm in Amelia',
        body: 'Many homes here heat with electricity, so a lightning surge can reach the heat pump inverter as well as the furnace board, the range and the TVs. Those repairs often add up to more than the outage did. A whole-home surge protector installed at the panel is the cheapest protection we offer, and rebuilding a storm-hit service is the right visit to put one in.',
      },
    ],
    whyTitle: 'Why Homeowners and Landlords in Amelia Call Us After a Storm',
    whyParagraph:
      'Licensed electricians on our team handle a house blacked out by a storm as urgent work. They document it for the insurer, replace the riser, meter base or cable, meet the county inspector, and price it before starting.',
    sharedFaqs: [
      {
        q: 'Why is our house in Amelia without power when the neighbours have it back?',
        a: 'Duke stops at the meter and won’t reconnect equipment on your side that the storm damaged. A pulled meter box or a bent riser has to be repaired by a licensed electrician and pass inspection. After that, Duke restores the service and we switch your circuits on in turn.',
      },
      {
        q: 'What do I need for the insurance claim after storm damage in Amelia?',
        a: 'You need snapshots showing the wreckage untouched, then a bill that spells out every item we replaced, and we hand over both when the job wraps up. Anything broken on the house side is filed with your own carrier rather than Duke, and the adjuster settles it. Owners who qualify can pay through our financing.',
      },
      {
        q: 'How soon after a storm can an electrician come out to Amelia?',
        a: 'Phone before the cleanup, because the day after a big storm every damaged house in Clermont County seems to ring together and we work through them in order. Most calls still get a visit that same day, weekends included. Once we start, the repair is usually done within a single day.',
      },
    ],
  },
};
