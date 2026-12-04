import type { Metadata } from 'next';
import Link from 'next/link';
import Icon from '@/components/Icon';
import NeighborhoodLinks from '@/components/NeighborhoodLinks';
import LocationHero from '@/components/LocationHero';
import { ServicePhotoBand, ServiceReviews, ServiceSections } from '@/components/PageSections';
import MainWithSidebar from '@/components/Sidebar';
import Accordion from '@/components/Accordion';
import { locations } from '@/content/locations';
import { ledLightingCopy } from '@/content/location-copy/led-lighting';
import { site } from '@/content/site';
import { withSocial } from '@/lib/seo';

export const metadata: Metadata = withSocial({
  title: 'LED Light Installation',
  description: `LED light installation across ${site.serviceArea} from ${site.name}: recessed, under-cabinet, and strip LED lighting installed by licensed electricians for efficiency and comfort.`,
  alternates: { canonical: '/services/led-lighting' },
});

const signs = [
  'High energy bills caused by inefficient lighting',
  'Bulbs that burn out frequently',
  'Rooms that feel dim or unevenly lit',
  'Outdated fixtures that limit lighting performance',
  'Kitchens or workspaces that need brighter lighting',
  'Basements or garages with poor visibility',
];

const process = [
  'Reviewing room layout and lighting needs',
  'Recommending LED lighting solutions and fixture placement',
  'Planning safe electrical connections',
  'Installing LED fixtures, recessed lights, or strip lighting',
  'Testing brightness levels and system performance',
  'Confirming the system meets electrical safety codes',
];

const designOptions = [
  'LED recessed lighting installation for ceilings',
  'Under-cabinet LED light installation in kitchens',
  'Installing LED strip lights for accent lighting',
  'LED lighting upgrades for basements and garages',
  'LED lighting for hallways and living spaces',
];



const faqs = [
  { q: 'What is LED lighting, and how does it work?', a: 'LED stands for light-emitting diode: current passes through a semiconductor and it emits light directly, rather than heating a filament until it glows. That is the whole reason for the efficiency: an incandescent bulb spent most of its energy as heat and gave you light as a side effect.' },
  { q: 'How does LED lighting save energy?', a: 'LEDs convert far more of the electricity into light instead of heat, and heat is where an incandescent bulb lost most of it. The savings come with one catch when you switch over: an older dimmer built for incandescent loads often buzzes or makes LEDs flicker, because it was designed for a much heavier load than an LED draws. The fix is an LED-compatible dimmer, a small job rather than a mystery fault.' },
  { q: 'Where do you install LED lights?', a: 'LED lighting can be installed in kitchens, living rooms, hallways, basements, garages and other indoor spaces, anywhere a room is due for better light. It is also commonly used for recessed lighting and under-cabinet lighting, where a slim LED fitting tucks into the ceiling or beneath the cabinets.' },
  { q: 'How much do LED lights cost?', a: 'Fixtures themselves are inexpensive now, so the cost is in the labor and any wiring involved. Swapping bulbs for LED equivalents is something you can do yourself in an afternoon, and we would not charge you to watch. The price climbs, and the work becomes ours, once it moves into recessed housings, under-cabinet runs, new circuits, or dimmers that need changing to work with LED.' },
  { q: 'How can I customize LED lighting for my home?', a: 'Start with color temperature, the setting that changes how a room feels most. Around 2700K is the warm light people expect in living rooms and bedrooms, 3000K suits kitchens and bathrooms, and 4000K and above reads cool, so it belongs in a garage or workshop rather than a lounge. In kitchens, also look at color rendering, since a high-CRI lamp is the difference between food looking appetizing and looking gray.' },
];

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: 'LED Light Installation',
  description: 'LED lighting installation, including recessed, under-cabinet, and strip lighting for residential interiors.',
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
    { '@type': 'ListItem', position: 6, name: 'LED Light Installation', item: `${site.url}/services/led-lighting/` },
  ],
};
const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

