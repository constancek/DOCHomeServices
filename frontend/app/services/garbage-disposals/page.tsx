import type { Metadata } from 'next';
import Link from 'next/link';
import Icon from '@/components/Icon';
import NeighborhoodLinks from '@/components/NeighborhoodLinks';
import LocationHero from '@/components/LocationHero';
import { ServicePhotoBand, ServiceReviews, ServiceSections } from '@/components/PageSections';
import MainWithSidebar from '@/components/Sidebar';
import Accordion from '@/components/Accordion';
import { locations } from '@/content/locations';
import { garbageDisposalsCopy } from '@/content/location-copy/garbage-disposals';
import { site } from '@/content/site';
import { withSocial } from '@/lib/seo';

export const metadata: Metadata = withSocial({
  title: 'Garbage Disposal Repair & Installation',
  description: `Garbage disposal repair and installation across ${site.serviceArea} from ${site.name}. Licensed plumbers install, repair, and replace disposals with proper drain and dishwasher connections.`,
  alternates: { canonical: '/services/garbage-disposals' },
});

const signs = [
  { lead: 'Weird Noises', text: 'If it’s rattling or making more noise than usual, something’s off. This could be due to loose parts or trapped debris.' },
  { lead: 'Frequent Jams', text: 'If your disposal is locking up often, the impellers or grind ring may be worn, or the motor could be struggling.' },
  { lead: 'Bad Smells That Won’t Leave', text: 'Stubborn odors usually mean there’s old food or grease stuck in the unit.' },
  { lead: 'Leaks Under the Sink', text: 'Is there water where it shouldn’t be? That might be a cracked gasket, faulty pipe, or worn-out seal.' },
  { lead: 'Humming but Not Spinning', text: 'A humming motor with nothing turning usually means the impeller plate is jammed, or the motor itself has failed.' },
];



const faqs = [
  { q: 'What causes a garbage disposal to jam so often?', a: 'Hard scraps, bones, silverware, and fibrous material like celery or corn husks are the usual culprits. Worth knowing: a disposal has no blades. It uses blunt impellers to fling waste against a stationary grind ring, so fibrous strands wrap around the impellers rather than being cut, and that is what stalls the motor.' },
  { q: 'What are the signs I need garbage disposal repair instead of replacement?', a: 'If your disposal turns on but hums without grinding, leaks from the bottom, or resets constantly, repair may be the answer. We inspect the motor, electrical components, gaskets, and pipes to identify the underlying problem.' },
  { q: 'Why does my garbage disposal smell bad even after cleaning?', a: 'Bad odors stick around when food particles build up inside the unit or the drain pipe. Grease and food remnants collect under the splash guard, around the grind ring, and in the drain line, where rinsing and running the unit never reaches them.' },
  { q: 'Do I need regular maintenance on my garbage disposal?', a: 'Very little, honestly. Run cold water while it grinds and for a few seconds after, and keep grease and fibrous scraps out. Grinding ice or citrus peel does no harm but does less than the internet suggests. The one thing we would avoid is chemical drain cleaner, which sits on the metal rather than draining away. If it is jamming or leaking, that is a repair question rather than a maintenance one.' },
  { q: 'Can you install a new garbage disposal unit in a home that didn’t have one before?', a: 'Yes, we can. We’ll take care of the plumbing and electrical wiring needed to support a brand-new garbage disposal unit.' },
];

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: 'Garbage Disposal Repair & Installation',
  description: 'Garbage disposal installation, repair, and replacement, including drain and dishwasher connections.',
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
    { '@type': 'ListItem', position: 4, name: 'Garbage Disposals', item: `${site.url}/services/garbage-disposals/` },
  ],
};
const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

