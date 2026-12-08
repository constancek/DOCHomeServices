import type { Metadata } from 'next';
import Link from 'next/link';
import Icon from '@/components/Icon';
import NeighborhoodLinks from '@/components/NeighborhoodLinks';
import LocationHero from '@/components/LocationHero';
import { ServicePhotoBand, ServiceReviews, ServiceSections } from '@/components/PageSections';
import MainWithSidebar from '@/components/Sidebar';
import Accordion from '@/components/Accordion';
import { locations } from '@/content/locations';
import { basementLightingCopy } from '@/content/location-copy/basement-lighting';
import { site } from '@/content/site';
import { withSocial } from '@/lib/seo';

export const metadata: Metadata = withSocial({
  title: 'Basement Lighting Installation',
  description: `Basement lighting installation across ${site.serviceArea} from ${site.name}: recessed and LED basement lighting installed by licensed electricians to brighten finished and unfinished spaces.`,
  alternates: { canonical: '/services/basement-lighting' },
});

const signs = [
  'Dark corners or uneven lighting',
  'Outdated lighting fixtures with limited brightness',
  'Flickering lights or unreliable switches',
  'A finished basement that still feels dim',
  'Spaces used as home offices, gyms, or entertainment areas that need stronger illumination',
  'Older fixtures that use inefficient bulbs',
];

const process = [
  'Evaluating the basement layout and ceiling height',
  'Recommending light fixture placement',
  'Planning safe wiring and electrical connections',
  'Installing recessed lighting, LED fixtures, or additional lights',
  'Testing brightness levels and system performance',
  'Confirming the installation meets electrical safety codes',
];

const layouts = [
  'Recessed lighting across the ceiling for even brightness',
  'Accent lighting around entertainment or media areas',
  'Task lighting for desks, hobby areas, or workbenches',
  'LED lighting along shelving or walls for added visibility',
];

const proBenefits = [
  'Safe electrical work and code-compliant wiring',
  'Proper placement of lighting fixtures for balanced brightness',
  'Reliable fixture installation that prevents loose connections',
  'Energy-efficient lighting options such as LED basement lights',
  'Lighting systems designed for basement layouts',
];



const faqs = [
  { q: 'What types of basement lighting options do you offer?', a: 'We install recessed lighting, LED basement lights, ceiling fixtures, and other lighting solutions designed for basement spaces.' },
  { q: 'Can I install basement lights myself?', a: 'For a like-for-like fixture swap on an existing circuit, plenty of homeowners manage it, and we are not going to pretend otherwise. It stops being a DIY job once you are adding circuits, cutting into a finished ceiling, or wiring in a damp basement, where fixtures need the right damp rating and the circuit may need GFCI protection. That kind of work wants a permit and an inspection in most jurisdictions here.' },
  { q: 'Will upgrading my basement lighting increase my home’s value?', a: 'Lighting on its own does not move an appraisal much. What it does is make a finished basement read as usable living space rather than storage, and that is what buyers actually respond to. If the basement is unfinished, spend the money on lighting you will enjoy rather than on resale.' },
  { q: 'Do you handle wiring and electrical work as part of the installation?', a: 'Yes. Our electricians complete all required electrical work, including wiring and fixture installation.' },
  { q: 'How long will the installation take?', a: 'Most basement lighting installations are done within a day, depending on the number of fixtures and the layout of the space. An unfinished ceiling is quicker than one we have to work above or open up.' },
];

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: 'Basement Lighting Installation',
  description: 'Basement lighting installation, including recessed and LED basement lighting for finished and unfinished spaces.',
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
    { '@type': 'ListItem', position: 5, name: 'Indoor Lighting', item: `${site.url}/services/indoor-lighting/` },
    { '@type': 'ListItem', position: 6, name: 'Basement Lighting', item: `${site.url}/services/basement-lighting/` },
  ],
};
const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

