import type { Metadata } from 'next';
import Link from 'next/link';
import Icon from '@/components/Icon';
import NeighborhoodLinks from '@/components/NeighborhoodLinks';
import LocationHero from '@/components/LocationHero';
import { ServicePhotoBand, ServiceReviews, ServiceSections } from '@/components/PageSections';
import MainWithSidebar from '@/components/Sidebar';
import Accordion from '@/components/Accordion';
import { site } from '@/content/site';
import { locations } from '@/content/locations';
import { homeRewiringCopy } from '@/content/location-copy/home-rewiring';
import { withSocial } from '@/lib/seo';

export const metadata: Metadata = withSocial({
  title: 'Home Rewiring',
  description: `Professional home rewiring across ${site.serviceArea} from ${site.name}: partial and whole-home electrical rewiring by licensed electricians, code-compliant and built for modern demand.`,
  alternates: { canonical: '/services/home-rewiring' },
});

const benefits = [
  'Reduce fire risk from faulty wiring',
  'Improve system stability',
  'Support modern HVAC systems and appliances',
  'Replace aging aluminum wire',
  'Meet current code standards',
  'Increase resale value',
];

const signs = [
  'Flickering lights',
  'Frequent breaker trips',
  'Burning smells',
  'Warm outlets or switches',
  'Two-prong outlets',
  'Aluminum wire',
  'Old fuse panels',
];

const process = [
  { lead: 'System Review', text: 'We check your electrical system and identify weak spots.' },
  { lead: 'Clear Plan', text: 'We explain the scope and timeline.' },
  { lead: 'Safe Installation', text: 'We replace outdated wiring with modern materials.' },
  { lead: 'Panel Updates', text: 'If needed, we update breakers and balance circuits.' },
  { lead: 'Testing', text: 'We test the full system before completion.' },
];

const proRisks = [
  'Fire hazards',
  'Electrical shocks',
  'Failed inspections',
  'Insurance issues',
];

const projectTypes = [
  'Complete whole-home electrical rewiring',
  'Partial room updates',
  'Circuit upgrades',
  'Aluminum wire replacement',
  'Panel upgrades',
];

const safetyPoints = [
  'Removing damaged wiring',
  'Increasing circuit capacity',
  'Preventing overheating',
  'Meeting modern code standards',
];

const olderHomes = ['Capacity', 'Efficiency', 'Safety', 'Overall performance'];



const faqs = [
  { q: 'What is involved in electrical rewiring?', a: 'Rewiring replaces outdated electrical wiring and updates circuits to meet code. Projects may involve partial home rewiring or full whole-home rewiring, depending on your home’s condition.' },
  { q: 'Is it safe to live in a home while it’s being rewired?', a: 'In many cases, yes. We plan each project carefully around the household and explain any temporary power interruptions ahead of time, so you know when a room will be without power and can plan your day around it.' },
  { q: `What's the cost of electrical rewiring in ${site.serviceArea}?`, a: `Electrical rewiring cost depends on your home’s size and the scope of the work. We provide a detailed estimate after evaluating your system, so homeowners across ${site.serviceArea} know the price before we begin.` },
  { q: 'Can outdated wiring cause electrical shocks?', a: 'Yes. Damaged or poorly grounded wiring increases the risk of both shock and fire, which is one of the main reasons to replace it.' },
  { q: 'Can I just rewire one part of my home?', a: 'Yes. Partial rewiring may be possible if the rest of the system is in good condition, so we look at the whole system first and tailor each project to what your home actually needs.' },
];

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: 'Home Rewiring',
  description: 'Partial and whole-home electrical rewiring services for residential properties.',
  provider: { '@type': 'Organization', name: site.name, telephone: site.primaryPhone.number },
  areaServed: site.serviceArea,
};
const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: site.url },
    { '@type': 'ListItem', position: 2, name: 'Services', item: `${site.url}/services/` },
    { '@type': 'ListItem', position: 3, name: 'Electrical', item: `${site.url}/services/electrical/` },
    { '@type': 'ListItem', position: 4, name: 'Home Rewiring', item: `${site.url}/services/home-rewiring/` },
  ],
};
const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