export default function GarbageDisposalsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <LocationHero
        title={`Garbage Disposal Repair & Installation in ${site.serviceArea}`}
        image="/services/disposal-hero.webp"
        imageAlt="Garbage disposal under a kitchen sink"
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
          { label: 'Plumbing', href: '/services/plumbing' },
          { label: 'Garbage Disposals' },
        ]}
      />

      <section className="py-16">
        <MainWithSidebar stacked mascot>
          {/* One-format top section: local pros + emergency, one paragraph each */}
          <h2 className="section-title text-brand-700">
            Local Garbage Disposal Pros Who Know {site.serviceArea}
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Garbage disposal repair across {site.serviceArea} usually comes down to a jam, a
            leak or a motor that hums without turning. Fibrous scraps like celery and corn husks
            wrap around the impellers, and a cracked gasket or worn seal drips into the cabinet.
            If the unit hums and the reset button underneath brings it back, you may not need
            us. A first install can need wiring too. We check the motor and seals and price the
            job before the old unit comes out.
          </p>

          <h2 className="mt-10 section-title text-brand-700">
            Garbage Disposal Repair & Installation
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            {site.name} repairs, replaces, and installs garbage disposals for homeowners across{' '}
            {site.serviceArea}. Our plumbers show up ready to handle whatever problem’s blocking your sink
            or holding up dinner. Your satisfaction isn’t just a goal, it’s the job.
          </p>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Installing a new unit? We help you choose the right model for your sink and household, then
            test everything before we leave.
          </p>
        </MainWithSidebar>
      </section>

      <section className="bg-hero-pink text-white">
        <div className="container-page grid items-center gap-8 py-14 lg:grid-cols-2 lg:py-16">
          <div className="aspect-[4/3] rounded-2xl bg-white/15 bg-cover bg-center lg:aspect-auto lg:min-h-[14rem] lg:self-stretch" style={{ backgroundImage: 'url(/services/disposal-signs.webp)' }} role="img" aria-label="Plumbing under a kitchen sink" />
          <div>
            <h2 className="section-title">
              Signs of a Failing Garbage Disposal
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              A garbage disposal that’s past its prime won’t stay quiet about it for long. Small issues can
              pop up slowly, but they always turn into bigger kitchen headaches fast. Spotting the warning
              signs early means fewer clogs, less mess, and a faster fix:
            </p>
            <ul className="mt-4 space-y-2">
              {signs.map((s) => (
                <li key={s.lead} className="flex gap-2.5 text-base leading-relaxed text-white/90">
                  <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-white" />
                  <span><span className="font-bold text-white">{s.lead}:</span> {s.text}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm font-bold uppercase tracking-wide text-white">
              Your Local &amp; Trusted Garbage Disposal Service Pros
            </p>
          </div>
        </div>
      </section>

      <section className="bg-hero-pink text-white">
        <div className="container-page grid items-center gap-8 py-14 lg:grid-cols-2 lg:py-16">
          <div className="lg:order-1">
            <h2 className="section-title">
              Garbage Disposal Installation
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              Nobody wants to fight their kitchen sink after a long day. We know how much smoother daily
              routines go with a new, reliable garbage disposal. We’re known for honest work and attention
              to detail, and it shows in every install we do.
            </p>
            <p className="mt-3 text-base leading-relaxed text-white/90">
              Garbage disposal installation is one of the many plumbing installation services we provide,
              and we treat it with just as much care as the bigger projects we take on. We’ll help you
              choose the right model for your sink, make sure it connects cleanly with your dishwasher or
              drainage line, and test everything before we head out. You’ll be back to rinsing plates
              without a second thought.
            </p>
          </div>
          <div className="aspect-[4/3] rounded-2xl bg-white/15 bg-cover bg-center lg:order-2 lg:aspect-auto lg:min-h-[14rem] lg:self-stretch" style={{ backgroundImage: 'url(/services/faucet-expect.webp)' }} role="img" aria-label="Plumber reviewing a garbage disposal installation" />
        </div>
      </section>

      <ServiceReviews service="garbage-disposals" />

      <section className="bg-hero-pink">
        <div className="container-page flex flex-col items-center gap-4 py-7 text-center text-white sm:flex-row sm:justify-between sm:text-left">
          <h2 className="font-display text-xl font-extrabold leading-tight sm:text-2xl">
            Garbage disposal jammed or leaking?
          </h2>
          <a href={site.primaryPhone.href} className="flex flex-shrink-0 items-center gap-2 rounded-full bg-lime-500 px-6 py-3 text-sm font-extrabold uppercase tracking-wide text-white shadow-pill btn-pop hover:bg-lime-600">
            <Icon name="phone" className="h-5 w-5" />
            Call Now
          </a>
        </div>
      </section>

      <section className="py-14">
        <div className="container-page max-w-4xl">
          <h2 className="section-title text-brand-700">Garbage Disposal Repair</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Nothing stalls a busy evening like a garbage disposal that won’t budge. If it’s jammed,
            leaking, or giving off a weird smell, it’s time to call for repair. We know how frustrating it
            is to deal with standing water or that odd hum when the switch flips, and we’re ready to take
            care of it.
          </p>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            When you call us, we figure out what’s going wrong, whether it’s a worn motor, a blocked pipe,
            or a loose connection. We carry the tools and parts needed to get it back in shape on the spot,
            and we give you the full picture of what to expect moving forward. If a clog is the real
            culprit, our{' '}
            <Link href="/services/drain-cleaning" className="font-semibold text-pink-600 hover:text-pink-700 hover:underline">
              drain cleaning
            </Link>{' '}
            service can help too.
          </p>

          <h2 className="mt-12 section-title text-brand-700">Garbage Disposal Replacement</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Today’s garbage disposals are miles ahead of older models. If your current unit is loud,
            unreliable, or has started tripping your circuit breaker, it’s probably time for an upgrade. A
            replacement can speed up cleanup, minimize mess, and prevent those annoying sink clogs.
          </p>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            We’ll walk you through your options, explain the differences in power and size, and make sure
            everything fits neatly into place. If a quick repair solves the problem, we’ll go that route
            instead. Either way, you’ll be left with a disposal that makes kitchen life easier.
          </p>

          <h2 className="mt-12 section-title text-brand-700">Why Choose {site.name} for Garbage Disposals</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            A jammed or humming disposal often needs a repair, not a new unit, and we will say so.
            When replacement does make sense, {site.name} plumbers help you pick the right model and
            leak-test every connection.
          </p>

        </div>
      </section>

      <ServicePhotoBand />

      <section className="py-14">
        <div className="container-page max-w-4xl">
          <h2 className="mt-12 section-title text-brand-700">Garbage Disposal FAQs</h2>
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
            <h2 className="text-2xl font-extrabold sm:text-3xl">Schedule Your Garbage Disposal Service Today</h2>
            <p className="mx-auto mt-3 max-w-xl text-[17px] leading-relaxed text-brand-100">
              Ready to upgrade your kitchen or fix a stubborn unit? {site.name} serves {site.serviceArea}.
              Call now or request an estimate.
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

      <ServiceSections service="garbage-disposals">
        {/* Garbage disposals by neighborhood — links DOWN to location pages */}
        <section className="py-16">
          <div className="container-page max-w-4xl">
            <h2 className="section-title text-brand-700">Garbage disposal service by neighborhood</h2>
            <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
              We repair, replace, and install garbage disposals across {site.serviceArea},{' '}
              {locations.filter((l) => garbageDisposalsCopy[l.slug]).length} neighborhoods and counting.
              Find yours below for local detail on the homes and kitchens in your area.
            </p>
            <NeighborhoodLinks copy={garbageDisposalsCopy} basePath="/services/garbage-disposals" linkPrefix="Garbage disposal service" />
          </div>
        </section>
      </ServiceSections>
    </>
  );
}
