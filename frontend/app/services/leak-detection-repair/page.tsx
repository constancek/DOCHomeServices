import type { Metadata } from 'next';
import Link from 'next/link';
import Icon from '@/components/Icon';
import NeighborhoodLinks from '@/components/NeighborhoodLinks';
import LocationHero from '@/components/LocationHero';
import { ServicePhotoBand, ServiceReviews, ServiceSections } from '@/components/PageSections';
import MainWithSidebar from '@/components/Sidebar';
import Accordion from '@/components/Accordion';
import { locations } from '@/content/locations';
import { leakDetectionRepairCopy } from '@/content/location-copy/leak-detection-repair';
import { site } from '@/content/site';
import { withSocial } from '@/lib/seo';

export const metadata: Metadata = withSocial({
  title: 'Leak Detection & Repair',
  description: `Leak detection and repair across ${site.serviceArea} from ${site.name}. We find hidden pipe and slab leaks with acoustic and thermal tools, then fix them at the source. Flat-rate pricing, same-day service.`,
  alternates: { canonical: '/services/leak-detection-repair' },
});

const benefits = [
  { lead: 'Stop hidden damage early', text: 'a slow leak works away out of sight for weeks, soaking into framing, softening drywall and giving mold a damp place to grow. By the time a stain shows, the damage behind it is usually much bigger than the stain itself, and mold left to spread can affect your family’s health.' },
  { lead: 'Save water and money', text: 'the EPA estimates the average household’s leaks waste nearly 10,000 gallons of water a year. A hidden leak adds to that every day it runs, and because you can’t see it, the first sign is often a water bill that keeps climbing.' },
  { lead: 'Keep a small problem small', text: 'water escaping from a pipe or fixture can damage walls, floors and even the foundation, and repairs at that stage can cost thousands. Catching the leak early keeps it a small job, stops it turning into a burst pipe or a flooded room, and protects the safety and value of your home.' },
  { lead: 'No needless demolition', text: 'because we pinpoint the source before we open anything, we only cut into the wall, floor or ceiling where the leak actually is. That keeps the repair smaller, the mess lighter and the rest of your finishes untouched.' },
];

// Band 1: signs of a hidden leak (both old master pages' lists, merged)
const signs = [
  { lead: 'A water bill that jumped', text: 'a sudden rise with no change in how you use water often points to a hidden leak.' },
  { lead: 'Stains and bubbling paint', text: 'discoloration on a wall or ceiling means water is getting through from somewhere.' },
  { lead: 'Damp or soft spots', text: 'warped flooring, soft areas around fixtures, or a warm damp patch on a floor over a slab.' },
  { lead: 'Mold or a musty smell', text: 'dampness that won’t go away gives mold a place to grow.' },
  { lead: 'Running water with every tap off', text: 'if you can hear water moving when nothing is on, something inside the system is leaking.' },
  { lead: 'Pressure that keeps dropping', text: 'an ongoing loss of water pressure can mean water is escaping before it reaches the tap.' },
];

const tools = [
  'Acoustic leak-detection sensors',
  'Thermal imaging cameras',
  'Moisture meters',
  'Pressure tests on the supply lines',
  'Pipe cameras',
  'Tools for locating slab leaks and buried lines',
];

