import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const whiteOak: LocationServiceCopy = {
  localParagraph:
    'Street crews swapping an old main in White Oak relight the block as they finish, but a house where their check catches a seep in the inside lines gets skipped, and it stays dark until we mend that fault and the lines prove tight on a gauge. Census figures date the typical house here to 1968, long enough for threaded joints beyond the meter to weep and abandoned stubs to corrode. Two in three homes warm themselves with gas, so a cold-season lockout takes the furnace along with the showers, and the owner sees what we found and a fixed figure on paper ahead of any wrench turning.',
  emergencyParagraph:
    'Catch a whiff of gas in a house in White Oak and walk straight out, leaving switches and phones untouched until you reach the yard, then ring 911 or the gas company from there; a whiff after the supply was cut still counts, since leftover gas lingers in the lines. With no supply, furnaces and tank heaters go cold through roughly 100 freezing nights a year, and our crews reach most of these households on the day they phone, Saturdays and Sundays too.',
  commonIntro:
    'Split between Green and Colerain townships, White Oak sends us four kinds of lockout more often than any others.',
  localFaqs: [
    {
      q: 'Why was my house in White Oak skipped when the new main went in?',
      a: 'Crews relighting a street after main work look at each house as they reconnect it, and when one shows a seep or a faulty fitting inside, they leave it shut rather than feed gas into trouble. That fault almost always sits in the owner’s piping, so we track it down, mend it, prove the lines tight and hand the company the sign-off it needs to bring you back with the neighbors.',
    },
    {
      q: 'My tenant in White Oak lost gas, so who arranges the repair?',
      a: 'As owner you do, because the company’s notice lands with you. Tenants who notice a gas odor should walk out, phone from the sidewalk and then message you or your manager. Ohio’s landlord statute, ORC 5321.04, obliges owners to keep the heat and appliances they provide safe and working, and we mend the gas side only, leaving lease matters to you.',
    },
  ],
  overrides: {
    ctaLine: 'Back on gas in White Oak after a main swap or a red tag',
    band1Heading: 'Why Gas Service Gets Shut Off in White Oak',
    commonSituations: [
      'Skipped at reconnect after crews replaced the street main',
      'A weeping threaded joint from the 1960s caught on the gauge',
      'A furnace flue tagged for spilling exhaust indoors',
      'A yard line gouged by someone digging fence posts',
    ],
    proseSections: [
      {
        title: 'Getting Your Gas Turned Back On in White Oak',
        body: 'Neighbors cooking dinner while your stove stays dead tells us the company saw something on your side, so our plumber walks the system from the meter inward, fitting by fitting and valve by valve, until the culprit shows itself. Some days it is one tired flex hose behind the range, other days a rusted length under the floor that has to come out, and either way you know which before saying yes. If an aging furnace or tank heater caused it, we write up a fix price beside a new-unit price so you choose. Then the lines get charged and read on a gauge, permitted work gets its inspection, and we book the reconnect and relight burners and pilots.',
      },
      {
        title: 'Red-Tagged Gas Appliances and Meter Locks in White Oak',
        body: 'Company techs hang a red tag on any appliance too risky to leave burning, such as a furnace with a split heat exchanger, a water heater whose exhaust rolls back indoors or a brittle connector, and they padlock the meter if the seep lies in the piping or nobody ever permitted the work. That tag or padlock stays put while the cause gets fixed, the lines hold on the gauge and, if required, an inspector signs. Hang onto whatever card they left on your door, because its wording usually points straight at the problem. Snipping that padlock counts as a crime under Ohio law, and relighting a tagged appliance hands the hazard right back.',
      },
      {
        title: 'Vacant Homes and Gas Restoration in White Oak',
        body: 'Families in White Oak who buy or inherit a house that stood vacant run into this more than anyone, since pipe laid in the 1950s or 1960s and left idle tends to give up a weak seam the first morning it carries pressure again. After a long dormant spell the company asks for proof the lines hold before relighting, so we run that gauge check first, a quick sign-off when the pipe is sound and a proper rescue when it isn’t.',
      },
    ],
    whyTitle: 'Why Families and Landlords in White Oak Call Us After a Gas Shutoff',
    whyParagraph:
      'Our licensed gas plumbers say in plain words what killed the supply, fix a price on paper first and carry the gauge test, permit and company paperwork all the way to relight, and since furnace and showers both hang on that meter here, we hurry and leave every burner lit.',
    sharedFaqs: [
      {
        q: 'What has to happen before gas comes back to a house in White Oak?',
        a: 'The company relights only after our plumber has mended whatever failed on the owner’s side, the lines have held steady on a gauge, and anything that required a permit carries an inspector’s signature. We carry each of those through, call the company for the reconnect and fire up the furnace, tank heater and range ourselves before the van leaves.',
      },
      {
        q: 'Could I cut the meter padlock and relight things myself in White Oak?',
        a: 'Please don’t. Snipping the company’s padlock is a crime under Ohio law, and when the shutoff followed a leak, restoring supply pumps fuel right back into lines already known to seep, with your family standing inside. Leave the meter untouched, set any tag aside for us, and we will mend and test the system first.',
      },
      {
        q: 'How soon can a house in White Oak have its gas back?',
        a: 'A plain leak mended and proven tight often wraps up before evening on the day we start. Two things drag it out, namely an inspection, which keeps the inspector’s calendar instead of ours, and an appliance too far gone to save, and after diagnosing we say plainly which one, if either, applies to your house.',
      },
    ],
  },
};
