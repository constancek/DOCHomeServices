import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const dryRun: LocationServiceCopy = {
  localParagraph:
    'Census figures put the median house in Dry Run at 1986, and almost every home is detached and owner-occupied. Houses from the 1980s on are sealed tight, so stale air and summer humidity stay indoors, and a fresh-air ventilation upgrade is often the answer. Winter flips the problem, because gas furnaces heat most homes and dry the air out. Moisture can also rise from below: Anderson Township describes its soils as poorly draining, so a damp basement is worth a look. We test first, fix the price before work, and tell you if a new filter is enough.',
  commonIntro:
    'Owners of 1980s and newer houses in Dry Run tend to call us about one of these:',
  localFaqs: [
    {
      q: 'Our house in Dry Run is from the 1990s. Why does it feel stuffy?',
      a: 'Houses from the 1980s and 1990s were built to keep heat in, and they keep stale air and moisture in as well. Ventilation that trades indoor air for outdoor air usually fixes it. We test humidity and particles first to rule out something simpler, such as a dirty filter.',
    },
    {
      q: 'Is a whole-home purifier worth it in a newer house in Dry Run?',
      a: 'It is when someone has allergies or asthma, you have pets, or dust keeps coming back. If nobody has symptoms and the filter stays fairly clean, you probably don’t need one. We test and tell you which side of that line your house falls on.',
    },
  ],
  overrides: {
    ctaLine: 'Fresher air for 1980s and newer homes in Dry Run',
    band1Heading: 'Signs a Home in Dry Run Has an Indoor Air Quality Problem',
    commonSituations: [
      'A tight 1990s house where cooking smells last into the next day',
      'A finished basement with a faint musty smell after heavy rain',
      'Windows fogging on the inside on cold mornings',
      'Seasonal allergies that seem worse inside than out',
    ],
    proseSections: [
      {
        title: 'What Indoor Air Quality Service Includes in Dry Run',
        body: 'Each visit opens with an air test. Our meters record dust and fine particles, humidity upstairs and in the finished basement, and we look for moisture along windows, walls and the slab. Then we check the filter, any ductwork in reach and the gas furnace or air handler. In houses from the 1980s onward the ducts are usually in decent shape, so results tend to point to ventilation, humidity control or better filtration. We recommend only what the test supports, and you approve a price before anything is installed.',
      },
      {
        title: 'When Indoor Air Quality Equipment Is Worth It, and When It Isn’t',
        body: 'Buying equipment is justified when allergies or asthma are in the house, when pets live indoors, when a sealed house feels heavy, or when the finished basement smells musty, and dust back within days or dry winter skin count as well. It isn’t justified when a clogged filter explains everything and a new one fixes it. Smaller problems can have smaller answers too: for one stuffy room, a small standalone air cleaner may be all you need. If a pipe or window is still letting water in, that gets repaired before mold is touched. Between visits, change a gray filter, run exhaust fans, and keep furniture off the returns.',
      },
      {
        title: 'Humidity and Filtration for Homes in Dry Run',
        body: 'Summers on the east side are humid and winters with the furnace running are dry, and a tightly built house keeps both inside, so each season needs its own fix. A dehumidifier on the ductwork dries damp summer air and a damp basement, so mold and mildew don’t get started, while a humidifier on the furnace adds moisture back during heating season. Year round, a purifier or media cabinet at the return treats every ducted room and eliminates mold spores.',
      },
    ],
    whyTitle: 'Why Homeowners in Dry Run Choose Us for Indoor Air Quality',
    whyParagraph:
      'Most of our air quality work in Dry Run is in owner-occupied houses built since the 1980s, most of them with gas furnaces. We have been a family company since 1993, we send licensed, insured technicians to those homes, and every price is approved first.',
    sharedFaqs: [
      {
        q: 'What does indoor air quality equipment cost in Dry Run?',
        a: 'Once we’ve tested, every fix gets a single flat price. Ventilation, a purifier, a humidifier and a dehumidifier each cost differently, and the furnace or air handler they mount on changes the figure too. You sign off before we begin, and Saturday work carries no extra charge.',
      },
      {
        q: 'What signs suggest poor air in my house?',
        a: 'Sneezing that eases on vacation, a heavy or musty smell, furniture that needs dusting again by midweek, fog on the inside of windows, and itchy skin in January. In a sealed newer house, last night’s dinner still in the air next morning is another clue. More than one usually justifies a test.',
      },
      {
        q: 'How often should I replace my furnace filter?',
        a: 'There’s no fixed calendar. Slide it out and look, and if it’s gray and matted, it’s due. Pets, extra people at home and stretches of nonstop heating or cooling load it faster. Before we suggest any equipment, we check this one simple part first.',
      },
    ],
  },
};