export default function LedLightingPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <LocationHero
        title={`LED Light Installation in ${site.serviceArea}`}
        image="/services/led-hero.webp"
        imageAlt="Under-cabinet LED lighting in a modern kitchen"
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
          { label: 'Electrical', href: '/services/electrical' },
          { label: 'Lighting', href: '/services/lighting' },
          { label: 'Indoor Lighting', href: '/services/indoor-lighting' },
          { label: 'LED Light Installation' },
        ]}
      />

      {/* Intro + sidebar */}
      <section className="py-16">
        <MainWithSidebar mascot couponTitle="Any Electrical Service">
          {/* One-format top section: local pros, one paragraph */}
          <h2 className="section-title text-brand-700">
            Local LED Lighting Pros Who Know {site.serviceArea}
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            LED lighting across {site.serviceArea} is often just a bulb swap, and that part you
            can do yourself. The work becomes ours once the job needs recessed housings,
            under-cabinet runs, new circuits or a change to old dimmers, and the dimmers catch
            more people out than anything else. A dimmer built for incandescent loads often
            buzzes or makes LEDs flicker, and the fix is an LED-compatible dimmer, which is a
            small job. Once the light is steady, color temperature decides how the room feels:
            around 2700K suits living rooms and bedrooms, and 3000K suits kitchens and
            bathrooms. Whatever the wiring involves, you approve the price for it before we
            touch it.
          </p>

          <h2 className="mt-10 section-title text-brand-700">
            Professional LED Light Installation
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            LED lighting has become one of the most popular upgrades for modern homes, and the
            reasons show up both on the electric bill and at the switch. Compared to traditional
            lighting, LEDs last longer, use less electricity, and provide steady brightness
            throughout the home.
          </p>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            {site.name} provides professional LED light installation across {site.serviceArea}. Our
            licensed electricians install reliable lighting systems designed to improve energy efficiency
            and everyday comfort.
          </p>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Whether you want LED{' '}
            <Link href="/services/recessed-lighting" className="font-semibold text-pink-600 hover:text-pink-700 hover:underline">
              recessed lighting installation
            </Link>{' '}
            in a kitchen, under-cabinet LED light installation for better workspace visibility, or LED
            strip light installation for accent lighting, our team installs systems that are safe and
            built for long-term performance.
          </p>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            LED lighting also offers flexibility for modern homes. Many LED systems let homeowners adjust
            brightness and color temperature to match the room. That makes LED a good option for
            kitchens, living rooms, basements, and other{' '}
            <Link href="/services/indoor-lighting" className="font-semibold text-pink-600 hover:text-pink-700 hover:underline">
              indoor spaces
            </Link>{' '}
            where consistent lighting is important.
          </p>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Professional installation ensures that LED lights are properly connected to your electrical
            system and positioned to deliver balanced, effective lighting.
          </p>
        </MainWithSidebar>
      </section>

      {/* Band: Signs you need LED lighting (photo left) */}
      <section className="bg-hero-pink text-white">
        <div className="container-page grid items-center gap-8 py-14 lg:grid-cols-2 lg:py-16">
          <div
            className="aspect-[4/3] rounded-2xl bg-white/15 bg-cover bg-center lg:aspect-auto lg:min-h-[14rem] lg:self-stretch"
            style={{ backgroundImage: 'url(/services/led-signs.webp)' }}
            role="img"
            aria-label="Room with modern LED recessed lighting"
          />
          <div>
            <h2 className="section-title">
              Signs You Need LED Lighting
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              Many homeowners switch to LED lighting when older fixtures no longer meet their needs,
              usually because traditional lighting uses more energy and keeps asking for new bulbs.
              You may benefit from LED lighting installation if you notice:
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
              Upgrading to LED lighting can improve brightness while reducing electricity use across your
              home.
            </p>
            <p className="mt-3 text-sm font-bold uppercase tracking-wide text-white">
              Your Local &amp; Trusted LED Lighting Service Pros
            </p>
          </div>
        </div>
      </section>

      {/* Band: Installation process (photo right) */}
      <section className="bg-hero-pink text-white">
        <div className="container-page grid items-center gap-8 py-14 lg:grid-cols-2 lg:py-16">
          <div className="lg:order-1">
            <h2 className="section-title">
              Our LED Light Installation Process
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              Every LED light installation begins with understanding your lighting goals and evaluating
              your existing fixtures. Our installation process includes:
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
              Our electricians ensure every LED lighting installation works safely and delivers
              consistent illumination.
            </p>
          </div>
          <div
            className="aspect-[4/3] rounded-2xl bg-white/15 bg-cover bg-center lg:order-2 lg:aspect-auto lg:min-h-[14rem] lg:self-stretch"
            style={{ backgroundImage: 'url(/services/faucet-expect.webp)' }}
            role="img"
            aria-label="Electrician planning an LED lighting layout"
          />
        </div>
      </section>

      <ServiceReviews service="led-lighting" />

      {/* Orange call banner, right under the reviews and awards */}
      <section className="bg-hero-pink">
        <div className="container-page flex flex-col items-center gap-4 py-7 text-center text-white sm:flex-row sm:justify-between sm:text-left">
          <h2 className="font-display text-xl font-extrabold leading-tight sm:text-2xl">
            Cut energy use with LED lighting.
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
          <h2 className="section-title text-brand-700">Benefits of LED Lighting</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            LED lighting offers several advantages over traditional bulbs and fixtures.
          </p>

          <h3 className="mt-8 font-display text-xl font-extrabold text-brand-700">Energy-Efficient Lighting</h3>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            LED lights use significantly less electricity than incandescent or fluorescent
            bulbs, which is why many homeowners upgrade: they gain energy efficiency while
            keeping the bright, reliable lighting they already count on.
          </p>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Because LEDs produce less heat, they waste less energy, which helps reduce overall
            power consumption while still delivering strong illumination. They also last much
            longer than traditional bulbs, so you replace them less often and spend less time on
            maintenance over the years.
          </p>

          <h3 className="mt-8 font-display text-xl font-extrabold text-brand-700">Custom Design Options</h3>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            LED lighting gives you flexible design options in a modern home, because the same
            technology comes in different brightness levels, fixture styles and color
            temperatures, so one room can be bright for work while the next stays warm and soft.
            Common LED lighting solutions include:
          </p>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {designOptions.map((o) => (
              <li key={o} className="flex items-start gap-2.5 text-[17px] leading-relaxed text-ink/75">
                <Icon name="check" className="mt-0.5 h-5 w-5 flex-shrink-0 text-pink-500" />
                {o}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            These lighting solutions help homeowners create comfortable and visually balanced interiors.
          </p>

          {/* Why us */}
          <h2 className="mt-12 section-title text-brand-700">Why Choose {site.name} for LED Light Installation</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Switching to LED is often a bulb swap you can do yourself, so what we bring is the
            wiring side of the upgrade. It becomes our job when you need recessed housings,
            under-cabinet runs, new circuits or LED-compatible dimmers, and our licensed
            electricians install each of those to code.
          </p>

        </div>
      </section>

      <ServicePhotoBand />

      <section className="py-14">
        <div className="container-page max-w-4xl">
          {/* FAQ */}
          <h2 className="mt-12 section-title text-brand-700">LED Lighting FAQs</h2>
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
            <h2 className="text-2xl font-extrabold sm:text-3xl">Schedule Your LED Light Installation Today</h2>
            <p className="mx-auto mt-3 max-w-xl text-[15px] leading-relaxed text-brand-100">
              If you’re ready to switch to LED, {site.name} installs energy-efficient LED
              lighting across {site.serviceArea}, and you can call now or request an estimate to
              get started.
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

      <ServiceSections service="led-lighting">
        {/* LED lighting by neighborhood — links DOWN to location pages */}
        <section className="py-16">
          <div className="container-page max-w-4xl">
            <h2 className="section-title text-brand-700">LED lighting by neighborhood</h2>
            <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
              We install LED lighting across {site.serviceArea}:{' '}
              {locations.filter((l) => ledLightingCopy[l.slug]).length} neighborhoods and counting.
              Find yours below for local detail on the homes and rooms in your area.
            </p>
            <NeighborhoodLinks copy={ledLightingCopy} basePath="/services/led-lighting" linkPrefix="LED lighting" />
          </div>
        </section>
      </ServiceSections>
    </>
  );
}
