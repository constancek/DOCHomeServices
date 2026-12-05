import type { Metadata } from 'next';
import Link from 'next/link';
import Icon from '@/components/Icon';
import NeighborhoodLinks from '@/components/NeighborhoodLinks';
import LocationHero from '@/components/LocationHero';
import { ServicePhotoBand, ServiceReviews, ServiceSections } from '@/components/PageSections';
import MainWithSidebar from '@/components/Sidebar';
import Accordion from '@/components/Accordion';
import { locations } from '@/content/locations';
import { wholeHouseRepipingCopy } from '@/content/location-copy/whole-house-repiping';
import { site } from '@/content/site';
import { withSocial } from '@/lib/seo';

export const metadata: Metadata = withSocial({
  title: 'Whole-House Repiping',
  description: `Whole-house repiping across ${site.serviceArea} from ${site.name}. Licensed plumbers replace old, corroded, or failing water pipes with modern PEX or copper.`,
  alternates: { canonical: '/services/whole-house-repiping' },
});

const signs = [
  { lead: 'Frequent Leaks', text: 'If you’re constantly dealing with leaks, it might indicate that your pipes are deteriorating and need replacement.' },
  { lead: 'Discolored Water', text: 'Brown or yellow water can be a sign of rusting pipes, which can affect water quality and indicate corrosion.' },
  { lead: 'Low Water Pressure', text: 'A sudden drop in water pressure could suggest blockages or leaks in your plumbing system.' },
  { lead: 'Unusual Noises', text: 'Banging or clanking sounds in your pipes may point to loose or damaged piping.' },
  { lead: 'Visible Corrosion', text: 'If you notice rust or corrosion on exposed pipes, it’s a clear sign that your plumbing may need attention.' },
];

const process = [
  { lead: 'Initial Consultation', text: 'A comprehensive assessment of your plumbing system and a discussion of your concerns.' },
  { lead: 'Customized Planning', text: 'A tailored solution that addresses your home’s specific needs and layout.' },
  { lead: 'Professional Installation', text: 'Certified plumbers complete the repipe using quality materials like PEX or copper.' },
  { lead: 'Leak Detection & Final Inspection', text: 'We verify proper function, check for leaks, and complete a thorough cleanup.' },
];

const whyRepipe = [
  'Improved water quality and clarity',
  'More consistent water pressure',
  'Fewer leaks and emergency repairs',
  'Modern PEX or copper materials built to last',
  'Added property value',
];



const faqs = [
  { q: 'How do I know if I need plumbing repiping services?', a: 'Low water pressure, rusty water, frequent leaks, or unusual sounds indicate aging pipes. Galvanized steel and polybutylene systems particularly benefit from repiping.' },
  { q: 'What is residential repiping, and how long does it take?', a: 'It is the complete replacement of old water supply pipes with modern materials like PEX or copper, typically taking a few days to a week depending on home size.' },
  { q: 'Is whole home repiping really necessary?', a: 'It becomes worthwhile when pipes leak frequently, show heavy corrosion, or use outdated materials, and replacing them improves water quality and property value.' },
  { q: 'How much does it cost to repipe a house?', a: 'Pricing depends on home size, fixture count, and materials, so the number comes once we have seen the house. Our specialists provide an upfront estimate during the inspection.' },
];

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: 'Whole-House Repiping',
  description: 'Whole-house repiping, replacing old water supply lines with modern PEX or copper piping.',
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
    { '@type': 'ListItem', position: 4, name: 'Whole-House Repiping', item: `${site.url}/services/whole-house-repiping/` },
  ],
};
const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

