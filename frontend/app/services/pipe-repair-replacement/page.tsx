import type { Metadata } from 'next';
import Link from 'next/link';
import Icon from '@/components/Icon';
import NeighborhoodLinks from '@/components/NeighborhoodLinks';
import LocationHero from '@/components/LocationHero';
import { ServicePhotoBand, ServiceReviews, ServiceSections } from '@/components/PageSections';
import MainWithSidebar from '@/components/Sidebar';
import Accordion from '@/components/Accordion';
import { locations } from '@/content/locations';
import { pipeRepairCopy } from '@/content/location-copy/pipe-repair-replacement';
import { site } from '@/content/site';
import { withSocial } from '@/lib/seo';

export const metadata: Metadata = withSocial({
  title: 'Pipe Repair & Replacement',
  description: `Pipe repair and replacement across ${site.serviceArea} from ${site.name}. Licensed plumbers fix leaks, clear damaged drain lines, and replace failing pipes, including trenchless options.`,
  alternates: { canonical: '/services/pipe-repair-replacement' },
});

const dangers = [
  { lead: 'Water Damage to Your Home’s Structure', text: 'Water can warp hardwood floors, weaken drywall, and leave permanent stains. Those are only the parts you can see, and left alone, the same water goes on to damage the integrity of your home’s construction.' },
  { lead: 'Mold and Mildew Growth', text: 'Damp areas left behind by a leaking pipe create the perfect environment for mold, and once it takes hold it spreads quickly and can affect your indoor air quality.' },
  { lead: 'Increased Utility Bills', text: 'A small leak might seem insignificant, but over time it wastes gallons of water, and every one of those gallons shows up on your water bill whether you ever see the drip or not.' },
  { lead: 'Compromised Foundation or Flooring', text: 'Water that leaks into a basement or underneath concrete slabs can weaken foundations, and because it works out of sight, the damage often goes unnoticed until the floor or walls start to show it.' },
  { lead: 'Health Concerns', text: 'Mold spores, bacteria in standing water, and unpleasant odors can all create an uncomfortable and potentially unsafe living environment.' },
];



const faqs = [
  { q: 'How do I know if I need drain pipe repair or full pipe replacement?', a: 'Buildup and smaller problems can usually be repaired, while a pipe that is broken, sagging or heavily corroded typically needs full replacement. Frequent clogs, slow drainage or standing water can all point to a damaged or aging drain line, but those symptoms alone don\'t show which kind of problem you have. A professional inspection looks inside the line, shows whether it is buildup or a failed pipe, and settles the best approach.' },
  { q: 'What’s involved in leaky pipe repair?', a: 'We start by locating the leak with specialized detection tools, then either repair the faulty connection, replace a damaged section of pipe, or reseal the area using quality materials built for long-term safety.' },
  { q: 'Can drain cleaner damage my plumbing?', a: 'Yes. Store-bought drain cleaners contain harsh chemicals that can eat away at old or weakened pipes, sometimes causing more damage than the original clog. Professional drain cleaning is safer and more effective for your plumbing system.' },
  { q: 'How often should pipes be replaced in an older home?', a: 'It depends on the material. Cast iron drain lines commonly reach 50 to 75 years and clay sewer lines 50 to 60, while PVC can go beyond both. On the supply side, copper often lasts 50 to 80 years and older galvanized steel falls well short of that. If your home is several decades old, a camera inspection tells you which of those you actually have before anything is replaced.' },
  { q: 'Are your services available for emergencies?', a: 'Yes. We provide emergency plumbing for situations like burst pipes and major leaks, responding quickly to get things under control when the problem can’t wait.' },
];

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: 'Pipe Repair & Replacement',
  description: 'Pipe repair and replacement, including drain pipe repair, leak repair, and trenchless replacement.',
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
    { '@type': 'ListItem', position: 4, name: 'Pipe Repair & Replacement', item: `${site.url}/services/pipe-repair-replacement/` },
  ],
};
const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