const steps = [
  {
    title: 'Walkthrough and Listening',
    text: 'Every visit starts with a conversation about what you have noticed, whether that is the sound of running water, a water bill that keeps climbing, damp spots in the basement or trouble at the water heater. Those details tell us where to look first. From there we check the visible plumbing and the places that are easy to overlook, such as crawl spaces, basement walls and the space behind appliances.',
  },
  {
    title: 'Pinpointing the Leak',
    text: 'With a clear picture of the problem, we bring in acoustic sensors, thermal imaging, moisture meters and a camera to find the exact spot, whether it is behind a bathroom wall, under a kitchen floor or beneath a slab. Because the equipment does the searching, nobody has to guess or open up a wall just to look.',
  },
  {
    title: 'Straight Talk and a Repair Plan',
    text: 'Once we have found the leak, we explain in plain terms what it is, from a leaking water line to a worn toilet fill valve, and what is likely to happen if it is left alone. We then walk you through the options, from a small repair to replacing a damaged section of pipe, and give you the flat-rate price before any work starts.',
  },
  {
    title: 'The Repair',
    text: 'Smaller leaks, such as a toilet, a kitchen supply line or a minor water-line problem, can usually be fixed on the same visit. A slab or basement leak takes more planning, so you get a clear repair plan and we schedule the work quickly, which keeps the damage and the disruption to your home as small as possible.',
  },
  {
    title: 'Pressure Test and Follow-Up',
    text: 'When the repair is done, we pressure-test the line and confirm the leak is gone before we leave. We also share a few pointers on preventing the next one, and you are welcome to call us with questions after the job is finished.',
  },
];

const kinds = [
  'Slab and under-foundation leaks',
  'Leaks behind walls and in ceilings',
  'Water leaking into the basement',
  'Kitchen and bathroom leaks',
  'Toilet leaks that won’t stop running',
  'Water-line and supply pipe leaks',
  'Leaks at the water heater',
  'Outdoor and irrigation line leaks',
];

const emergencyScenarios = [
  'Unexpected slab leaks',
  'Sudden bathroom or kitchen leaks',
  'Toilet leaks that won’t stop running',
  'Water spreading from a pipe or fixture',
  'Hidden leaks damaging floors, walls or foundations',
];

const faqs = [
  { q: 'How does leak detection work?', a: 'We use non-invasive tools (acoustic listening devices, thermal imaging, moisture meters, pressure tests and pipe cameras) to pinpoint a leak’s exact location before opening anything up, so the repair is targeted and the mess stays small.' },
  { q: 'What are the signs of a hidden water leak?', a: 'Watch for an unexplained jump in your water bill, stains or discoloration, mold or a musty smell, the sound of running water when nothing is on, low pressure, or warm and damp spots on the floor.' },
  { q: 'What should I do if I suspect a water leak in my home?', a: 'If the leak is active, shut off the main water supply and stay off the affected fixtures, then call us. The sooner we find the source, the less damage it does and the smaller the repair tends to be.' },
  { q: 'What does a pipe leak repair involve?', a: 'We locate the leak, then repair or replace the damaged section of pipe or the failed joint, pressure-test the line, and confirm everything is sealed and flowing properly before we finish.' },
  { q: 'Can small leaks really cause big damage?', a: 'Yes. A slow, hidden leak can rot framing, ruin drywall and flooring, and grow mold over weeks or months while wasting thousands of gallons of water. Finding it early costs far less than the repairs that follow.' },
  { q: 'Do you offer emergency leak detection and repair?', a: 'Yes. We take calls 7 days a week for active leaks, flooding and suspected slab leaks, and we reach most homes the same day.' },
  { q: 'Where do leaks usually start in a house?', a: 'The most common spots are under slabs, behind walls, under sinks and toilets, at the water heater, along supply lines, and in outdoor or irrigation lines. Because a leak can start in any of them, we check them all rather than stopping at the first damp patch.' },
  { q: 'How can I tell if a leak is coming from the plumbing or the roof?', a: 'Roof leaks usually appear after rain and show up high on ceilings or upper walls. Plumbing leaks keep going whatever the weather and often track back to a fixture or supply line. If you are not sure which you have, our moisture and acoustic tools confirm the source quickly.' },
  { q: 'What causes pipe leaks in older homes?', a: 'The most common causes are corroded galvanized or cast-iron pipe, worn joints and fittings, water pressure set too high, and ground shifting around the line. Older homes in the area are especially prone to leaks from corrosion, because their pipes have had decades to wear from the inside.' },
  { q: 'How do I prevent future leaks in my home?', a: 'Keep an eye on your water pressure, insulate exposed pipes before winter, deal with small drips early, and have aging galvanized or cast-iron lines checked. We point out anything worth watching while we are there, and we can set up water-leak monitors that warn you early.' },
];

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: 'Leak Detection and Repair',
  description: 'Non-invasive water and slab leak detection with acoustic, thermal and camera tools, and leak repair at the source.',
  provider: { '@type': 'Organization', name: site.name, telephone: site.primaryPhone.number },
  areaServed: site.serviceArea,
};
const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: site.url },
    { '@type': 'ListItem', position: 2, name: 'Services', item: `${site.url}/services/` },
    { '@type': 'ListItem', position: 3, name: 'Plumbing', item: `${site.url}/services/plumbing/` },
    { '@type': 'ListItem', position: 4, name: 'Leak Detection & Repair', item: `${site.url}/services/leak-detection-repair/` },
  ],
};
const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

