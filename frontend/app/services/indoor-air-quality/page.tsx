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
import { indoorAirQualityCopy } from '@/content/location-copy/indoor-air-quality';
import { withSocial } from '@/lib/seo';

export const metadata: Metadata = withSocial({
  title: 'Indoor Air Quality',
  description: `Indoor air quality services across ${site.serviceArea} from ${site.name}: air testing, whole-home filtration, purifiers, and humidifiers for cleaner, healthier air. Upfront pricing.`,
  alternates: { canonical: '/services/indoor-air-quality' },
});

const concerns = [
  { title: 'Germs & Infectious Agents', text: 'Bacteria and viruses can sneak into your home and make you sick even when you take precautions, and once inside they ride the air from room to room. An air filtration system catches that air and helps eliminate harmful germs like mold and viruses.' },
  { title: 'Chemical Gases & Odors', text: 'Fumes from chemical cleaners, building materials, or damaged gas lines can be dangerous to your health, especially in excessive amounts.' },
  { title: 'Dust Particles & Allergens', text: 'Dust and allergens make home life uncomfortable and are often why allergies and asthma feel worse indoors, especially for those with respiratory issues.' },
];

const benefits = [
  { lead: 'Fewer allergens', text: 'a good filtration system reduces dust, pet dander, and pollen, easing itchy skin, watery eyes, and respiratory irritation.' },
  { lead: 'Less mold and mildew', text: 'controlling moisture levels helps prevent the mold growth that thrives in high humidity.' },
  { lead: 'Improved health', text: 'cleaner air can reduce the headaches, coughing, and fatigue that poor air quality contributes to.' },
  { lead: 'Lower energy costs', text: 'a cleaner HVAC system does not have to work as hard, which can lower utility bills.' },
  { lead: 'Longer HVAC lifespan', text: 'less dust and debris means less strain on your system and fewer breakdowns.' },
];

const filtration = [
  'Reduced dust, mold, germs, and overall air pollution',
  'Improved air quality for allergies and asthma',
  'Lower humidity levels for more indoor comfort',
  'Elimination of bad indoor odors',
  'Elimination of airborne bacteria and germs',
  'Elimination of pet dander',
];


const faqs = [
  { q: 'What are the signs of poor indoor air quality?', a: 'Common signs include frequent allergy or asthma flare-ups, stale or stuffy air, lingering odors, excessive dust on surfaces, and humidity problems like dry skin in winter or condensation and mold in summer.' },
  { q: 'What are indoor air quality services, and why are they important?', a: 'IAQ services combine air testing with solutions like filtration, purifiers, humidifiers, dehumidifiers, and ventilation to reduce contaminants. They matter because most of us spend the majority of our time indoors, where pollutants can concentrate.' },
  { q: 'What types of indoor air pollutants can affect my home?', a: 'Dust, pollen, pet dander, mold spores, bacteria and viruses, chemical fumes (VOCs) from cleaners and building materials, and both excess and low humidity can all affect your air.' },
  { q: 'Can poor air quality affect my HVAC system?', a: 'Yes. A buildup of dust and debris strains your equipment, reduces efficiency, and leads to more breakdowns, so cleaner air helps your HVAC system last longer too.' },
  { q: 'How often should I replace air filters?', a: 'ENERGY STAR advises checking the filter monthly during heavy heating and cooling months and changing it every three months at a minimum. In practice a standard 1-inch filter wants changing every one to three months, sooner with pets or allergies, while a thicker media filter can run several months.' },
];

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: 'Indoor Air Quality',
  description: 'Air quality testing, whole-home filtration, purifiers, and humidifiers.',
  provider: { '@type': 'Organization', name: site.name, telephone: site.primaryPhone.number },
  areaServed: site.serviceArea,
};
const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: site.url },
    { '@type': 'ListItem', position: 2, name: 'Services', item: `${site.url}/services/` },
    { '@type': 'ListItem', position: 3, name: 'Heating', item: `${site.url}/services/heating/` },
    { '@type': 'ListItem', position: 4, name: 'Indoor Air Quality', item: `${site.url}/services/indoor-air-quality/` },
  ],
};
const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

