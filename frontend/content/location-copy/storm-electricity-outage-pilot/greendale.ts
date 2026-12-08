import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const greendale: LocationServiceCopy = {
  localParagraph:
    'A single unlit house on a bright block in Greendale is almost always a sign that the storm wrecked gear the homeowner owns, and the city’s electric department holds off on reconnecting until a licensed electrician puts it right. By Census figures, upward of half the houses here went up before 1960. Older homes like these more often carry a roof-through mast, first-generation entrance cable and a tired panel, so one snapped limb can do damage beyond what you see. Expect photographs and an agreed price ahead of any work.',
  emergencyParagraph:
    'No power means the gas furnace has no way to light and the sump pump sits still, frequently while it’s raining hard, so a storm outage turns serious quickly. If a line is lying on the ground, dial 911 first, then the City of Greendale Electric Department. Electricians’ calendars jam up after a big storm, yet most calls still get a same-day visit, weekends included.',
  commonIntro:
    'Most of Greendale is mid-century houses heated by gas, and storms tend to leave them needing these repairs:',
  localFaqs: [
    {
      q: 'Does it matter that Greendale runs its own city electric utility?',
      a: 'It changes who flips you back on, not the repair. Greendale’s own electric department, not Duke, handles the lines and the final reconnect. Everything from the weatherhead down through the entrance cable, meter box and panel still belongs to the house, so we repair that, get it inspected, and then tell the city it’s ready.',
    },
    {
      q: 'Lightning hit near our house in Greendale. What might it have damaged?',
      a: 'Whatever happened to be plugged in. Gas-heated homes often lose the furnace control board first, then the range, the TV and other electronics. The panel deserves the same suspicion, since it can be hurt internally while its cover looks perfect, so before anything is re-energized we go over each breaker and the bus bars.',
    },
  ],
  overrides: {
    ctaLine: 'Storm repairs to masts, meters and panels for homes in Greendale',
    band1Heading: 'Storm Damage We Repair in Greendale',
    commonSituations: [
      'A meter enclosure wrenched off the wall of an older house, its conduit dangling',
      'Original entrance cable squashed or stretched under a fallen branch, swapped out in full and never taped',
      'A mid-century roof mast that sheared off when a limb dragged the drop downward',
      'Lights out in part of the house because the storm cost the service a leg or hurt the panel',
    ],
    proseSections: [
      {
        title: 'When Your House Stays Dark After a Storm in Greendale',
        body: 'Next door is lit, across the road is lit, and you’re feeling for a flashlight. That picture tells us the fault is on the homeowner’s equipment rather than out on the street. Greendale’s utility repairs its own lines and reconnects a house only after the repair, while the weatherhead, mast, cable down the wall, meter enclosure and panel are all yours. A box hanging off its anchors or a kinked mast stays switched off, because energizing it would be dangerous. Our part is photographing the damage, fixing it, and handling the permit and inspection, after which we let the city know your service can go back on.',
      },
      {
        title: 'Storm Safety Before the Repair in Greendale',
        body: 'Never trust a fallen wire to be dead. Keep a long way off, bring the children and pets indoors, and let any limb lying on it stay there. Phone 911 and the city utility before an electrician, since no electrician should be first to a downed line. While the power is out, a portable generator has to sit outdoors, clear of openings into the house, feeding appliances through their own cords. Tying one into a receptacle or the breaker panel without a transfer switch energizes the street’s wires and can kill a lineworker. If the main breaker trips a second time after power comes back, quit resetting it. Let us know about meter or mast damage first, then start on the branches.',
      },
      {
        title: 'Surge Damage After a Storm in Greendale',
        body: 'The outage is frequently the smaller bill. Lightning striking close to the line sends a jolt into every plugged-in device, and furnace boards, ranges and TVs usually suffer most. Our least costly form of protection is a whole-home surge protector fitted at the panel, and the storm rebuild, with the service already opened up, is the obvious time for it.',
      },
    ],
    whyTitle: 'Why Homeowners in Greendale Call Us After a Storm',
    whyParagraph:
      'To our licensed electricians, a house knocked dark by a storm is an emergency. We document the damage for the adjuster, rebuild the mast, meter base or entrance cable, deal with the inspector, and quote a firm price up front.',
    sharedFaqs: [
      {
        q: 'Why is my house in Greendale still dark when the neighbours have power back?',
        a: 'The utility restores its own lines, and it won’t reconnect equipment of yours that the storm left broken. With the meter box torn loose or the mast bent, hooking up is unsafe. Service stays off until a licensed electrician has made the repair and an inspector has approved it.',
      },
      {
        q: 'What do I need for an insurance claim on storm damage in Greendale?',
        a: 'Adjusters want pictures and an itemized bill, and storm damage to the owner’s equipment is a matter for your homeowner’s insurer rather than the utility. To give the adjuster both, we photograph the scene before work begins and spell out each part and each task on the invoice. Financing is available for qualifying homeowners as well.',
      },
      {
        q: 'How soon can you repair storm damage in Greendale?',
        a: 'Call early, because that matters most. The morning after a storm, half the region is dialing electricians at once and slots go strictly in call order, and the same goes for inspectors. Most calls still land a visit that day, and the repair itself usually takes a single day, so getting a start time is the slow part.',
      },
    ],
  },
};