export default function LeakDetectionRepairPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <LocationHero
        title={`Leak Detection & Repair in ${site.serviceArea}`}
        image="/services/leak-hero.webp"
        imageAlt="Plumber locating a hidden water leak"
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
          { label: 'Plumbing', href: '/services/plumbing' },
          { label: 'Leak Detection & Repair' },
        ]}
      />

      {/* Intro + sidebar */}
      <section className="py-16">
        <MainWithSidebar mascot>
          {/* One-format top section: local pros + emergency, one paragraph each */}
          <h2 className="section-title text-brand-700">
            Local Leak Detection and Repair Pros Who Know {site.serviceArea}
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Most leak calls across {site.serviceArea} start the same way: a water bill that jumped
            for no clear reason, a stain spreading across a ceiling, or the sound of water running
            when every tap in the house is off. What is causing it depends a lot on the age of the
            house. In older homes it is often galvanized pipe that has corroded from the inside or
            a joint that has finally failed inside a wall, while in a house built on a slab the
            leak can be in a line under the concrete. Either way, we use acoustic sensors and
            thermal imaging to pinpoint the exact spot before we open anything, so the hole we make
            stays small. Once we know where the leak is, you get a flat-rate price for the repair,
            and when the work is done we pressure-test the line to make sure it holds.
          </p>

          <h2 className="mt-10 section-title text-brand-700">
            Emergency Leak Repair in {site.serviceArea}
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            An active leak gets worse with every hour it runs. Water trapped inside a ceiling or
            under a slab soaks into the framing and flooring around it, and a ceiling that fills
            with water can sag and fall on whoever is underneath. When the leak is near wiring, it
            puts the people in the house at risk as well as the house itself. Cold weather makes
            all of this more likely, because NOAA counts about 100 nights a year at or below
            freezing at the airport station, and pipes in outside walls are the first to give way.
            If water is spreading, shut off the main valve and call us. We know how stressful an
            unexpected leak is, so we make it a priority to arrive promptly, and most leak calls
            are seen the same day, weekends included.
          </p>

          {/* Benefits */}
          <h2 className="mt-10 section-title text-brand-700">Why Early Leak Detection and Repair Matter</h2>
          <ul className="mt-4 space-y-2.5">
            {benefits.map((b) => (
              <li key={b.lead} className="flex items-start gap-2.5 text-[17px] leading-relaxed text-ink/75">
                <Icon name="check" className="mt-0.5 h-5 w-5 flex-shrink-0 text-lime-500" />
                <span>
                  <span className="font-semibold text-brand-800">{b.lead}</span>: {b.text}
                </span>
              </li>
            ))}
          </ul>
        </MainWithSidebar>
      </section>

      {/* Band: signs of a hidden leak (photo left) */}
      <section className="bg-hero-pink text-white">
        <div className="container-page grid items-center gap-8 py-14 lg:grid-cols-2 lg:py-16">
          <div
            className="aspect-[4/3] rounded-2xl bg-white/15 bg-cover bg-center lg:aspect-auto lg:min-h-[14rem] lg:self-stretch"
            style={{ backgroundImage: 'url(/services/leak-signs.webp)' }}
            role="img"
            aria-label="Water damage from a hidden leak"
          />
          <div>
            <h2 className="section-title">Signs You Need Leak Detection and Repair</h2>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              Some leaks make themselves obvious with a drip or a puddle. Many others stay hidden
              behind walls, under floors or above ceilings, and by the time you notice them they
              have often been running for weeks. These are the signs that most often lead
              homeowners to call us:
            </p>
            <ul className="mt-4 space-y-2">
              {signs.map((s) => (
                <li key={s.lead} className="flex gap-2.5 text-base leading-relaxed text-white/90">
                  <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-white" />
                  <span>
                    <span className="font-bold text-white">{s.lead}:</span> {s.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Band: how we find hidden leaks (photo right) */}
      <section className="bg-hero-pink text-white">
        <div className="container-page grid items-center gap-8 py-14 lg:grid-cols-2 lg:py-16">
          <div className="lg:order-1">
            <h2 className="section-title">How We Find Hidden Leaks Without Tearing Up Your Home</h2>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              Leaks don’t just waste water. Left alone, they eat away at floors, ruin drywall and
              create the damp conditions mold needs to grow. That is why every technician on our
              team is trained to look past the obvious stain and track down where the water is
              really coming from. To do that without tearing your home apart, we use:
            </p>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {tools.map((t) => (
                <li key={t} className="flex gap-2.5 text-base leading-relaxed text-white/90">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-white" />
                  {t}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              For homes with smart systems, we can also set up water-leak monitors that send an
              alert as soon as they sense water, so the next leak gets caught early.
            </p>
          </div>
          <div
            className="aspect-[4/3] rounded-2xl bg-white/15 bg-cover bg-center lg:order-2 lg:aspect-auto lg:min-h-[14rem] lg:self-stretch"
            style={{ backgroundImage: 'url(/services/leak-tools.webp)' }}
            role="img"
            aria-label="Plumber using leak detection equipment"
          />
        </div>
      </section>

      <ServiceReviews service="leak-detection-repair" />

      {/* Orange call banner, right under the reviews and awards */}
      <section className="bg-hero-pink">
        <div className="container-page flex flex-col items-center gap-4 py-8 text-center text-white sm:flex-row sm:justify-between sm:text-left">
          <h2 className="font-display text-xl font-extrabold sm:text-2xl">
            Think you have a hidden leak in {site.serviceArea}?
          </h2>
          <a
            href={site.primaryPhone.href}
            className="flex flex-shrink-0 items-center gap-2 rounded-full bg-lime-500 px-6 py-3 text-sm font-extrabold uppercase tracking-wide text-white shadow-pill btn-pop hover:bg-lime-600"
          >
            <Icon name="phone" className="h-5 w-5" />
            Call Now
          </a>
        </div>
      </section>

      {/* Process + kinds + emergency + why us */}
      <section className="py-14">
        <div className="container-page max-w-4xl">
          <h2 className="section-title text-brand-700">Our Leak Detection and Repair Process</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Hidden leaks do their damage quietly, leaving warped wood, cracked concrete, mold and
            higher water bills behind them. Finding the source is only half the job and fixing it
            properly is the other half, so the same licensed plumber handles both from start to
            finish. Here is how a visit works, so you know what is happening and why at every step.
          </p>
          <div className="mt-6 space-y-6">
            {steps.map((s, i) => (
              <div key={s.title} className="flex gap-4">
                <span className="grid h-9 w-9 flex-shrink-0 place-items-center rounded-full bg-pink-500 font-display text-sm font-black text-white">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-display text-base font-extrabold text-brand-700">{s.title}</h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-ink/75">{s.text}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Kinds of leaks */}
          <h2 className="mt-12 section-title text-brand-700">Kinds of Leaks We Find and Repair</h2>
          <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
            {kinds.map((k) => (
              <li key={k} className="flex items-start gap-2.5 rounded-xl bg-brand-50 px-4 py-3 text-base font-semibold text-brand-800">
                <Icon name="check" className="mt-0.5 h-5 w-5 flex-shrink-0 text-pink-500" />
                {k}
              </li>
            ))}
          </ul>

          {/* Emergency */}
          <h2 className="mt-12 section-title text-brand-700">Same-Day and Emergency Leak Repair</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Leaks don’t wait for a convenient time, and neither do we. Our same-day and emergency
            leak service covers all of {site.serviceArea}, so if you are dealing with any of the
            problems below, call us right away and we will get a plumber to you as quickly as we
            can:
          </p>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {emergencyScenarios.map((e) => (
              <li key={e} className="flex items-start gap-2.5 text-[17px] leading-relaxed text-ink/75">
                <Icon name="clock" className="mt-0.5 h-5 w-5 flex-shrink-0 text-pink-500" />
                {e}
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-col items-center gap-4 rounded-2xl bg-blue-section p-6 text-center sm:flex-row sm:justify-between sm:text-left">
            <h3 className="font-display text-xl font-extrabold uppercase text-white sm:text-2xl">
              Active leak right now? We answer 7 days a week.
            </h3>
            <Link href="/services/emergency-plumbing" className="btn-pink flex-shrink-0">
              Emergency Plumbing
            </Link>
          </div>

          {/* Why us */}
          <h2 className="mt-12 section-title text-brand-700">Why Choose {site.name} for Leak Detection and Repair</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            A patched stain with the same drip still running behind it is not a repair. Our
            licensed plumbers pinpoint the source without opening more of your home than they need
            to, repair the part that actually failed and pressure-test the line, so the leak
            doesn’t come back after the drywall is patched.
          </p>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            That approach comes from paying attention to the small things, showing up when we say
            we will and keeping our word. Homeowners across {site.serviceArea} tell us again and
            again that the way we care for their homes is what sets us apart.
          </p>
        </div>
      </section>

      <ServicePhotoBand />

      <section className="py-14">
        <div className="container-page max-w-4xl">
          {/* FAQ */}
          <h2 className="mt-12 section-title text-brand-700">Leak Detection and Repair FAQs</h2>
          <div className="mt-4">
            <Accordion
              items={faqs.map((f) => ({
                title: f.q,
                body: <p className="text-[17px] leading-relaxed text-ink/75">{f.a}</p>,
              }))}
              defaultOpen={0}
            />
          </div>

          {/* Bottom CTA */}
          <div className="mt-24 rounded-3xl bg-blue-section px-6 pb-7 pt-6 text-center text-white sm:mt-32 sm:px-8">
            <img
              src="/van-cutout.webp"
              width={800}
              height={346}
              alt="Degree of Comfort service van"
              loading="lazy"
              className="mx-auto -mt-[86px] mb-3 h-auto w-72 drop-shadow-xl sm:-mt-[107px] sm:w-96"
            />
            <h2 className="text-2xl font-extrabold sm:text-3xl">
              Schedule Leak Detection and Repair Today
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-[17px] leading-relaxed text-brand-100">
              Find the leak before it finds your floors, and fix it at the source. We offer same-day
              service and upfront pricing, and we never open more of your home than the repair
              needs. Call now or request an estimate.
            </p>
            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a href={site.primaryPhone.href} className="btn-pink text-base">
                <Icon name="phone" className="h-5 w-5" />
                Call {site.primaryPhone.number}
              </a>
              <Link href="/request-estimate/" className="btn-outline border-white">
                Request an Estimate
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ServiceSections service="leak-detection-repair">
        {/* Leak detection and repair by neighborhood: links DOWN to location pages */}
        <section className="py-16">
          <div className="container-page max-w-4xl">
            <h2 className="section-title text-brand-700">Leak detection and repair by neighborhood</h2>
            <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
              We find and fix leaks across {site.serviceArea}:{' '}
              {locations.filter((l) => leakDetectionRepairCopy[l.slug]).length} neighborhoods and
              counting. Find yours below for local detail on the homes and plumbing in your area.
            </p>
            <NeighborhoodLinks copy={leakDetectionRepairCopy} basePath="/services/leak-detection-repair" linkPrefix="Leak detection and repair" />
          </div>
        </section>
      </ServiceSections>
    </>
  );
}