export default function IndoorAirQualityPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <LocationHero
        title={`Indoor Air Quality Services in ${site.serviceArea}`}
        image="/services/iaq-hero.webp"
        imageAlt="Clean, comfortable home interior"
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
          { label: 'Heating', href: '/services/heating' },
          { label: 'Indoor Air Quality' },
        ]}
      />

      {/* Intro + sidebar */}
      <section className="py-16">
        <MainWithSidebar mascot couponTitle="Furnace Tune-Up">
          {/* One-format top section: local pros + emergency, one paragraph each */}
          <h2 className="section-title text-brand-700">
            Local Indoor Air Quality Pros Who Know {site.serviceArea}
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Indoor air quality work across {site.serviceArea} usually comes down to dust,
            humidity and allergens moving through the same ducts as your heat and air
            conditioning. In winter that often means dry air, and in summer damp basements and
            the mold that follows. Because the problem changes with the season and the house, we
            match filtration, purifiers, humidifiers or dehumidifiers to what the home actually
            has rather than to a set package. Sometimes the fix is as small as a better filter,
            checked monthly in heavy heating and cooling months as ENERGY STAR advises. If that is
            the answer, we tell you before quoting any equipment.
          </p>

          <h2 className="mt-10 section-title text-brand-700">
            Expert Indoor Air Quality Services
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            We take air quality seriously, and it shows in how each job is done. {site.name} is
            known for being thorough, reliable, and easy to work with, and we do not take
            shortcuts to finish sooner. Our team follows a careful process, using high-quality
            materials and proven methods so the result holds up for the long term.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {concerns.map((c) => (
              <div key={c.title} className="flex flex-col overflow-hidden rounded-2xl bg-pink-500 text-center shadow-card">
                <h3 className="flex min-h-[4.5rem] items-center justify-center bg-brand-700 px-4 py-4 font-display text-sm font-extrabold uppercase leading-snug text-white">
                  {c.title}
                </h3>
                <p className="flex-1 px-5 py-5 text-sm leading-relaxed text-white">{c.text}</p>
              </div>
            ))}
          </div>
        </MainWithSidebar>
      </section>

      {/* Band: How better IAQ benefits your home (photo left) */}
      <section className="bg-hero-pink text-white">
        <div className="container-page grid items-center gap-8 py-14 lg:grid-cols-2 lg:py-16">
          <div
            className="aspect-[4/3] rounded-2xl bg-white/15 bg-cover bg-center lg:aspect-auto lg:min-h-[14rem] lg:self-stretch"
            style={{ backgroundImage: 'url(/services/iaq-benefits.webp)' }}
            role="img"
            aria-label="Family enjoying a comfortable home"
          />
          <div>
            <h2 className="section-title">
              How Better Air Quality Benefits Your Home
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              Indoor air pollution can cause everything from allergy symptoms to higher energy bills.
              Investing in IAQ services improves your home in several ways:
            </p>
            <ul className="mt-4 space-y-2">
              {benefits.map((b) => (
                <li key={b.lead} className="flex gap-2.5 text-base leading-relaxed text-white/90">
                  <span className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-white" />
                  <span>
                    <span className="font-bold text-white">{b.lead}:</span> {b.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Band: Whole-home filtration (photo right) */}
      <section className="bg-hero-pink text-white">
        <div className="container-page grid items-center gap-8 py-14 lg:grid-cols-2 lg:py-16">
          <div className="lg:order-1">
            <h2 className="section-title">
              Whole-Home Air Filtration
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              More pollutants infiltrate our homes than most of us realize, and a portable unit can
              only clean the room it sits in. A high-quality whole-home air purifier works through
              the ductwork instead, which keeps your family safer and your home healthier:
            </p>
            <ul className="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-2">
              {filtration.map((f) => (
                <li key={f} className="flex gap-3 text-base font-medium leading-snug">
                  <span className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-white" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <div
            className="aspect-[4/3] rounded-2xl bg-white/15 bg-cover bg-center lg:order-2 lg:aspect-auto lg:min-h-[14rem] lg:self-stretch"
            style={{ backgroundImage: 'url(/services/furnace-filters.webp)' }}
            role="img"
            aria-label="Whole-home air filter"
          />
        </div>
      </section>

      <ServiceReviews service="indoor-air-quality" />

      {/* Orange call banner, right under the reviews and awards */}
      <section className="bg-hero-pink">
        <div className="container-page flex flex-col items-center gap-4 py-7 text-center text-white sm:flex-row sm:justify-between sm:text-left">
          <h2 className="font-display text-xl font-extrabold leading-tight sm:text-2xl">
            Worried about your air quality in {site.serviceArea}?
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
          <h2 className="section-title text-brand-700">Start With a Home Air Quality Inspection</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Treating indoor air pollution is not as simple as buying the first product on the shelf.
            There is a science to finding the right purifier, and it starts with testing your indoor
            air to pinpoint the exact cause. Our specialists use the latest IAQ technology to find what
            is contaminating your air, then provide a customized solution. We are licensed to install
            your new air filtration system, so you can start enjoying cleaner air quickly.
          </p>

          {/* Filter changes */}
          <h2 className="mt-12 section-title text-brand-700">When to Change Your Air Filter</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Your air filters should be changed regularly to keep your HVAC system performing and energy
            use down. ENERGY STAR advises checking the filter monthly through the heavy heating and
            cooling months and changing it every three months at a minimum. In practice a standard
            1-inch filter wants changing every one to three months, sooner with pets or allergies, while
            a thicker media filter can run several months. It is the cheapest thing you can do to
            protect airflow, hold down running costs, and keep the air in the house clean.
          </p>

          {/* Humidifiers */}
          <h2 className="mt-12 section-title text-brand-700">Whole-Home Humidifiers</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Humidity has a large effect on your indoor air quality. When it runs low, the dry
            air leads to dry skin, aggravated respiratory conditions and a higher risk of colds
            and flu, and over time it can even damage wood furniture and your home’s structure.
          </p>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Our whole-home humidifiers integrate with your existing HVAC system to maintain optimal
            humidity throughout your home, not just one room. Set your desired level and the system
            takes care of the rest, with minimal maintenance.
          </p>

          {/* Why us */}
          <h2 className="mt-12 section-title text-brand-700">Why Choose {site.name} for Indoor Air Quality</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Allergens, humidity and poor airflow each need a different fix, so we find out which
            one you have before recommending equipment. Since we also handle heating, cooling,
            plumbing and electrical, one team can fix whatever is causing it.
          </p>

        </div>
      </section>

      <ServicePhotoBand />

      <section className="py-14">
        <div className="container-page max-w-4xl">
          {/* FAQ */}
          <h2 className="mt-12 section-title text-brand-700">Indoor Air Quality FAQs</h2>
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
              Schedule Your Air Quality Testing Today
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-[17px] leading-relaxed text-brand-100">
              Indoor air problems won’t clear up on their own, so the first step is finding out
              what is in the air. Our IAQ specialists test it and recommend the best solution
              for what they find, and you can start enjoying a new purifier, humidifier, or
              dehumidifier right away. Call now or request an estimate.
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

      <ServiceSections service="indoor-air-quality">
        {/* Indoor air quality by neighborhood — links DOWN to location pages */}
        <section className="py-16">
          <div className="container-page max-w-4xl">
            <h2 className="section-title text-brand-700">Indoor air quality by neighborhood</h2>
            <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
              We test air and install filtration, purifiers, and humidifiers across {site.serviceArea},{' '}
              {locations.filter((l) => indoorAirQualityCopy[l.slug]).length} neighborhoods and counting.
              Find yours below for local detail on the homes and climate in your area.
            </p>
            <NeighborhoodLinks copy={indoorAirQualityCopy} basePath="/services/indoor-air-quality" linkPrefix="Indoor air quality" />
          </div>
        </section>
      </ServiceSections>
    </>
  );
}
