import type { Metadata } from 'next';
import Link from 'next/link';
import Icon from '@/components/Icon';
import NeighborhoodLinks from '@/components/NeighborhoodLinks';
import LocationHero from '@/components/LocationHero';
import { ServicePhotoBand, ServiceReviews, ServiceSections } from '@/components/PageSections';
import MainWithSidebar from '@/components/Sidebar';
import Accordion from '@/components/Accordion';
import { locations } from '@/content/locations';
import { hotTubWiringCopy } from '@/content/location-copy/hot-tub-wiring';
import { site } from '@/content/site';
import { withSocial } from '@/lib/seo';

export const metadata: Metadata = withSocial({
  title: 'Hot Tub Wiring',
  description: `Professional hot tub wiring across ${site.serviceArea} from ${site.name}: dedicated 240V circuits, GFCI protection, and code-compliant spa electrical installation by licensed electricians.`,
  alternates: { canonical: '/services/hot-tub-wiring' },
});

const signs = [
  'Your breaker panel does not have space for a dedicated spa circuit',
  'You are installing a 240V hot tub',
  'Existing wiring does not meet NEC standards',
  'The spa repeatedly trips the breaker',
  'Lights dim or flicker when the hot tub runs',
  'You are unsure about proper amp rating or wiring requirements',
];

const process = [
  'Inspect breaker panel capacity and service load',
  'Confirm manufacturer electrical requirements',
  'Install a dedicated circuit with GFCI protection',
  'Perform secure wire pulling through approved conduit',
  'Connect hot wires, neutral wire, and ground wire properly',
  'Verify bonding and grounding connections',
  'Test the hot tub’s control system',
  'Confirm safe startup and stable operation',
];

const proEnsures = [
  'Correct breaker sizing',
  'Accurate load calculations',
  'Secure ground fault circuit interrupter installation',
  'Proper bonding and grounding',
  'Long-term electrical system stability',
];

const safety = [
  'Verified GFCI protection',
  'Correct separation of hot wires and neutral wire',
  'Secure ground wire connections',
  'Code-compliant conduit protection',
  'Safe breaker panel integration',
];



const faqs = [
  { q: 'How do I know if I need professional hot tub electrical installation?', a: 'If your spa requires a 240V circuit, GFCI protection, or breaker panel upgrades, professional installation is recommended.' },
  { q: 'Can I handle a hot tub electrical hook up myself?', a: 'No, and this is one we would talk you out of even if you are handy. A spa needs a dedicated GFCI-protected circuit and a disconnect placed within sight of the tub but set back from it, and the work has to be inspected. Water and 240 volts together is the exact combination those rules exist for.' },
  { q: 'How long does the installation take?', a: 'Most hot tub electrical wiring projects are completed within one day, depending on panel capacity and installation distance.' },
  { q: 'What safety measures do you follow during installation?', a: 'We follow NEC standards, install GFCI protection, verify proper grounding, confirm correct wire gauge, and test system performance.' },
  { q: 'Is hot tub electrical wiring worth it?', a: 'Yes. A hot tub pairs water with a heavy electrical load, so proper wiring is what keeps the people in it safe and the equipment running. Professional installation prevents electrical hazards, protects the heater, pump and controls, and keeps the spa operating reliably.' },
  { q: 'Will I need to upgrade my breaker panel for a hot tub?', a: 'In some cases, yes. If your existing breaker panel does not have enough capacity for a dedicated circuit, an upgrade may be required. We inspect your electrical system and explain your options before work begins.' },
];

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: 'Hot Tub Wiring',
  description: 'Hot tub and spa electrical wiring, including dedicated 240V circuits, GFCI protection, and code-compliant installation.',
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
    { '@type': 'ListItem', position: 4, name: 'Lighting', item: `${site.url}/services/lighting/` },
    { '@type': 'ListItem', position: 5, name: 'Outdoor Lighting', item: `${site.url}/services/outdoor-lighting/` },
    { '@type': 'ListItem', position: 6, name: 'Hot Tub Wiring', item: `${site.url}/services/hot-tub-wiring/` },
  ],
};
const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