export default function BasementLightingPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <LocationHero
        title={`Basement Lighting Installation in ${site.serviceArea}`}
        image="/services/basement-hero.webp"
        imageAlt="Finished basement with recessed ceiling lighting"
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
          { label: 'Electrical', href: '/services/electrical' },
          { label: 'Lighting', href: '/services/lighting' },
          { label: 'Indoor Lighting', href: '/services/indoor-lighting' },
          { label: 'Basement Lighting' },
        ]}
      />

      {/* Intro + sidebar */}
      <section className="py-16">
        <MainWithSidebar stacked mascot couponTitle="Any Electrical Service">
          {/* One-format top section: local pros, one paragraph */}
          <h2 className="section-title text-brand-700">
            Local Basement Lighting Pros Who Know {site.serviceArea}
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Basement lighting across {site.serviceArea} usually comes down to what is above the
            ceiling and how damp the room gets. The ceiling sets the pace of the job, since an open
            joist ceiling is quicker to wire than a finished one we have to work above. Dampness sets
            the parts list, because a basement that takes on moisture needs damp-rated fixtures, and
            the circuit may need GFCI protection. A like-for-like fixture swap on an
            existing circuit is a job plenty of homeowners handle without us. For anything more, we
            look at the ceiling and quote the job before work starts.
          </p>

          <h2 className="mt-10 section-title text-brand-700">
            Professional Basement Lighting Installation
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Basements often have limited natural light, which can make them feel dark or underused. The
            right lighting improves visibility and helps turn the space into a more functional part of
            your home.
          </p>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            {site.name} provides basement lighting installation and other{' '}
            <Link href="/services/lighting" className="font-semibold text-pink-600 hover:text-pink-700 hover:underline">
              lighting services
            </Link>{' '}
            across {site.serviceArea}. Our licensed electricians install lighting systems designed to
            brighten finished basements, work areas, and storage spaces while making sure all electrical
            work is completed safely.
          </p>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Whether you want basement recessed lighting for a finished living area or LED basement lights
            for improved visibility, our team installs lighting designed for reliable performance.
          </p>
        </MainWithSidebar>
      </section>

      {/* Band: Signs it's time to upgrade (photo left) */}
      <section className="bg-hero-pink text-white">
        <div className="container-page grid items-center gap-8 py-14 lg:grid-cols-2 lg:py-16">
          <div
            className="aspect-[4/3] rounded-2xl bg-white/15 bg-cover bg-center lg:aspect-auto lg:min-h-[14rem] lg:self-stretch"
            style={{ backgroundImage: 'url(/services/basement-signs.webp)' }}
            role="img"
            aria-label="Modern finished basement living area"
          />
          <div>
            <h2 className="section-title">
              Signs It’s Time to Upgrade Your Basement Lighting
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              Many basements rely on outdated fixtures or minimal overhead lighting. As basements become
              more functional living areas, better lighting is often needed. You may want to upgrade your
              basement lighting if you notice:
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
              Upgrading your lighting improves visibility and makes the basement easier to use.
            </p>
            <p className="mt-3 text-sm font-bold uppercase tracking-wide text-white">
              Your Local &amp; Trusted Basement Lighting Service Pros
            </p>
          </div>
        </div>
      </section>

      {/* Band: Installation process (photo right) */}
      <section className="bg-hero-pink text-white">
        <div className="container-page grid items-center gap-8 py-14 lg:grid-cols-2 lg:py-16">
          <div className="lg:order-1">
            <h2 className="section-title">
              The Basement Lighting Installation Process
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              Every basement lighting project begins with reviewing how the space will be used. Some
              basements function as entertainment rooms, while others are used for storage, home offices,
              or hobby areas. Our installation process includes:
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
              Professional installation ensures lighting fixtures are spaced correctly and connected
              safely to your home’s electrical system.
            </p>
          </div>
          <div
            className="aspect-[4/3] rounded-2xl bg-white/15 bg-cover bg-center lg:order-2 lg:aspect-auto lg:min-h-[14rem] lg:self-stretch"
            style={{ backgroundImage: 'url(/services/faucet-expect.webp)' }}
            role="img"
            aria-label="Electrician planning a basement lighting layout"
          />
        </div>
      </section>

      <ServiceReviews service="basement-lighting" />

      {/* Orange call banner, right under the reviews and awards */}
      <section className="bg-hero-pink">
        <div className="container-page flex flex-col items-center gap-4 py-7 text-center text-white sm:flex-row sm:justify-between sm:text-left">
          <h2 className="font-display text-xl font-extrabold leading-tight sm:text-2xl">
            Turn a dim basement into usable space.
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
          <h2 className="section-title text-brand-700">Recessed Basement Lighting for a Modern Look</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            <Link href="/services/recessed-lighting" className="font-semibold text-pink-600 hover:text-pink-700 hover:underline">
              Recessed lighting
            </Link>{' '}
            is one of the most common upgrades for finished basements. These fixtures sit inside the
            ceiling, creating a clean and modern appearance.
          </p>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Because the fixtures sit flush, basement recessed lighting distributes brightness evenly
            without bulky fixtures that can make ceilings feel lower, which counts for a lot in a room
            below ground. That combination is why this style works well in media rooms, living areas,
            and home offices. The spacing of the cans across the ceiling does the rest, since proper
            placement helps eliminate shadows and keeps the entire basement well lit.
          </p>

          {/* LED */}
          <h2 className="mt-12 section-title text-brand-700">LED Basement Lights to Illuminate Every Corner</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            <Link href="/services/led-lighting" className="font-semibold text-pink-600 hover:text-pink-700 hover:underline">
              LED basement lights
            </Link>{' '}
            provide bright and energy-efficient illumination. Compared to traditional bulbs, LED lighting
            uses less electricity and lasts significantly longer.
          </p>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Many homeowners choose LED lighting because it delivers consistent brightness while
            helping reduce energy costs. LEDs also produce less heat, which makes them well
            suited for enclosed spaces like basements, and they work just as well in recessed
            lighting layouts and other modern lighting designs.
          </p>

          {/* Layout ideas */}
          <h2 className="mt-12 section-title text-brand-700">Lighting Layout Ideas for Finished Basements</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Finished basements often serve multiple purposes. Some homeowners create
            entertainment rooms, while others use the space as a home office or workout area,
            and each of those asks something different of the lights overhead. Lighting should
            match how the space is used, which is why a layered lighting layout, mixing general,
            task and accent light, usually provides the best results. Common basement lighting
            layouts include:
          </p>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {layouts.map((l) => (
              <li key={l} className="flex items-start gap-2.5 text-[17px] leading-relaxed text-ink/75">
                <Icon name="check" className="mt-0.5 h-5 w-5 flex-shrink-0 text-pink-500" />
                {l}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Proper fixture placement helps eliminate dark areas and keeps the entire basement comfortable
            to use.
          </p>

          {/* Pro benefits */}
          <h2 className="mt-12 section-title text-brand-700">Benefits of a Professional Basement Light Installation</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Working with a licensed electrician ensures your basement lighting system is installed safely
            and performs reliably. Professional installation provides:
          </p>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {proBenefits.map((b) => (
              <li key={b} className="flex items-start gap-2.5 text-[17px] leading-relaxed text-ink/75">
                <Icon name="check" className="mt-0.5 h-5 w-5 flex-shrink-0 text-pink-500" />
                {b}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Professional installation helps prevent uneven lighting, overloaded circuits, and other
            electrical problems.
          </p>

          {/* Why us */}
          <h2 className="mt-12 section-title text-brand-700">Why Choose {site.name} for Basement Lights</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Basements bring damp spots and low ceilings, so fixtures need the right rating and
            careful placement. Getting both right is the job of the licensed electricians {site.name} sends,
            who plan the lighting around how you use the room and give you a price to approve first.
          </p>

        </div>
      </section>

      <ServicePhotoBand />

      <section className="py-14">
        <div className="container-page max-w-4xl">
          {/* FAQ */}
          <h2 className="mt-12 section-title text-brand-700">Basement Lighting FAQs</h2>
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
            <h2 className="text-2xl font-extrabold sm:text-3xl">Schedule Your Basement Light Installation Today</h2>
            <p className="mx-auto mt-3 max-w-xl text-[17px] leading-relaxed text-brand-100">
              Ready to brighten your basement? {site.name} installs basement lighting across{' '}
              {site.serviceArea}. Call now or request an estimate.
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

      <ServiceSections service="basement-lighting">
        {/* Basement lighting by neighborhood — links DOWN to location pages */}
        <section className="py-16">
          <div className="container-page max-w-4xl">
            <h2 className="section-title text-brand-700">Basement lighting by neighborhood</h2>
            <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
              We install basement lighting across {site.serviceArea},{' '}
              {locations.filter((l) => basementLightingCopy[l.slug]).length} neighborhoods and counting.
              Find yours below for local detail on the homes and basements in your area.
            </p>
            <NeighborhoodLinks copy={basementLightingCopy} basePath="/services/basement-lighting" linkPrefix="Basement lighting" />
          </div>
        </section>
      </ServiceSections>
    </>
  );
}
