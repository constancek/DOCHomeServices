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
import { acInstallationCopy } from '@/content/location-copy/ac-installation-replacement';
import { withSocial } from '@/lib/seo';

export const metadata: Metadata = withSocial({
  title: 'AC Installation & Replacement',
  description: `AC installation and replacement across ${site.serviceArea} from ${site.name}: properly sized, energy-efficient systems with estimates and financing. Reliable cooling from day one.`,
  alternates: { canonical: '/services/ac-installation-replacement' },
});

const signs = [
  'Uneven temperatures from room to room',
  'Reduced cooling during hot weather',
  'Higher energy bills over time',
  'Increased humidity or poor comfort indoors',
  'An aging system that no longer performs consistently',
];

const services = [
  'New AC installation for new homes or home additions',
  'Replacement of existing air conditioning systems',
  'System sizing based on home layout and cooling needs',
  'Installation of energy-efficient AC units',
  'Testing to confirm proper airflow and operation',
];

const benefits = [
  'More consistent cooling throughout the home',
  'Improved energy efficiency',
  'Lower monthly energy bills',
  'Better airflow and indoor air quality',
  'Quieter system operation',
  'Reduced risk of unexpected breakdowns',
];

const choosing = [
  'Home size and layout',
  'Energy efficiency goals',
  'Existing ductwork and equipment',
  'Cooling preferences and comfort needs',
  'Heat pump options when appropriate',
];

const costFactors = [
  'Home size and cooling capacity needed',
  'Type of air conditioning system',
  'Energy efficiency features',
  'Ductwork or electrical updates',
  'Replacement versus new installation',
];


const faqs = [
  { q: 'How long does AC installation take?', a: 'A standard system replacement usually takes most of a day, roughly 4–8 hours. New installations that involve ductwork or electrical upgrades take longer, and we will give you a clear time estimate up front.' },
  { q: 'How often should AC systems be replaced?', a: 'Most air conditioners last about 12 to 15 years, but age is only part of the picture. It is worth replacing sooner if your unit uses old R-22 refrigerant, needs frequent repairs, or is driving up your energy bills.' },
  { q: 'Will a new air conditioner lower energy bills?', a: 'Usually, yes. Modern high-efficiency systems use significantly less energy than older units, so a properly sized replacement often pays back part of its cost in lower monthly bills.' },
  { q: 'Are heat pumps a good option for my home?', a: 'Often, yes. A heat pump cools in summer and heats in winter efficiently, and it can pair with a furnace for the coldest days. We help you decide based on your home and goals.' },
  { q: 'Do you offer estimates for AC installation?', a: 'Yes. We provide estimates and clear recommendations so you understand your options before moving forward.' },
];

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: 'AC Installation & Replacement',
  description: 'Air conditioning installation and replacement with proper sizing and testing.',
  provider: { '@type': 'Organization', name: site.name, telephone: site.primaryPhone.number },
  areaServed: site.serviceArea,
};
const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: site.url },
    { '@type': 'ListItem', position: 2, name: 'Services', item: `${site.url}/services/` },
    { '@type': 'ListItem', position: 3, name: 'Air Conditioning', item: `${site.url}/services/air-conditioning/` },
    { '@type': 'ListItem', position: 4, name: 'AC Installation & Replacement', item: `${site.url}/services/ac-installation-replacement/` },
  ],
};
const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

