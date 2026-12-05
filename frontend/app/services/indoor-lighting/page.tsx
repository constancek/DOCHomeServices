import type { Metadata } from 'next';
import Link from 'next/link';
import Icon from '@/components/Icon';
import NeighborhoodLinks from '@/components/NeighborhoodLinks';
import LocationHero from '@/components/LocationHero';
import { ServicePhotoBand, ServiceReviews, ServiceSections } from '@/components/PageSections';
import MainWithSidebar from '@/components/Sidebar';
import Accordion from '@/components/Accordion';
import { locations } from '@/content/locations';
import { indoorLightingCopy } from '@/content/location-copy/indoor-lighting';
import { site } from '@/content/site';
import { withSocial } from '@/lib/seo';

export const metadata: Metadata = withSocial({
  title: 'Indoor Lighting Installation',
  description: `Indoor lighting installation across ${site.serviceArea} from ${site.name}: recessed, LED, basement, and garage lighting installed by licensed electricians for comfort and efficiency.`,
  alternates: { canonical: '/services/indoor-lighting' },
});

const signs = [
  'Rooms that feel dim or unevenly lit',
  'Flickering or unreliable light fixtures',
  'Outdated lighting that no longer fits the space',
  'Limited natural light in key areas of the home',
  'Dark garages or basements that are difficult to navigate',
  'Older fixtures that use inefficient bulbs',
];

const process = [
  'Evaluating room layout and lighting needs',
  'Recommending light fixture styles and placement',
  'Planning safe wiring and electrical connections',
  'Installing lighting fixtures and switches',
  'Testing brightness levels and system performance',
  'Confirming the installation meets electrical code requirements',
];



const faqs = [
  { q: 'What types of indoor lighting installations do you offer?', a: 'We install recessed lighting, LED lighting, basement lighting, garage lighting, and many types of lighting fixture installations throughout the home.' },
  { q: 'Can I get custom lighting designs for my home?', a: 'Yes. Our electricians can design a lighting layout room by room, placing fixtures where they improve brightness and choosing styles that match the look of each room.' },
  { q: 'How do I choose the right lighting for each room?', a: 'Our electricians help you select lighting based on what each space is used for. Kitchens may need brighter task lighting over the counters where the work happens, while living rooms often benefit from layered lighting that combines ambient and accent fixtures, so one room can be bright for company and dim for a quiet evening.' },
  { q: 'Do you offer energy-efficient lighting options?', a: 'Yes. LED lighting installation is one of the most common upgrades because it provides strong illumination while using less energy.' },
  { q: 'Can you install lighting in older homes?', a: 'Yes, and older homes come with two specific surprises. Many ceiling boxes have no ground wire, which limits which fixtures can be installed until that is addressed. And most switch boxes have no neutral, which is what stops a lot of smart switches working. Both are solvable, but they are worth finding out about before you buy fixtures.' },
  { q: 'Do you offer lighting for specific rooms like kitchens or bathrooms?', a: 'Yes. We install lighting systems for kitchens, bathrooms, basements, garages, and other indoor spaces.' },
];

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: 'Indoor Lighting Installation',
  description: 'Indoor residential lighting installation, including recessed, LED, basement, and garage lighting.',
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
  ],
};
const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

