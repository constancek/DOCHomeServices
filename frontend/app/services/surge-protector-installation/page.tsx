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
import { surgeProtectorCopy } from '@/content/location-copy/surge-protector-installation';
import { withSocial } from '@/lib/seo';

export const metadata: Metadata = withSocial({
  title: 'Whole-Home Surge Protector Installation',
  description: `Whole-home surge protector installation across ${site.serviceArea} from ${site.name}: panel-level protection for appliances, HVAC, and electronics. Licensed electricians, financing available.`,
  alternates: { canonical: '/services/surge-protector-installation' },
});

const signs = [
  'Flickering or dimming lights',
  'Electronics that stop working unexpectedly',
  'Breakers tripping without a clear cause',
  'Recently installed HVAC systems or air conditioners',
  'Multiple smart home devices throughout the house',
  'Storm-related electrical concerns',
];

const process = [
  { lead: 'Electrical Panel Inspection', text: 'We evaluate your panel to confirm compatibility and determine proper placement of the surge protection device.' },
  { lead: 'System Review', text: 'We assess the major appliances, HVAC systems, and electronics that could be affected by excess voltage.' },
  { lead: 'Professional Installation', text: 'Our electricians complete the surge protection installation to local code and manufacturer guidelines.' },
  { lead: 'Testing & Verification', text: 'We test the system to ensure the surge protector is functioning properly and securely connected.' },
];

const benefits = [
  'Protecting appliances and electronics from electrical surges',
  'Shielding HVAC systems and air conditioners from excess voltage',
  'Reducing the risk of fire related to power spikes',
  'Extending the lifespan of connected equipment',
  'Supporting smart home systems and advanced electronics',
  'Providing peace of mind during lightning storms',
];



const faqs = [
  { q: 'What is a whole-home surge protector?', a: 'It is a device installed at your electrical panel that diverts excess voltage safely into the ground before it reaches your circuits, appliances, and connected equipment.' },
  { q: 'Will a whole-home surge protector cover all my electronics?', a: 'Not entirely, and we would rather say so than oversell it. A panel-level device is at its best against surges arriving on the service: utility switching and nearby lightning activity, the events that take out several appliances at once. It does less about a transient created downstream by a compressor or motor starting on the same branch circuit, and nothing at all about a surge coming in on a coax or ethernet line. Point-of-use protection on the sensitive equipment is a genuine second layer rather than an add-on.' },
  { q: 'Do I still need power strips with surge protection?', a: 'Yes, they still earn their place. Whole-home protection handles the large surges at the source, and plug-in power strips add point-of-use protection for sensitive electronics, so the two work well together as layers.' },
  { q: 'Will surge protection increase the value of my home?', a: 'It can be an attractive feature for buyers and it protects valuable systems, but its main benefit is preventing the costly damage a surge can cause.' },
  { q: 'Can I install a surge protector myself?', a: 'No. A whole-home surge protector wires directly into your electrical panel and should be installed by a licensed electrician for safety and to meet code.' },
];

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: 'Whole-Home Surge Protector Installation',
  description: 'Panel-level whole-home surge protection installation.',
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
    { '@type': 'ListItem', position: 4, name: 'Whole-Home Surge Protector Installation', item: `${site.url}/services/surge-protector-installation/` },
  ],
};
const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