export default function HotTubWiringPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <LocationHero
        title={`Hot Tub Wiring in ${site.serviceArea}`}
        image="/services/hottub-hero.webp"
        imageAlt="Hot tub on a backyard patio"
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
          { label: 'Electrical', href: '/services/electrical' },
          { label: 'Lighting', href: '/services/lighting' },
          { label: 'Outdoor Lighting', href: '/services/outdoor-lighting' },
          { label: 'Hot Tub Wiring' },
        ]}
      />

      {/* Intro + sidebar */}
      <section className="py-16">
        <MainWithSidebar stacked mascot couponTitle="Any Electrical Service">
          {/* One-format top section: local pros + emergency, one paragraph each */}
          <h2 className="section-title text-brand-700">
            Local Hot Tub Wiring Pros Who Know {site.serviceArea}
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Hot tub wiring across {site.serviceArea} usually means a dedicated 240-volt circuit with
            GFCI protection, a disconnect within sight of the tub but set back from it, and bonding
            around the spa. The panel decides how big the job gets: if it has no space or spare capacity
            for the spa breaker, that gets sorted first. So we start there, checking the panel against
            the manufacturer’s requirements and pricing the job before any conduit goes in. Most
            installs take one day from there, and the finished work has to be inspected.
          </p>

          <h2 className="mt-10 section-title text-brand-700">
            Professional Hot Tub Wiring
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Installing a hot tub adds comfort and value to your home, but only if the circuit
            feeding it is right. Safe, code-compliant hot tub wiring is what lets it operate
            properly and without risk.
          </p>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            From breaker panel upgrades to complete tub wiring, we manage the entire process, so
            one crew answers for every piece between the panel and the spa. That way your spa
            operates safely and consistently from the first fill, and efficiently too.
          </p>
        </MainWithSidebar>
      </section>

      {/* Band: Signs you need expert hot tub wiring (photo left) */}
      <section className="bg-hero-pink text-white">
        <div className="container-page grid items-center gap-8 py-14 lg:grid-cols-2 lg:py-16">
          <div
            className="aspect-[4/3] rounded-2xl bg-white/15 bg-cover bg-center lg:aspect-auto lg:min-h-[14rem] lg:self-stretch"
            style={{ backgroundImage: 'url(/services/hottub-signs.webp)' }}
            role="img"
            aria-label="Electrical breaker panel and wiring"
          />
          <div>
            <h2 className="section-title">
              Signs You Need Expert Hot Tub Wiring
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              Professional installation is strongly recommended in the following situations:
            </p>
            <ul className="mt-4 grid gap-1.5">
              {signs.map((s) => (
                <li key={s} className="flex gap-2 text-base font-medium">
                  <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-white" />
                  {s}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              Getting any of these wrong can damage the pumps, heaters, and control boards the
              circuit feeds. The bigger worry is the people in the water, because an improper
              installation raises the safety risk for everyone who uses the tub.
            </p>
          </div>
        </div>
      </section>

      {/* Band: Wiring process (photo right) */}
      <section className="bg-hero-pink text-white">
        <div className="container-page grid items-center gap-8 py-14 lg:grid-cols-2 lg:py-16">
          <div className="lg:order-1">
            <h2 className="section-title">
              Our Hot Tub Electrical Wiring Process
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              We follow a clear, step-by-step process to ensure safe and reliable hot tub wiring.
            </p>
            <ul className="mt-4 grid gap-1.5">
              {process.map((p) => (
                <li key={p} className="flex gap-2 text-base font-medium">
                  <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-white" />
                  {p}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              Because the tub sits outdoors, the outside parts of the job get as much care as the
              panel. We install the required disconnect within sight of the spa, as outlined by the
              National Electrical Code, and the Jacuzzi electrical wiring uses weather-rated fittings
              that protect the system from moisture and outdoor exposure year-round.
            </p>
          </div>
          <div
            className="aspect-[4/3] rounded-2xl bg-white/15 bg-cover bg-center lg:order-2 lg:aspect-auto lg:min-h-[14rem] lg:self-stretch"
            style={{ backgroundImage: 'url(/services/faucet-expect.webp)' }}
            role="img"
            aria-label="Electrician reviewing hot tub wiring requirements"
          />
        </div>
      </section>

      <ServiceReviews service="hot-tub-wiring" />

      {/* Orange call banner, right under the reviews and awards */}
      <section className="bg-hero-pink">
        <div className="container-page flex flex-col items-center gap-4 py-7 text-center text-white sm:flex-row sm:justify-between sm:text-left">
          <h2 className="font-display text-xl font-extrabold leading-tight sm:text-2xl">
            Wiring a new spa? Do it safely.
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
          <h2 className="section-title text-brand-700">DIY or Professional Wiring?</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Some homeowners consider handling hot tub electrical installation themselves. However, spa
            wiring involves modifications to the breaker panel, grounding procedures, and strict safety
            standards.
          </p>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            A mistake in any of those steps can cause equipment failure or serious injury, and with a
            hot tub the stakes are higher than usual because water and electricity meet in the same
            place. Careful installation is what keeps that combination safe, and professional hot tub
            wiring ensures:
          </p>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {proEnsures.map((p) => (
              <li key={p} className="flex items-start gap-2.5 text-[17px] leading-relaxed text-ink/75">
                <Icon name="check" className="mt-0.5 h-5 w-5 flex-shrink-0 text-pink-500" />
                {p}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            With those pieces handled by a licensed electrician, your home is protected and the spa
            circuit is far less likely to cause problems years down the line.
          </p>

          {/* Safety benefits */}
          <h2 className="mt-12 section-title text-brand-700">Safety Benefits of Hot Tub Wiring</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Water increases electrical risk, and a hot tub puts the two side by side, so the
            quality of the installation matters: done properly, it reduces that risk
            significantly. Professional service provides:
          </p>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {safety.map((s) => (
              <li key={s} className="flex items-start gap-2.5 text-[17px] leading-relaxed text-ink/75">
                <Icon name="check" className="mt-0.5 h-5 w-5 flex-shrink-0 text-pink-500" />
                {s}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Each of those checks closes off a way for current to reach the water, so safe tub wiring
            prevents dangerous situations before they occur.
          </p>

          {/* Why us */}
          <h2 className="mt-12 section-title text-brand-700">Why Choose {site.name} for Hot Tub Wiring</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            A hot tub puts water right next to a heavy electrical load, so we treat every
            install as safety work. Our licensed electricians check your panel first, then
            wire a dedicated GFCI circuit to NEC code.
          </p>

        </div>
      </section>

      <ServicePhotoBand />

      <section className="py-14">
        <div className="container-page max-w-4xl">
          {/* FAQ */}
          <h2 className="mt-12 section-title text-brand-700">Hot Tub Wiring FAQs</h2>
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
            <h2 className="text-2xl font-extrabold sm:text-3xl">Schedule Hot Tub Wiring Today</h2>
            <p className="mx-auto mt-3 max-w-xl text-[15px] leading-relaxed text-brand-100">
              If you are adding a spa, {site.name} provides professional hot tub wiring across {site.serviceArea},
              so call now or request an estimate and we will start with a look at your panel.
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

      <ServiceSections service="hot-tub-wiring">
        {/* Hot tub wiring by neighborhood — links DOWN to location pages */}
        <section className="py-16">
          <div className="container-page max-w-4xl">
            <h2 className="section-title text-brand-700">Hot tub wiring by neighborhood</h2>
            <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
              We wire hot tubs and spas across {site.serviceArea}:{' '}
              {locations.filter((l) => hotTubWiringCopy[l.slug]).length} neighborhoods and counting.
              Find yours below for local detail on the homes and panels in your area.
            </p>
            <NeighborhoodLinks copy={hotTubWiringCopy} basePath="/services/hot-tub-wiring" linkPrefix="Hot tub wiring" />
          </div>
        </section>
      </ServiceSections>
    </>
  );
}