export default function HomeRewiringPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <LocationHero
        title={`Home Rewiring in ${site.serviceArea}`}
        image="/services/rewiring-hero.webp"
        imageAlt="Licensed electrician rewiring a home"
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
          { label: 'Electrical', href: '/services/electrical' },
          { label: 'Home Rewiring' },
        ]}
      />

      {/* Intro + sidebar */}
      <section className="py-16">
        <MainWithSidebar mascot couponTitle="Any Electrical Service">
          {/* One-format top section: local pros + emergency, one paragraph each */}
          <h2 className="section-title text-brand-700">
            Local Home Rewiring Pros Who Know {site.serviceArea}
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Home rewiring across {site.serviceArea} usually means replacing what older houses were built
            with: two-prong outlets with no ground, aluminum branch wiring or circuits still fed from an
            old fuse panel. Not every house needs all of it replaced, though. Rewiring one part, such as
            a kitchen or an addition, can be enough when the rest tests sound, so we test the circuits
            and find which runs are actually failing before suggesting anything. Once we know that, the
            scope and the price go on paper before the first wall is opened.
          </p>

          <h2 className="mt-10 section-title text-brand-700">
            Professional Home Rewiring
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Old wiring can put your home at risk, because it wears out in ways you can’t see
            from the room. Insulation breaks down over time, connections loosen, and circuits
            laid out for an older household struggle to handle modern demand.
          </p>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            The early warning signs are usually small ones: lights that flicker, breakers that
            trip often, or outlets that feel warm to the touch. Each of them points to wiring
            that is straining under its load or starting to wear out.
          </p>

          <h3 className="mt-8 font-display text-2xl font-black uppercase leading-tight text-brand-600">
            Benefits of Home Rewiring Services
          </h3>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Replacing old wiring strengthens your entire home electrical system, and because the new
            circuits are sized for today’s loads, it also prepares your home for the upgrades you
            add later. Rewiring can:
          </p>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {benefits.map((b) => (
              <li key={b} className="flex items-start gap-2.5 text-[17px] leading-relaxed text-ink/75">
                <Icon name="check" className="mt-0.5 h-5 w-5 flex-shrink-0 text-lime-500" />
                {b}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Taken together, those changes mean a whole-home electrical rewiring leaves your house able
            to handle smart devices, new lighting, and larger appliances without straining the circuits
            that feed them.
          </p>
        </MainWithSidebar>
      </section>

      {/* Band: Signs you need rewiring (photo left) */}
      <section className="bg-hero-pink text-white">
        <div className="container-page grid items-center gap-8 py-14 lg:grid-cols-2 lg:py-16">
          <div
            className="aspect-[4/3] rounded-2xl bg-white/15 bg-cover bg-center lg:aspect-auto lg:min-h-[14rem] lg:self-stretch"
            style={{ backgroundImage: 'url(/services/rewiring-signs.webp)' }}
            role="img"
            aria-label="Aging electrical wiring and panel"
          />
          <div>
            <h2 className="section-title">
              Signs You Need Electrical Rewiring
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              Many older homes still rely on original wiring, and over time those materials wear
              out, circuits become overloaded and electrical problems become more common. You
              may need rewiring services if you notice:
            </p>
            <ul className="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-2">
              {signs.map((s) => (
                <li key={s} className="flex gap-3 text-base font-medium leading-snug">
                  <span className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-white" />
                  {s}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              Aluminum wire deserves a special mention, because it expands more than copper and
              over time that movement can work connections loose until they build up heat. Age
              is the other clue: if your home is more than 30 years old, its wiring has had long
              enough to wear that a system review is a smart next step.
            </p>
          </div>
        </div>
      </section>

      {/* Band: Our rewiring process (photo right) */}
      <section className="bg-hero-pink text-white">
        <div className="container-page grid items-center gap-8 py-14 lg:grid-cols-2 lg:py-16">
          <div className="lg:order-1">
            <h2 className="section-title">
              Our Electrical Rewiring Process
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              Rewiring touches every room it runs through, so it takes planning before the
              careful work starts. Our process includes:
            </p>
            <ul className="mt-4 space-y-2">
              {process.map((p) => (
                <li key={p.lead} className="flex gap-2.5 text-base leading-relaxed text-white/90">
                  <span className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-white" />
                  <span>
                    <span className="font-bold text-white">{p.lead}:</span> {p.text}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              Every one of those steps aims at the same two things: a safer electrical system,
              and one that keeps working reliably long after we leave.
            </p>
          </div>
          <div
            className="aspect-[4/3] rounded-2xl bg-white/15 bg-cover bg-center lg:order-2 lg:aspect-auto lg:min-h-[14rem] lg:self-stretch"
            style={{ backgroundImage: 'url(/services/faucet-expect.webp)' }}
            role="img"
            aria-label="Electrician reviewing a rewiring plan with a homeowner"
          />
        </div>
      </section>

      <ServiceReviews service="home-rewiring" />

      {/* Orange call banner, right under the reviews and awards */}
      <section className="bg-hero-pink">
        <div className="container-page flex flex-col items-center gap-4 py-7 text-center text-white sm:flex-row sm:justify-between sm:text-left">
          <h2 className="font-display text-xl font-extrabold leading-tight sm:text-2xl">
            Worried about old wiring in your home?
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

      {/* Long-form content */}
      <section className="py-14">
        <div className="container-page max-w-4xl">
          <h2 className="section-title text-brand-700">Why Rewiring Should Be Done by a Professional</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Home rewiring is not a small repair, because it means working on live wiring under
            strict safety rules, and improper work can cause:
          </p>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {proRisks.map((r) => (
              <li key={r} className="flex items-start gap-2.5 text-[17px] leading-relaxed text-ink/75">
                <Icon name="check" className="mt-0.5 h-5 w-5 flex-shrink-0 text-pink-500" />
                {r}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Professional residential electrical rewiring ensures the job meets code, because
            licensed electricians understand grounding and load balance, which are what keep a
            rewired house safe.
          </p>

          {/* Project types */}
          <h2 className="mt-12 section-title text-brand-700">Types of Electrical Rewiring Projects</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Not every home needs full whole-home rewiring, and many jobs cover only the part of the
            system that is failing. Common projects include:
          </p>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {projectTypes.map((t) => (
              <li key={t} className="flex items-start gap-2.5 text-[17px] leading-relaxed text-ink/75">
                <Icon name="check" className="mt-0.5 h-5 w-5 flex-shrink-0 text-pink-500" />
                {t}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Which of these fits depends on what the testing shows, so we tailor each project to your
            home’s condition rather than to a standard package.
          </p>

          {/* Safety */}
          <h2 className="mt-12 section-title text-brand-700">Electrical Rewiring and Home Safety</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Faulty wiring is a leading cause of house fires, and overloaded circuits and worn
            insulation add to that risk as a system ages. Rewiring improves safety by:
          </p>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {safetyPoints.map((s) => (
              <li key={s} className="flex items-start gap-2.5 text-[17px] leading-relaxed text-ink/75">
                <Icon name="check" className="mt-0.5 h-5 w-5 flex-shrink-0 text-pink-500" />
                {s}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            With the worn runs gone and the circuits sized for the load, a modern system protects
            your home and family from the fire risk that old wiring carries.
          </p>

          {/* Older homes */}
          <h2 className="mt-12 section-title text-brand-700">Rewiring Older Homes</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Many homes in {site.serviceArea} still contain outdated wiring, most often the
            knob-and-tube systems and aluminum wire that were common years ago. Those systems were
            built for far fewer appliances than a household runs today, and they often cannot support
            modern demand. Whole-home rewiring improves:
          </p>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {olderHomes.map((o) => (
              <li key={o} className="flex items-start gap-2.5 text-[17px] leading-relaxed text-ink/75">
                <Icon name="check" className="mt-0.5 h-5 w-5 flex-shrink-0 text-pink-500" />
                {o}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Because the wiring sits behind every wall and ceiling, updating it in an older house
            strengthens your home from the inside out.
          </p>

          {/* Why us */}
          <h2 className="mt-12 section-title text-brand-700">Why Choose {site.name} for Electrical Rewiring</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Many older homes in {site.serviceArea} still run on knob-and-tube or aluminum wire
            that can’t carry a modern load. Our licensed electricians replace it to current code
            and give you a rewiring estimate before work begins.
          </p>

        </div>
      </section>

      <ServicePhotoBand />

      <section className="py-14">
        <div className="container-page max-w-4xl">
          {/* FAQ */}
          <h2 className="mt-12 section-title text-brand-700">Home Rewiring FAQs</h2>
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
            <h2 className="text-2xl font-extrabold sm:text-3xl">Schedule Electrical Rewiring Today</h2>
            <p className="mx-auto mt-3 max-w-xl text-[15px] leading-relaxed text-brand-100">
              If you suspect faulty wiring, do not wait to have it looked at. {site.name} provides
              professional electrical rewiring across {site.serviceArea}, so call now or request
              an estimate and we will check what your house needs.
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

      <ServiceSections service="home-rewiring">
        {/* Home rewiring by neighborhood — links DOWN to location pages */}
        <section className="py-16">
          <div className="container-page max-w-4xl">
            <h2 className="section-title text-brand-700">Home rewiring by neighborhood</h2>
            <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
              We rewire homes across {site.serviceArea}:{' '}
              {locations.filter((l) => homeRewiringCopy[l.slug]).length} neighborhoods and counting.
              Find yours below for local detail on the homes and wiring in your area.
            </p>
            <NeighborhoodLinks copy={homeRewiringCopy} basePath="/services/home-rewiring" linkPrefix="Home rewiring" />
          </div>
        </section>
      </ServiceSections>
    </>
  );
}