export default function SurgeProtectorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <LocationHero
        title={`Whole-Home Surge Protector Installation in ${site.serviceArea}`}
        image="/services/surge-hero.webp"
        imageAlt="Electrical panel with surge protection"
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
          { label: 'Electrical', href: '/services/electrical' },
          { label: 'Surge Protector Installation' },
        ]}
      />

      {/* Intro + sidebar */}
      <section className="py-16">
        <MainWithSidebar stacked mascot couponTitle="Any Electrical Service">
          {/* One-format top section: local pros + emergency, one paragraph each */}
          <h2 className="section-title text-brand-700">
            Local Surge Protector Installation Pros Who Know {site.serviceArea}
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Surge protector installation across {site.serviceArea} usually means one device at the
            electrical panel. It sends surges arriving on the service to ground before they reach the
            furnace, the AC or the fridge, and works best against utility switching and nearby
            lightning. It does less about spikes made inside the house when a motor starts, and nothing
            about surges on a coax or ethernet line, so plug-in strips still belong at the TV. Since the
            device has to fit in your panel, we check the panel for space first, then quote the install
            up front.
          </p>

          <h2 className="mt-10 section-title text-brand-700">
            Whole-Home Surge Protector Installation
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Power surges can happen at any time. Lightning strikes, grid fluctuations, and large
            appliances cycling on and off can send excess voltage through your home’s electrical
            system, and that sudden spike can damage electronics, HVAC systems, air conditioners, and
            smart home devices in seconds.
          </p>
        </MainWithSidebar>
      </section>

      {/* Band: Signs you need surge protection (photo left) */}
      <section className="bg-hero-pink text-white">
        <div className="container-page grid items-center gap-8 py-14 lg:grid-cols-2 lg:py-16">
          <div
            className="aspect-[4/3] rounded-2xl bg-white/15 bg-cover bg-center lg:aspect-auto lg:min-h-[14rem] lg:self-stretch"
            style={{ backgroundImage: 'url(/services/surge-protector-installation.webp)' }}
            role="img"
            aria-label="Electrical panel"
          />
          <div>
            <h2 className="section-title">
              Signs You Need Whole-House Surge Protection
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              Many electrical surges are small and frequent, not just dramatic lightning strikes. Over
              time, repeated surges can weaken or destroy sensitive electronics and major systems. You
              may benefit from whole-home surge protection if you notice:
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
              If your home depends on modern electronics and connected systems, comprehensive
              protection at the electrical panel is one of the most effective ways to prevent damage.
            </p>
          </div>
        </div>
      </section>

      {/* Band: Our installation process (photo right) */}
      <section className="bg-hero-pink text-white">
        <div className="container-page grid items-center gap-8 py-14 lg:grid-cols-2 lg:py-16">
          <div className="lg:order-1">
            <h2 className="section-title">
              Our Surge Protector Installation Process
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              A whole-house surge protector connects directly to your electrical panel. It is not a
              plug-in solution, and it must be installed correctly to protect your entire system:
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
              Once those steps are done, the protection sits at the one point every circuit shares, so
              it stops electrical surges before they can spread through your home.
            </p>
          </div>
          <div
            className="aspect-[4/3] rounded-2xl bg-white/15 bg-cover bg-center lg:order-2 lg:aspect-auto lg:min-h-[14rem] lg:self-stretch"
            style={{ backgroundImage: 'url(/services/faucet-expect.webp)' }}
            role="img"
            aria-label="Electrician reviewing surge protection with a homeowner"
          />
        </div>
      </section>

      <ServiceReviews service="surge-protector-installation" />

      {/* Orange call banner, right under the reviews and awards */}
      <section className="bg-hero-pink">
        <div className="container-page flex flex-col items-center gap-4 py-7 text-center text-white sm:flex-row sm:justify-between sm:text-left">
          <h2 className="font-display text-xl font-extrabold leading-tight sm:text-2xl">
            Protect your home from power surges in {site.serviceArea}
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
          <h2 className="section-title text-brand-700">Benefits of Surge Protection</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Whole-home surge protectors provide comprehensive protection for your home’s electrical
            system. Benefits include:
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
            Surge protection is especially important in homes with multiple electronics and sensitive
            equipment, and installing a whole-home surge protector helps prevent damage before it occurs.
          </p>

          {/* Defend */}
          <h2 className="mt-12 section-title text-brand-700">Defend Your Home Against Power Surges</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Your electrical panel distributes power throughout your home. When a surge protection
            device is installed at this central point, it intercepts excess voltage before it reaches
            your branch circuits.
          </p>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Instead of relying only on outlet surge protectors, whole-home surge protection
            works at the source, so everything connected to your system is covered, from kitchen
            appliances to air conditioners. That reach is what makes professional surge
            protection a smart investment against both lightning and everyday voltage
            fluctuations.
          </p>

          {/* Financing */}
          <h2 className="mt-12 section-title text-brand-700">Financing a Whole-Home Surge Protector</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            The cost depends on how your electrical panel is configured and what the
            installation requires, so our team reviews your panel and options before giving a
            price. {site.name} offers financing for qualifying homeowners to make installation
            more manageable, which means you do not have to wait until a surge causes costly
            damage before putting protection in place.
          </p>

          {/* Why us */}
          <h2 className="mt-12 section-title text-brand-700">Why Choose {site.name} for Surge Protection</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            A panel-level device stops the big surges arriving on the service, but it does not
            cover everything, and we say so up front. Because it guards the service rather than
            each outlet, plug-in strips on sensitive electronics are still a worthwhile second
            layer.
          </p>

        </div>
      </section>

      <ServicePhotoBand />

      <section className="py-14">
        <div className="container-page max-w-4xl">
          {/* FAQ */}
          <h2 className="mt-12 section-title text-brand-700">Surge Protection FAQs</h2>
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
              Schedule Whole-Home Surge Protection Today
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-[17px] leading-relaxed text-brand-100">
              Protect your home from electrical surges and excess voltage before they cause costly
              damage. Call now or request an estimate.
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

      <ServiceSections service="surge-protector-installation">
        {/* Surge protection by neighborhood — links DOWN to location pages */}
        <section className="py-16">
          <div className="container-page max-w-4xl">
            <h2 className="section-title text-brand-700">Whole-home surge protection by neighborhood</h2>
            <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
              We install whole-home surge protectors across {site.serviceArea}:{' '}
              {locations.filter((l) => surgeProtectorCopy[l.slug]).length} neighborhoods and counting.
              Find yours below for local detail on the homes and electrical systems in your area.
            </p>
            <NeighborhoodLinks copy={surgeProtectorCopy} basePath="/services/surge-protector-installation" linkPrefix="Surge protection" />
          </div>
        </section>
      </ServiceSections>
    </>
  );
}