export default function PipeRepairReplacementPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <LocationHero
        title={`Pipe Repair & Replacement in ${site.serviceArea}`}
        image="/services/pipe-hero.webp"
        imageAlt="Plumber repairing a pipe"
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
          { label: 'Plumbing', href: '/services/plumbing' },
          { label: 'Pipe Repair & Replacement' },
        ]}
      />

      <section className="py-16">
        <MainWithSidebar stacked mascot>
          {/* One-format top section: local pros + emergency, one paragraph each */}
          <h2 className="section-title text-brand-700">
            Local Pipe Repair Pros Who Know {site.serviceArea}
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Pipe repair across {site.serviceArea} usually depends on what the house was built
            with. Homes in Over-the-Rhine and Mount Auburn still carry 19th-century cast-iron
            drains and galvanized risers, many 1920s to 1950s houses have galvanized supply pipe
            narrowing with corrosion, and clay and cast-iron sewer laterals crack or fill with
            roots. Not every problem means new pipe, since drain buildup can often be cleared
            rather than replaced. A camera shows whether a section can be patched or the line
            has to go, and you see the price before we dig or cut.
          </p>

          <h2 className="mt-10 section-title text-brand-700">
            Emergency Pipe Repair in {site.serviceArea}
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            A split supply pipe pours water into walls and floors until the main is shut off,
            and the mold that follows is hardest on anyone with asthma. Winter is when most of
            those splits happen here: NOAA normals put the January low in Cincinnati at about
            23°F, cold enough to freeze pipe in a crawl space, and water that freezes inside a
            line expands until the pipe gives. Because every hour of running water adds to the
            damage, we reach most burst pipes the same day, weekends included.
          </p>

          <h2 className="mt-10 section-title text-brand-700">
            Professional Pipe Repair & Replacement
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            A small leak rarely stays small. Damaged pipes waste water and harm your home a
            little more over time, and the repair only gets more expensive the longer it waits.
          </p>
        </MainWithSidebar>
      </section>

      <section className="bg-hero-pink text-white">
        <div className="container-page grid items-center gap-8 py-14 lg:grid-cols-2 lg:py-16">
          <div className="aspect-[4/3] rounded-2xl bg-white/15 bg-cover bg-center lg:aspect-auto lg:min-h-[14rem] lg:self-stretch" style={{ backgroundImage: 'url(/services/pipe-signs.webp)' }} role="img" aria-label="Leaking water pipe" />
          <div>
            <h2 className="section-title">
              The Dangers of Ignoring Leaky Pipes
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              Here are some common problems caused by neglected pipe leaks:
            </p>
            <ul className="mt-4 space-y-2">
              {dangers.map((d) => (
                <li key={d.lead} className="flex gap-2.5 text-base leading-relaxed text-white/90">
                  <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-white" />
                  <span><span className="font-bold text-white">{d.lead}:</span> {d.text}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm font-bold uppercase tracking-wide text-white">
              Your Local &amp; Trusted Pipe Repair Service Pros
            </p>
          </div>
        </div>
      </section>

      <section className="bg-hero-pink text-white">
        <div className="container-page grid items-center gap-8 py-14 lg:grid-cols-2 lg:py-16">
          <div className="lg:order-1">
            <h2 className="section-title">
              Drain Pipe Repair
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              A clogged or damaged drain pipe interrupts day-to-day life faster than a broken furnace in
              winter, because every sink, shower and toilet in the house depends on it. Our drain pipe
              repair tackles issues ranging from tree root infiltration to old cast-iron corrosion, and
              since those two problems can look the same from the drain opening, we inspect with camera
              technology to verify which one you have, then patch, replace, or reseal as needed.
            </p>
            <p className="mt-3 text-base leading-relaxed text-white/90">
              We use repairs that hold up under pressure, so the pipe keeps sewage moving where
              it belongs and future clogs are less likely. What you end up with is a drain
              system that works without interruption, and a lot less worry and hassle on your
              end.
            </p>
          </div>
          <div className="aspect-[4/3] rounded-2xl bg-white/15 bg-cover bg-center lg:order-2 lg:aspect-auto lg:min-h-[14rem] lg:self-stretch" style={{ backgroundImage: 'url(/services/faucet-expect.webp)' }} role="img" aria-label="Plumber reviewing a drain pipe repair" />
        </div>
      </section>

      <ServiceReviews service="pipe-repair-replacement" />

      <section className="bg-hero-pink">
        <div className="container-page flex flex-col items-center gap-4 py-7 text-center text-white sm:flex-row sm:justify-between sm:text-left">
          <h2 className="font-display text-xl font-extrabold leading-tight sm:text-2xl">
            Dealing with a leak or damaged pipe?
          </h2>
          <a href={site.primaryPhone.href} className="flex flex-shrink-0 items-center gap-2 rounded-full bg-lime-500 px-6 py-3 text-sm font-extrabold uppercase tracking-wide text-white shadow-pill btn-pop hover:bg-lime-600">
            <Icon name="phone" className="h-5 w-5" />
            Call Now
          </a>
        </div>
      </section>

      <section className="py-14">
        <div className="container-page max-w-4xl">
          <h2 className="section-title text-brand-700">Leaky Pipe Repair</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            A leak may start small, but it never stays that way for long, because water that
            seeps into walls, ceilings, or floors keeps spreading out of sight, where it can
            create mold, rot, and expensive repairs. Our team is trained to find these leaks and
            fix them quickly and effectively before that damage builds.
          </p>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            We trace the source of the leak with leak detection equipment before opening
            anything up. It might be a worn valve under the kitchen sink, a hidden joint in the
            wall or a corroded pipe in the basement, and once we know which, we repair or
            replace that problem area without disturbing more of the house than the fix needs.
            Patching the hole is only part of the job; the rest is protecting your home from the
            water damage a leak keeps doing while it runs.
          </p>

          <h2 className="mt-12 section-title text-brand-700">Pipe Replacement Services</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Sometimes a pipe is beyond repair, and if it’s cracked, collapsed or corroded beyond
            use, replacing it is the best option. A replacement can sound intimidating, since it
            means more than patching one spot, but we make it straightforward and walk you
            through every step so you understand what’s happening and why.
          </p>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Our team uses techniques like trenchless technology, which let us remove old pipelines and
            install new ones with minimal disruption to your property. Whether the pipe runs through a slab
            foundation, under your lawn, or along your basement floor, we handle it with care and
            precision, giving you back a system that works properly again. For homes with widespread
            failure, a full{' '}
            <Link href="/services/whole-house-repiping" className="font-semibold text-pink-600 hover:text-pink-700 hover:underline">
              whole-house repiping
            </Link>{' '}
            may be the better long-term value, and we also offer dedicated{' '}
            <Link href="/services/leak-detection-repair" className="font-semibold text-pink-600 hover:text-pink-700 hover:underline">
              leak repair
            </Link>
            .
          </p>

          <h2 className="mt-12 section-title text-brand-700">Why Choose {site.name} for Pipe Repair</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            We find the leak before we open a wall or dig a yard, so the opening goes where the problem is rather than where we guess it might be. The same look inside tells us what the pipe is made of: a camera inspection shows whether you have copper with decades left or galvanized steel near the end, and that decides repair versus replacement.
          </p>

        </div>
      </section>

      <ServicePhotoBand />

      <section className="py-14">
        <div className="container-page max-w-4xl">
          <h2 className="mt-12 section-title text-brand-700">Pipe Repair & Replacement FAQs</h2>
          <div className="mt-4">
            <Accordion items={faqs.map((f) => ({ title: f.q, body: <p className="text-[17px] leading-relaxed text-ink/75">{f.a}</p> }))} defaultOpen={0} />
          </div>

          <div className="mt-24 rounded-3xl bg-blue-section px-6 pb-7 pt-6 text-center text-white sm:mt-32 sm:px-8">
            <img
              src="/van-cutout.webp"
              width={800}
              height={346}
              alt="Degree of Comfort service van"
              loading="lazy"
              className="mx-auto -mt-[86px] mb-3 h-auto w-72 drop-shadow-xl sm:-mt-[107px] sm:w-96"
            />
            <h2 className="text-2xl font-extrabold sm:text-3xl">Schedule Your Pipe Repair or Replacement Today</h2>
            <p className="mx-auto mt-3 max-w-xl text-[15px] leading-relaxed text-brand-100">
              Clogs, leaks, or signs a pipe is giving out don’t get better on their own, and the
              sooner we take a look, the easier the pipe is to fix. {site.name} serves {site.serviceArea},
              so call now or request an estimate and we will find out what that pipe needs.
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

      <ServiceSections service="pipe-repair-replacement">
        {/* Pipe repair by neighborhood — links DOWN to location pages */}
        <section className="py-16">
          <div className="container-page max-w-4xl">
            <h2 className="section-title text-brand-700">Pipe repair &amp; replacement by neighborhood</h2>
            <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
              We repair and replace pipes across {site.serviceArea}:{' '}
              {locations.filter((l) => pipeRepairCopy[l.slug]).length} neighborhoods and counting.
              Find yours below for local detail on the homes and plumbing in your area.
            </p>
            <NeighborhoodLinks copy={pipeRepairCopy} basePath="/services/pipe-repair-replacement" linkPrefix="Pipe repair" />
          </div>
        </section>
      </ServiceSections>
    </>
  );
}