export default function ACInstallationPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <LocationHero
        title={`AC Installation & Replacement in ${site.serviceArea}`}
        image="/services/ac-install-hero.webp"
        imageAlt="New air conditioning system installed at a home"
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
          { label: 'Air Conditioning', href: '/services/air-conditioning' },
          { label: 'AC Installation & Replacement' },
        ]}
      />

      {/* Intro + sidebar */}
      <section className="py-16">
        <MainWithSidebar stacked mascot couponTitle="Happy House Cooling Checkup">
          {/* One-format top section: local pros + emergency, one paragraph each */}
          <h2 className="section-title text-brand-700">
            Local AC Installation Pros Who Know {site.serviceArea}
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            AC installation across {site.serviceArea} usually comes down to matching a new
            system to the home’s layout and cooling load. That match gets tested every summer,
            because NWS Wilmington counts about 21 days a year at 90°F or higher, and an
            undersized unit shows quickly on those afternoons. An older unit on R-22 refrigerant
            is a strong case for replacement, and the same look at the house that sizes the new
            system also shows whether the home needs ductwork or electrical updates before the
            equipment goes in. Inside Cincinnati city limits, a new or replacement air conditioner
            also needs a mechanical permit from the Department of Buildings &amp; Inspections.
            All of that goes into one price, and you approve it before installation begins.
          </p>

          <h2 className="mt-10 section-title text-brand-700">
            AC Installation & Replacement
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            If your air conditioner no longer keeps your home comfortable, it may be time for a new
            system. {site.name} provides professional AC installation and replacement for homeowners
            across {site.serviceArea}.
          </p>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            A new system improves comfort, reduces energy use and cools more reliably. That
            holds for a new home and for the replacement of an older unit alike, and in both
            cases the quality of the installation has a large effect on how well the system
            performs over the years.
          </p>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            As part of our complete air conditioning services, our team installs cooling systems
            designed to meet your home’s needs and support consistent comfort season after season.
          </p>
        </MainWithSidebar>
      </section>

      {/* Band: Signs it may be time to replace (photo left) */}
      <section className="bg-hero-pink text-white">
        <div className="container-page grid items-center gap-8 py-14 lg:grid-cols-2 lg:py-16">
          <div
            className="aspect-[4/3] rounded-2xl bg-white/15 bg-cover bg-center lg:aspect-auto lg:min-h-[14rem] lg:self-stretch"
            style={{ backgroundImage: 'url(/services/ac-installation-replacement.webp)' }}
            role="img"
            aria-label="Technician working on an air conditioner"
          />
          <div>
            <h2 className="section-title">
              Signs It May Be Time to Replace Your Air Conditioner
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              Air conditioning systems change as they age, and those changes usually show up
              during normal use, in how well the house stays comfortable. Common signs an AC
              system may be nearing the end of its lifespan include:
            </p>
            <ul className="mt-4 space-y-1.5">
              {signs.map((s) => (
                <li key={s} className="flex gap-2 text-base font-medium">
                  <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-white" />
                  {s}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              Each of these shows up in everyday use, so you can spot them well before a
              breakdown forces the decision.
            </p>
          </div>
        </div>
      </section>

      {/* Band: What to expect (photo right) */}
      <section className="bg-hero-pink text-white">
        <div className="container-page grid items-center gap-8 py-14 lg:grid-cols-2 lg:py-16">
          <div className="lg:order-1">
            <h2 className="section-title">
              What to Expect During AC Installation
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              Knowing what to expect makes the process feel more straightforward. During AC
              installation or replacement, technicians begin by reviewing your home and existing
              cooling system to understand layout, airflow, and cooling needs.
            </p>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              Based on that evaluation, the team recommends the proper system size and configuration.
              If the project involves replacement, technicians remove the old equipment safely before
              installing the new unit, with secure connections and careful setup.
            </p>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              Once installation is complete, the system is tested to confirm airflow, cooling
              performance, and safe operation, so it is ready to deliver reliable comfort from day
              one.
            </p>
          </div>
          <div
            className="aspect-[4/3] rounded-2xl bg-white/15 bg-cover bg-center lg:order-2 lg:aspect-auto lg:min-h-[14rem] lg:self-stretch"
            style={{ backgroundImage: 'url(/services/faucet-expect.webp)' }}
            role="img"
            aria-label="Technician discussing AC installation with a homeowner"
          />
        </div>
      </section>

      <ServiceReviews service="ac-installation-replacement" />

      {/* Orange call banner, right under the reviews and awards */}
      <section className="bg-hero-pink">
        <div className="container-page flex flex-col items-center gap-4 py-7 text-center text-white sm:flex-row sm:justify-between sm:text-left">
          <h2 className="font-display text-xl font-extrabold leading-tight sm:text-2xl">
            Need a new AC system in {site.serviceArea}?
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
          <h2 className="section-title text-brand-700">Professional AC Installation & Replacement</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Installing a new air conditioning system is an important investment, and the quality of
            the installation affects how efficiently the system runs and how well it cools your home.
            Our complete installation and replacement service covers both new homes and existing
            systems, including:
          </p>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {services.map((s) => (
              <li key={s} className="flex items-start gap-2.5 text-[17px] leading-relaxed text-ink/75">
                <Icon name="check" className="mt-0.5 h-5 w-5 flex-shrink-0 text-pink-500" />
                {s}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Professional installation helps ensure the system operates correctly from the start and
            continues to perform as expected.
          </p>

          {/* Benefits */}
          <h2 className="mt-12 section-title text-brand-700">Benefits of Installing a New AC System</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            A new air conditioning system offers several benefits for homeowners, including:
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
            Modern cooling systems are designed to deliver reliable comfort while using less energy
            than older units.
          </p>

          {/* Choosing */}
          <h2 className="mt-12 section-title text-brand-700">Choosing the Right AC System for Your Home</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Selecting the right system involves more than choosing a brand. Size, efficiency ratings,
            and compatibility with your existing equipment all affect performance. We help homeowners
            choose based on:
          </p>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {choosing.map((c) => (
              <li key={c} className="flex items-start gap-2.5 text-[17px] leading-relaxed text-ink/75">
                <Icon name="check" className="mt-0.5 h-5 w-5 flex-shrink-0 text-pink-500" />
                {c}
              </li>
            ))}
          </ul>

          {/* Repair vs replace */}
          <h2 className="mt-12 section-title text-brand-700">Repair vs. Replace</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            When a system shows signs of decline, the next step is deciding whether repair or
            replacement makes more sense. Repair may be appropriate when the system is newer, the issue
            is isolated, and overall performance is still reliable. Replacement is often the better
            option when repairs become frequent, efficiency keeps dropping, or performance no longer
            meets your home’s needs, in which case a new system provides more reliable cooling and
            fewer ongoing repair concerns.
          </p>

          {/* Cost */}
          <h2 className="mt-12 section-title text-brand-700">What Affects the Cost of AC Installation?</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Installation costs vary based on the home and system requirements, since no two homes have the
            same cooling needs. Factors that influence cost include:
          </p>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {costFactors.map((c) => (
              <li key={c} className="flex items-start gap-2.5 text-[17px] leading-relaxed text-ink/75">
                <Icon name="check" className="mt-0.5 h-5 w-5 flex-shrink-0 text-pink-500" />
                {c}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            {site.name} provides estimates and clear recommendations to help you understand your
            options before moving forward.
          </p>

          {/* Financing */}
          <h2 className="mt-12 section-title text-brand-700">Flexible Financing Options</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Installing a new air conditioning system is a major investment, and flexible financing can
            make it more manageable. {site.name} offers financing that lets you spread the cost of an
            energy-efficient upgrade over time. Our team reviews the options and helps find a payment
            plan that fits your budget.
          </p>

          {/* Why us */}
          <h2 className="mt-12 section-title text-brand-700">Why Choose {site.name} for AC Installation</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            A new AC cools evenly when it fits the house, so we size the system to your home before
            we quote it. That sizing sets the upfront price {site.name} gives you to approve, and
            once the new system is in, we test the install before we leave.
          </p>

        </div>
      </section>

      <ServicePhotoBand />

      <section className="py-14">
        <div className="container-page max-w-4xl">
          {/* FAQ */}
          <h2 className="mt-12 section-title text-brand-700">AC Installation FAQs</h2>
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
              Schedule Your AC Installation Today
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-[15px] leading-relaxed text-brand-100">
              If your current system no longer meets your cooling needs, we can help with an
              estimate, proper sizing and financing options. Call now or request your estimate.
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

      <ServiceSections service="ac-installation-replacement">
        {/* AC installation by neighborhood — links DOWN to location pages */}
        <section className="py-16">
          <div className="container-page max-w-4xl">
            <h2 className="section-title text-brand-700">AC installation & replacement by neighborhood</h2>
            <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
              We install and replace air conditioning across {site.serviceArea},{' '}
              {locations.filter((l) => acInstallationCopy[l.slug]).length} neighborhoods and counting. For
              local detail on sizing and the systems that fit homes in your area, find yours below.
            </p>
            <NeighborhoodLinks copy={acInstallationCopy} basePath="/services/ac-installation-replacement" linkPrefix="AC installation" />
          </div>
        </section>
      </ServiceSections>
    </>
  );
}