export default function IndoorLightingPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <LocationHero
        title={`Indoor Lighting Installation in ${site.serviceArea}`}
        image="/services/indoor-hero.webp"
        imageAlt="Modern kitchen with recessed ceiling lighting"
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
          { label: 'Electrical', href: '/services/electrical' },
          { label: 'Lighting', href: '/services/lighting' },
          { label: 'Indoor Lighting' },
        ]}
      />

      {/* Intro + sidebar */}
      <section className="py-16">
        <MainWithSidebar stacked mascot couponTitle="Any Electrical Service">
          {/* One-format top section: local pros, one paragraph */}
          <h2 className="section-title text-brand-700">
            Local Indoor Lighting Pros Who Know {site.serviceArea}
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Indoor lighting across {site.serviceArea} often depends on the age of the wiring
            behind the ceiling. In older homes many ceiling boxes have no ground wire, which
            limits which fixtures can go up, and most switch boxes have no neutral, which stops
            a lot of smart switches working. Both are fixable, and both are better found before
            you buy fixtures the box can’t take. Changing a bulb is yours to do, but wiring work
            is ours: we open the box, show you what is there and price it before anything
            changes.
          </p>

          <h2 className="mt-10 section-title text-brand-700">
            Professional Indoor Lighting Installation
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Indoor lighting affects how your home looks and how comfortable it feels, because the
            same room can seem cramped under one dim fixture and open under good light. Good lighting
            improves visibility, highlights design features, and makes everyday activities easier.
          </p>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            {site.name} provides professional indoor lighting installation and other{' '}
            <Link href="/services/lighting" className="font-semibold text-pink-600 hover:text-pink-700 hover:underline">
              lighting services
            </Link>{' '}
            across {site.serviceArea}. Our licensed electricians install lighting systems that improve
            comfort, efficiency, and everyday usability.
          </p>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Whether you want{' '}
            <Link href="/services/recessed-lighting" className="font-semibold text-pink-600 hover:text-pink-700 hover:underline">
              recessed lighting installation
            </Link>{' '}
            in a kitchen,{' '}
            <Link href="/services/basement-lighting" className="font-semibold text-pink-600 hover:text-pink-700 hover:underline">
              basement lighting
            </Link>{' '}
            for a finished lower level, or brighter{' '}
            <Link href="/services/garage-lighting" className="font-semibold text-pink-600 hover:text-pink-700 hover:underline">
              garage lighting
            </Link>
            , our team installs safe and reliable systems designed for long-term performance.
          </p>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Lighting should support how you live, which means the right light in the rooms you
            actually use. From kitchens and living spaces to garages and basements, our indoor
            lighting installation services help homeowners create brighter, more functional
            interiors.
          </p>
        </MainWithSidebar>
      </section>

      {/* Band: Signs you need new indoor lights (photo left) */}
      <section className="bg-hero-pink text-white">
        <div className="container-page grid items-center gap-8 py-14 lg:grid-cols-2 lg:py-16">
          <div
            className="aspect-[4/3] rounded-2xl bg-white/15 bg-cover bg-center lg:aspect-auto lg:min-h-[14rem] lg:self-stretch"
            style={{ backgroundImage: 'url(/services/indoor-signs.webp)' }}
            role="img"
            aria-label="Bright, well-lit living room interior"
          />
          <div>
            <h2 className="section-title">
              Signs You Need New Indoor Lights
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              Lighting problems often appear as homes age or rooms change function, since
              fixtures placed for one use rarely suit the next. Poor lighting makes everyday
              tasks more difficult, from chopping vegetables to reading a label, and it also
              changes how comfortable a room feels to sit in. You may benefit from professional
              indoor light installation if you notice:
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
              Any one of these is a sign the lighting no longer matches the room, and upgrading it
              improves visibility and helps your home feel more comfortable and functional.
            </p>
            <p className="mt-3 text-sm font-bold uppercase tracking-wide text-white">
              Your Local &amp; Trusted Indoor Lighting Service Pros
            </p>
          </div>
        </div>
      </section>

      {/* Band: Installation process (photo right) */}
      <section className="bg-hero-pink text-white">
        <div className="container-page grid items-center gap-8 py-14 lg:grid-cols-2 lg:py-16">
          <div className="lg:order-1">
            <h2 className="section-title">
              Our Indoor Lighting Installation Process
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              Every indoor lighting installation begins with understanding how you use each room. Our
              electricians review your current lighting, discuss your goals, and recommend lighting
              options that match your space. Our installation process includes:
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
              Professional installation ensures your lighting works reliably and connects safely to your
              home’s electrical system.
            </p>
          </div>
          <div
            className="aspect-[4/3] rounded-2xl bg-white/15 bg-cover bg-center lg:order-2 lg:aspect-auto lg:min-h-[14rem] lg:self-stretch"
            style={{ backgroundImage: 'url(/services/faucet-expect.webp)' }}
            role="img"
            aria-label="Electrician planning an indoor lighting layout"
          />
        </div>
      </section>

      <ServiceReviews service="indoor-lighting" />

      {/* Orange call banner, right under the reviews and awards */}
      <section className="bg-hero-pink">
        <div className="container-page flex flex-col items-center gap-4 py-7 text-center text-white sm:flex-row sm:justify-between sm:text-left">
          <h2 className="font-display text-xl font-extrabold leading-tight sm:text-2xl">
            Brighten every room in your home.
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
          <h2 className="section-title text-brand-700">Types of Lights We Install</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Homes require different lighting depending on how each room is used, since a kitchen
            counter, a hallway and a reading chair each need light in a different place. Our
            electricians install indoor lighting of many kinds, laid out room by room to improve
            comfort and visibility.
          </p>

          <h3 className="mt-8 font-display text-xl font-extrabold text-brand-700">
            <Link href="/services/led-lighting" className="text-pink-600 hover:text-pink-700 hover:underline">
              LED Light Installation
            </Link>
          </h3>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            LED lighting has become one of the most popular upgrades for modern homes, largely
            because LED bulbs use less electricity and last significantly longer than
            traditional lighting, which means lower bills and far fewer trips up a ladder to
            change a bulb.
          </p>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Those savings come without giving up light, since an LED installation can improve
            brightness while reducing long-term energy costs. That steady output is why these lights
            work well in kitchens, living rooms, bedrooms, and other areas where you want consistent
            lighting every time you flip the switch.
          </p>

          <h3 className="mt-8 font-display text-xl font-extrabold text-brand-700">
            <Link href="/services/basement-lighting" className="text-pink-600 hover:text-pink-700 hover:underline">
              Basement Lighting for Your Home
            </Link>
          </h3>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Basement lighting matters for safety and usability, because many basements have limited
            natural light and the fixtures are doing all the work. Without enough of them, the space
            feels dark or uninviting and the stairs and corners get harder to see.
          </p>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            We plan basement lighting around what the space is used for, so it provides bright, balanced
            illumination for finished basements, storage areas, home gyms, and workshops alike.
          </p>

          <h3 className="mt-8 font-display text-xl font-extrabold text-brand-700">
            <Link href="/services/garage-lighting" className="text-pink-600 hover:text-pink-700 hover:underline">
              Garage Lighting Installation
            </Link>
          </h3>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            A well-lit garage makes daily tasks easier and improves safety, yet many garages still have
            outdated or insufficient lighting that leaves shadows and dark corners right where you park
            and work.
          </p>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            To fix that, our garage lighting installation services use durable fixtures that spread
            bright, even lighting throughout the space instead of one pool of light in the middle.
          </p>

          <h3 className="mt-8 font-display text-xl font-extrabold text-brand-700">
            <Link href="/services/recessed-lighting" className="text-pink-600 hover:text-pink-700 hover:underline">
              Recessed Canister Lights
            </Link>
          </h3>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Recessed lighting installation is a popular choice for kitchens, hallways, and
            living rooms, because the fixtures sit flush with the ceiling and provide clean,
            modern illumination without anything hanging into the room.
          </p>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Spread across a ceiling, recessed lights distribute light evenly, which helps eliminate
            shadows in open living areas where a single fixture would leave dark edges.
          </p>

          <h3 className="mt-8 font-display text-xl font-extrabold text-brand-700">Energy-Efficient Lighting Options</h3>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Energy efficiency is an important part of modern lighting design, and LED lighting
            is how many homeowners get there, cutting electricity use while improving
            brightness.
          </p>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            The benefit goes beyond the bill, because energy-efficient lighting systems provide
            reliable illumination and help reduce long-term maintenance as well.
          </p>

          {/* Why us */}
          <h2 className="mt-12 section-title text-brand-700">Why Choose {site.name} for Indoor Lighting Installation</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Older homes often hide a ceiling box with no ground wire, which limits which
            fixtures can go up. Our licensed electricians check for that first, then plan
            recessed, LED and other lighting around how you use each room.
          </p>

        </div>
      </section>

      <ServicePhotoBand />

      <section className="py-14">
        <div className="container-page max-w-4xl">
          {/* FAQ */}
          <h2 className="mt-12 section-title text-brand-700">Indoor Lighting FAQs</h2>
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
            <h2 className="text-2xl font-extrabold sm:text-3xl">Schedule Your Indoor Lighting Installation Today</h2>
            <p className="mx-auto mt-3 max-w-xl text-[15px] leading-relaxed text-brand-100">
              {site.name} installs indoor lighting across {site.serviceArea}, giving each room
              brighter, more functional light for the way you use it. Call now or request an
              estimate.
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

      <ServiceSections service="indoor-lighting">
        {/* Indoor lighting by neighborhood — links DOWN to location pages */}
        <section className="py-16">
          <div className="container-page max-w-4xl">
            <h2 className="section-title text-brand-700">Indoor lighting by neighborhood</h2>
            <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
              We install indoor lighting across {site.serviceArea}:{' '}
              {locations.filter((l) => indoorLightingCopy[l.slug]).length} neighborhoods and counting.
              Find yours below for local detail on the homes and rooms in your area.
            </p>
            <NeighborhoodLinks copy={indoorLightingCopy} basePath="/services/indoor-lighting" linkPrefix="Indoor lighting" />
          </div>
        </section>
      </ServiceSections>
    </>
  );
}
