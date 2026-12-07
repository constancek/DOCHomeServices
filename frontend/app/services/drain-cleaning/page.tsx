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
import { drainCleaningCopy } from '@/content/location-copy/drain-cleaning';
import { withSocial } from '@/lib/seo';

export const metadata: Metadata = withSocial({
  title: 'Drain Cleaning',
  description: `Professional drain cleaning across ${site.serviceArea} from ${site.name}: snaking, hydro jetting, and camera inspection to clear stubborn clogs for good. Upfront pricing, same-day service.`,
  alternates: { canonical: '/services/drain-cleaning' },
});

const benefits = [
  { lead: 'Full flow restored', text: 'we clear the entire clog, not just poke a hole through it, so water drains the way it should.' },
  { lead: 'Fewer future clogs', text: 'a thorough cleaning removes the buildup that causes the next backup.' },
  { lead: 'Protected pipes', text: 'no harsh chemicals sitting in your lines and corroding them over time.' },
  { lead: 'No more odors', text: 'clearing trapped debris gets rid of the smell coming from the drain.' },
  { lead: 'Lower long-term cost', text: 'routine cleaning is far cheaper than an emergency repair after a full blockage.' },
];

const signs = [
  'Slow drainage at one or more fixtures',
  'Standing water in a sink, tub, or shower',
  'Clogs that keep coming back after you clear them',
  'Gurgling sounds from drains or toilets',
  'Foul odors coming up from the drain',
  'Water or sewage backing up into fixtures',
  'Several drains acting up at the same time',
];

const process = [
  { step: '1', title: 'Assessment', text: 'We inspect the problem and, when needed, run a camera down the line to find the exact cause and location of the clog.' },
  { step: '2', title: 'Cleaning', text: 'We clear it with the right tool: a drain snake for localized clogs, or hydro jetting (high-pressure water) for stubborn, grease-heavy, or recurring blockages.' },
  { step: '3', title: 'Prevention', text: 'We confirm everything flows freely and leave you with simple tips (and an optional maintenance schedule) to keep it from coming back.' },
];

const specialized = [
  { title: 'Main Line Cleaning', text: 'Clears the main sewer line that every drain in your home feeds into, the source of the worst backups.' },
  { title: 'Bathroom & Toilet Drains', text: 'Sinks, tubs, showers, and toilets, where hair and soap scum build up fastest.' },
  { title: 'Kitchen Sink Drains', text: 'Grease, food scraps, and disposal lines that clog more often than any other drain in the house.' },
  { title: 'Emergency & Same-Day', text: 'If a drain is backing up right now, call us: we answer 7 days a week and reach most homes the same day.' },
];


const faqs = [
  { q: 'How often should I schedule professional drain cleaning?', a: 'For most homes, about once a year keeps drains flowing freely. Schedule more often if you have an older home, a large household, big trees near the sewer line, or a history of recurring clogs.' },
  { q: 'What are the signs of a clogged drain?', a: 'Slow drainage, standing water, gurgling sounds, bad odors, and clogs that keep returning are the usual signs. One slow sink usually points to a clog near that fixture, but if more than one fixture is affected at once, the blockage is likely deeper in the main line they all drain into.' },
  { q: 'Can I use chemical drain cleaners instead of hiring professionals?', a: 'We advise against them. Chemical cleaners can corrode pipes over time and usually only clear a small channel through the clog rather than removing it. Professional cleaning is safer and far more thorough.' },
  { q: 'What causes recurring drain clogs?', a: 'Usually grease, hair, soap, and food debris building up over time, but a clog that keeps coming back can point to a deeper issue like root intrusion or a damaged, sagging line. A camera inspection tells us which it is.' },
  { q: 'What should I do if my shower drain is clogged?', a: 'Start by removing hair from the strainer and trying a plunger, but skip the chemical cleaners. If the drain stays slow, keeps clogging, or other drains are affected too, the blockage sits deeper than the strainer, and it is time to call a plumber to clear it properly.' },
];

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: 'Drain Cleaning',
  description: 'Professional drain cleaning, snaking, hydro jetting, and camera inspection.',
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
    { '@type': 'ListItem', position: 4, name: 'Drains', item: `${site.url}/services/drains/` },
    { '@type': 'ListItem', position: 5, name: 'Drain Cleaning', item: `${site.url}/services/drain-cleaning/` },
  ],
};
const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

