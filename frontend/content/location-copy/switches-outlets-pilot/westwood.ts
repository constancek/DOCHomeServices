import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const westwood: LocationServiceCopy = {
  localParagraph:
    'Westwood is the largest neighborhood in Cincinnati, a patchwork of mid-century houses and apartment buildings. Census figures show about two in three homes are rented and over half were built between 1940 and 1979. Rooms from those decades got far fewer receptacles than anyone uses now, so strips fill the gap, and some older outlets are ungrounded or too worn to grip a plug. We find the fault, say so if a reset fixed it, and price it before work.',
  emergencyParagraph:
    'In Westwood, a hot, smoking or scorched outlet or switch, a plug melted into a receptacle, or a cover plate that shocked somebody can’t wait, and tenants should ring the landlord as well. Flip the breaker only with dry hands and feet, and if there is smoke or fire, get out the door and call 911. Most calls get a visit that day, weekends included.',
  commonIntro: 'Across the houses and the bigger apartment blocks of Westwood, these four make up most calls.',
  localFaqs: [
    {
      q: 'I rent an apartment in Westwood. Can I call you about a sparking outlet?',
      a: 'Write to the landlord or manager first, because they’re the ones who book us. ORC 5321.04 (A)(4), Ohio’s landlord duty, covers supplied electrical fixtures and keeping them safe, so the repair is theirs to arrange. Sparks or smoke make it urgent, so keep away from that outlet in the meantime, though you can still press a GFCI reset or put a breaker back on. Once the landlord calls, we fix the outlet; the lease stays between the two of you.',
    },
    {
      q: 'Why would a light switch feel warm in Westwood?',
      a: 'A dimmer can run slightly warm by design, but a standard switch shouldn’t. Heat usually means a loose connection, a worn switch or too much load on that circuit. Turn it off, stop using it, and have it checked, because a loose connection keeps heating until it scorches the box.',
    },
  ],
  overrides: {
    ctaLine: 'Outlet and switch repair for houses and apartments in Westwood',
    band1Heading: 'Common Outlet and Switch Problems We Fix in Westwood',
    commonSituations: [
      'A mid-century living room with two outlets and a strip plugged into another strip',
      'A switch plate that’s warm to the touch or a switch that buzzes',
      'An apartment kitchen GFCI that trips and won’t reset',
      'Worn outlets that let plugs droop or fall out',
    ],
    proseSections: [
      {
        title: 'GFCI and USB Outlet Upgrades in Westwood',
        body: 'Westwood has plenty of apartment kitchens and baths, two of the places code requires GFCI protection, along with garages, basements and outdoor outlets. A GFCI checks that all the current it sends out comes back, and when some doesn’t, because it’s passing through a person, it shuts off fast. It isn’t detecting water; water only makes that leak likelier, which is why wet rooms top the code list. In the mid-century houses, we tend to add GFCIs to basements and porch outlets. While the outlets are open in apartments and houses alike, USB outlets by the bed or the couch are an easy addition that keeps phones charged without a tangle of adapters.',
      },
      {
        title: 'Checks to Try Before Calling About an Outlet in Westwood',
        body: 'In Westwood, plenty of dead outlets aren’t broken at all. One GFCI that tripped in a bathroom, the kitchen, the basement or out on the porch can black out receptacles a room away, so press each reset, then scan the breaker panel for a handle sitting crooked. Mid-century living rooms often have a lamp outlet run off the switch by the door, so flip that too. Smart switches and USB faces are comforts rather than repairs. Heat, humming, a scorch mark or sparks, or a breaker that won’t hold after one reset, is electrician work, and tenants should send it to the landlord.',
      },
      {
        title: 'When an Outlet Job Points to Panel or Wiring Work in Westwood',
        body: 'Nothing gets added in Westwood until the panel and the cable behind the wall have been metered. A 1950s or 1960s house or apartment block can have a breaker box with no free spaces or old wire that shouldn’t carry more, and when that turns up, the estimate shows Electrical Panel Replacement or Home Rewiring as a separate line. You or the owner decide. Code governs the work, and Inspection Bureau, Inc. (IBI) handles the city’s electrical permit.',
      },
    ],
    whyTitle: 'Why Homeowners and Landlords in Westwood Choose Us for Switches and Outlets',
    whyParagraph:
      'Before any number is given in Westwood, a licensed electrician puts a meter on the receptacle, its circuit and the breaker box, admits when one reset or one fresh device will do, and grounds each device to code.',
    sharedFaqs: [
      {
        q: 'How is outlet and switch work priced in Westwood?',
        a: 'After testing, you or the owner get one flat price, and work waits on approval. Device count, GFCI or USB upgrades, and any circuit or breaker box work drive it. Larger jobs can be financed, and overtime is never added.',
      },
      {
        q: 'Why does code want GFCI outlets in kitchens in Westwood?',
        a: 'Kitchens put wet hands beside toasters and kettles. A GFCI tallies the current sent out against the current returned, and if part of it vanishes, possibly into a person leaning on a wet counter, it cuts the power fast. The water itself isn’t what it watches.',
      },
      {
        q: 'Can I put in a smart switch myself in Westwood?',
        a: 'Many smart switches need a neutral wire that older switch boxes don’t have, and the wiring, grounding and code still apply. A licensed electrician checks the box and the circuit, wires the switch correctly and tests it. In a rental, that’s the landlord’s call anyway.',
      },
    ],
  },
};