export default function WholeHouseRepipingPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <LocationHero
        title={`Whole-House Repiping in ${site.serviceArea}`}
        image="/services/repiping-hero.webp"
        imageAlt="New copper water pipes"
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
          { label: 'Plumbing', href: '/services/plumbing' },
          { label: 'Whole-House Repiping' },
        ]}
      />

      <section className="py-16">
        <MainWithSidebar stacked mascot>
          {/* One-format top section: local pros + emergency, one paragraph each */}
          <h2 className="section-title text-brand-700">
            Local Whole-House Repiping Pros Who Know {site.serviceArea}
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Whole-house repiping across {site.serviceArea} usually means replacing galvanized
            steel or polybutylene supply lines that leak in more than one place. Galvanized pipe
            in 1920s to 1950s homes corrodes from the inside until pressure drops at every tap,
            and houses in Sedamsville and Clifton carry older pipe still. We replace it with PEX
            or copper, typically over a few days to a week depending on home size. What
            separates a repair from a repipe is how much of the system has failed: one leak on
            otherwise sound pipe is a repair, not a repipe. Whichever it turns out to be, the
            estimate comes before any wall is opened.
          </p>

          <h2 className="mt-10 section-title text-brand-700">
            Professional Whole-House Repiping
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Some homeowners call us after repeat leaks, and others call before the old
            pipe gives out at all. In both cases a repipe swaps every worn supply line at once, so it
            restores reliable water throughout your home instead of fixing one spot at a time.
          </p>
        </MainWithSidebar>
      </section>

      <section className="bg-hero-pink text-white">
        <div className="container-page grid items-center gap-8 py-14 lg:grid-cols-2 lg:py-16">
          <div className="aspect-[4/3] rounded-2xl bg-white/15 bg-cover bg-center lg:aspect-auto lg:min-h-[14rem] lg:self-stretch" style={{ backgroundImage: 'url(/services/repiping-signs.webp)' }} role="img" aria-label="Old corroded pipes" />
          <div>
            <h2 className="section-title">
              Signs You Need to Repipe Your House
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              Your home’s plumbing works hard every day, and over time, wear and tear can lead
              to issues that signal it’s time for a repipe. Catching those signs early lets you
              replace the pipe on your own schedule instead of after a leak forces the decision,
              so watch for these:
            </p>
            <ul className="mt-4 space-y-2">
              {signs.map((s) => (
                <li key={s.lead} className="flex gap-2.5 text-base leading-relaxed text-white/90">
                  <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-white" />
                  <span><span className="font-bold text-white">{s.lead}:</span> {s.text}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm font-bold uppercase tracking-wide text-white">
              Your Local &amp; Trusted Repiping Service Pros
            </p>
          </div>
        </div>
      </section>

      <section className="bg-hero-pink text-white">
        <div className="container-page grid items-center gap-8 py-14 lg:grid-cols-2 lg:py-16">
          <div className="lg:order-1">
            <h2 className="section-title">
              Schedule Your Repiping Installation Today
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              Plumbing work can feel disruptive, but it doesn’t have to be, and that matters
              most on a repipe, when our crew is working inside your walls. Our team treats
              every home like it’s our own: we arrive on time, communicate clearly, and always
              clean up before we leave.
            </p>
            <p className="mt-3 text-base leading-relaxed text-white/90">
              Low water pressure, discolored water and constant pipe leaks are the usual signs
              that the old lines are wearing out, and if you’ve been dealing with them, it might
              be time to take that step. A repiping installation is a big job, but our crew knows
              how to do it right while keeping things manageable for the people living in the
              house, and we offer professional repiping services throughout {site.serviceArea}.
            </p>
          </div>
          <div className="aspect-[4/3] rounded-2xl bg-white/15 bg-cover bg-center lg:order-2 lg:aspect-auto lg:min-h-[14rem] lg:self-stretch" style={{ backgroundImage: 'url(/services/faucet-expect.webp)' }} role="img" aria-label="Plumber reviewing a repiping plan with a homeowner" />
        </div>
      </section>

      <ServiceReviews service="whole-house-repiping" />

      <section className="bg-hero-pink">
        <div className="container-page flex flex-col items-center gap-4 py-7 text-center text-white sm:flex-row sm:justify-between sm:text-left">
          <h2 className="font-display text-xl font-extrabold leading-tight sm:text-2xl">
            Tired of leaks and rusty water?
          </h2>
          <a href={site.primaryPhone.href} className="flex flex-shrink-0 items-center gap-2 rounded-full bg-lime-500 px-6 py-3 text-sm font-extrabold uppercase tracking-wide text-white shadow-pill btn-pop hover:bg-lime-600">
            <Icon name="phone" className="h-5 w-5" />
            Call Now
          </a>
        </div>
      </section>

      <section className="py-14">
        <div className="container-page max-w-4xl">
          <h2 className="section-title text-brand-700">What to Expect During Whole-Home Repiping</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            We keep the project organized and predictable from start to finish:
          </p>
          <ul className="mt-4 space-y-2">
            {process.map((p) => (
              <li key={p.lead} className="flex gap-2.5 text-[17px] leading-relaxed text-ink/75">
                <Icon name="check" className="mt-0.5 h-5 w-5 flex-shrink-0 text-pink-500" />
                <span><span className="font-bold text-brand-700">{p.lead}:</span> {p.text}</span>
              </li>
            ))}
          </ul>

          <h2 className="mt-12 section-title text-brand-700">Why Repipe Your Home</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Replacing your water lines does more than stop leaks. A full repipe with modern materials
            delivers:
          </p>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {whyRepipe.map((w) => (
              <li key={w} className="flex items-start gap-2.5 text-[17px] leading-relaxed text-ink/75">
                <Icon name="check" className="mt-0.5 h-5 w-5 flex-shrink-0 text-pink-500" />
                {w}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            If you are only dealing with an isolated problem, we also offer targeted{' '}
            <Link href="/services/pipe-repair-replacement" className="font-semibold text-pink-600 hover:text-pink-700 hover:underline">
              pipe repair and replacement
            </Link>{' '}
            and{' '}
            <Link href="/services/leak-detection-repair" className="font-semibold text-pink-600 hover:text-pink-700 hover:underline">
              leak repair
            </Link>
            .
          </p>

          <h2 className="mt-12 section-title text-brand-700">Why Choose {site.name} for Repiping</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Repiping pays off most in homes still on galvanized steel or polybutylene, because
            those materials keep failing in new places once the first leaks start. If your
            copper is sound, you probably do not need one. When the pipe is one of the older
            materials and a repipe is the right call, a typical job takes a few days to a week.
          </p>

        </div>
      </section>

      <ServicePhotoBand />

      <section className="py-14">
        <div className="container-page max-w-4xl">
          <h2 className="mt-12 section-title text-brand-700">Whole-House Repiping FAQs</h2>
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
            <h2 className="text-2xl font-extrabold sm:text-3xl">Schedule Whole-House Repiping Today</h2>
            <p className="mx-auto mt-3 max-w-xl text-[15px] leading-relaxed text-brand-100">
              If you’re ready to put leaks and rusty water behind you, {site.name} repipes homes
              across {site.serviceArea}. Call now or request an estimate.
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

      <ServiceSections service="whole-house-repiping">
        {/* Repiping by neighborhood — links DOWN to location pages */}
        <section className="py-16">
          <div className="container-page max-w-4xl">
            <h2 className="section-title text-brand-700">Whole-house repiping by neighborhood</h2>
            <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
              We repipe homes across {site.serviceArea}:{' '}
              {locations.filter((l) => wholeHouseRepipingCopy[l.slug]).length} neighborhoods and counting.
              Find yours below for local detail on the homes and pipes in your area.
            </p>
            <NeighborhoodLinks copy={wholeHouseRepipingCopy} basePath="/services/whole-house-repiping" linkPrefix="Whole-house repiping" />
          </div>
        </section>
      </ServiceSections>
    </>
  );
}