export default function DrainCleaningPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <LocationHero
        title={`Drain Cleaning in ${site.serviceArea}`}
        image="/services/drain-cleaning-hero.webp"
        imageAlt="Licensed plumber cleaning a clogged drain"
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
          { label: 'Plumbing', href: '/services/plumbing' },
          { label: 'Drains', href: '/services/drains' },
          { label: 'Drain Cleaning' },
        ]}
      />

      {/* Intro + sidebar */}
      <section className="py-16">
        <MainWithSidebar mascot couponTitle="Drain Unclog">
          {/* One-format top section: local pros + emergency, one paragraph each */}
          <h2 className="section-title text-brand-700">
            Local Drain Cleaning Pros Who Know {site.serviceArea}
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Drain cleaning across {site.serviceArea} usually means a kitchen line packed with
            grease, a shower drain choked with hair or a main sewer line that roots have found.
            Our water plays a part in all three. Greater Cincinnati Water Works reports hardness of
            126 to 140 mg/L, and the scale it leaves inside older cast-iron drains gives soap and
            hair a rough surface to cling to, so clogs build faster than they would in a smooth
            pipe. The tool we pick depends on what is in the line: a snake clears most
            single-fixture clogs, while hydro jetting scours out grease and the buildup behind
            repeat blockages. When a clog keeps returning, we send a camera down to see why, and
            either way you approve the flat rate before the cable goes in.
          </p>

          <h2 className="mt-10 section-title text-brand-700">
            Emergency Drain Cleaning in {site.serviceArea}
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            A main line pushing sewage into the basement is a health risk, especially for small
            children and anyone with a weak immune system, and every hour it sits the water
            soaks further into drywall. The clock matters for paperwork too: in the City of
            Cincinnati, the Metropolitan Sewer District asks for backups to be reported within
            48 hours. We clear most of these lines the same day, weekends included, so you can
            start the cleanup and file that report on time.
          </p>

          <h2 className="mt-10 section-title text-brand-700">
            Professional Drain Cleaning
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            A clogged drain is easy to ignore until it is not, because clogs rarely stay the same
            size. A slow sink turns into standing water, and a sluggish main line turns into a
            backup in the basement. The whole time the blockage is growing, water is pushing
            against it, and that pressure on your pipes can lead to leaks, water damage and
            expensive repairs.
          </p>

          {/* Benefits */}
          <h2 className="mt-10 section-title text-brand-700">Why Professional Drain Cleaning Matters</h2>
          <ul className="mt-4 space-y-2.5">
            {benefits.map((b) => (
              <li key={b.lead} className="flex items-start gap-2.5 text-[17px] leading-relaxed text-ink/75">
                <Icon name="check" className="mt-0.5 h-5 w-5 flex-shrink-0 text-lime-500" />
                <span>
                  <span className="font-semibold text-brand-800">{b.lead}:</span> {b.text}
                </span>
              </li>
            ))}
          </ul>
        </MainWithSidebar>
      </section>

      {/* Band: Signs You Need Drain Cleaning (photo left) */}
      <section className="bg-hero-pink text-white">
        <div className="container-page grid items-center gap-8 py-14 lg:grid-cols-2 lg:py-16">
          <div
            className="aspect-[4/3] rounded-2xl bg-white/15 bg-cover bg-center lg:aspect-auto lg:min-h-[14rem] lg:self-stretch"
            style={{ backgroundImage: 'url(/services/drains-signs.webp)' }}
            role="img"
            aria-label="Plumber clearing a clogged drain line"
          />
          <div>
            <h2 className="section-title">
              Signs You Need Drain Cleaning
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              Drains rarely fail without warning. If you notice any of these, it is time for a
              cleaning before a slow drain turns into a backup:
            </p>
            <ul className="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-2">
              {signs.map((s) => (
                <li key={s} className="flex gap-3 text-base font-medium leading-snug">
                  <span className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-white" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Band: Our Process (photo right) */}
      <section className="bg-hero-pink text-white">
        <div className="container-page grid items-center gap-8 py-14 lg:grid-cols-2 lg:py-16">
          <div className="lg:order-1">
            <h2 className="section-title">
              Our Drain Cleaning Process
            </h2>
            <div className="mt-5 space-y-4">
              {process.map((p) => (
                <div key={p.step} className="flex gap-4">
                  <span className="grid h-9 w-9 flex-shrink-0 place-items-center rounded-full bg-white font-display text-sm font-black text-pink-600">
                    {p.step}
                  </span>
                  <div>
                    <h3 className="font-display text-base font-extrabold uppercase">{p.title}</h3>
                    <p className="mt-1 text-base leading-relaxed text-white/90">{p.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div
            className="aspect-[4/3] rounded-2xl bg-white/15 bg-cover bg-center lg:order-2 lg:aspect-auto lg:min-h-[14rem] lg:self-stretch"
            style={{ backgroundImage: 'url(/services/drain-cleaning-process.webp)' }}
            role="img"
            aria-label="Drain cleaning equipment in use"
          />
        </div>
      </section>

      <ServiceReviews service="drain-cleaning" />

      {/* Orange call banner, right under the reviews and awards */}
      <section className="bg-hero-pink">
        <div className="container-page flex flex-col items-center gap-4 py-8 text-center text-white sm:flex-row sm:justify-between sm:text-left">
          <h2 className="font-display text-xl font-extrabold sm:text-2xl">
            Clogged drain in {site.serviceArea}?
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

      {/* Specialized */}
      <section className="py-14">
        <div className="container-page max-w-4xl">
          <h2 className="section-title text-brand-700">Drain Cleaning We Specialize In</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {specialized.map((s) => (
              <div key={s.title} className="card">
                <h3 className="font-display text-base font-extrabold text-brand-700">{s.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink/70">{s.text}</p>
              </div>
            ))}
          </div>

          {/* Emergency banner */}
          <div className="mt-10 flex flex-col items-center gap-4 rounded-2xl bg-blue-section p-6 text-center sm:flex-row sm:justify-between sm:text-left">
            <h2 className="font-display text-xl font-extrabold text-white sm:text-2xl">
              Drain backing up right now? We answer 7 days a week.
            </h2>
            <Link href="/services/emergency-plumbing" className="btn-pink flex-shrink-0">
              Emergency Plumbing
            </Link>
          </div>

          {/* Why us */}
          <h2 className="mt-12 section-title text-brand-700">Why Choose {site.name} for Drain Cleaning</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Snaking a drain without seeing inside it is guessing, so we use a camera to find the real cause of the clog, whether that turns out to be grease, roots or a sagging section of pipe. Knowing the cause lets us quote the right fix up front, and most calls are handled the same day at a flat-rate price you approve before any work starts.
          </p>

        </div>
      </section>

      <ServicePhotoBand />

      <section className="py-14">
        <div className="container-page max-w-4xl">
          {/* FAQ */}
          <h2 className="mt-12 section-title text-brand-700">Drain Cleaning FAQs</h2>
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
              Schedule Your Drain Cleaning Today
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-[17px] leading-relaxed text-brand-100">
              We offer same-day service with upfront pricing, and a camera inspection shows us what
              is causing the clog so we can clear it for good. Call now or request an estimate.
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

      <ServiceSections service="drain-cleaning">
        {/* Drain cleaning by neighborhood — links DOWN to location pages */}
        <section className="py-16">
          <div className="container-page max-w-4xl">
            <h2 className="section-title text-brand-700">Drain cleaning by neighborhood</h2>
            <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
              We clear drains across {site.serviceArea}:{' '}
              {locations.filter((l) => drainCleaningCopy[l.slug]).length} neighborhoods and counting. For
              local detail on response times and the clogs common to homes in your area, find yours below.
            </p>
            <NeighborhoodLinks copy={drainCleaningCopy} basePath="/services/drain-cleaning" linkPrefix="Drain cleaning" />
          </div>
        </section>
      </ServiceSections>
    </>
  );
}
