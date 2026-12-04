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
import { exhaustFanCopy } from '@/content/location-copy/exhaust-fan-installation-repair';
import { withSocial } from '@/lib/seo';

export const metadata: Metadata = withSocial({
  title: 'Exhaust Fan Installation & Repair',
  description: `Bathroom and kitchen exhaust fan installation and repair across ${site.serviceArea} from ${site.name}: better airflow, quieter operation, and proper venting for moisture control.`,
  alternates: { canonical: '/services/exhaust-fan-installation-repair' },
});

const repairSigns = [
  'The fan makes buzzing, grinding, or rattling noises',
  'Airflow feels weaker than usual',
  'The fan runs inconsistently',
  'The wall switch works intermittently',
  'The motor hums but does not move much air',
];

const installSigns = [
  'Mirrors remain fogged long after showers',
  'Condensation forms on ceilings or walls',
  'Paint begins to peel near the vent',
  'Musty odors linger in the bathroom',
  'Visible mold appears around fixtures or corners',
  'The room feels humid for hours',
];

const process = [
  { lead: 'Evaluate the Space', text: 'We assess the size of the bathroom and identify current airflow concerns, because a fan only removes moisture effectively if its capacity matches the room.' },
  { lead: 'Select the Right Fan', text: 'Not all fans are equal, and the difference that matters most is airflow. Choosing the correct airflow rating for the room ensures the system supports indoor air quality and keeps excess humidity from lingering.' },
  { lead: 'Safe Electrical Installation', text: 'Our licensed electricians complete all wiring to local building codes, with secure connections that are safe for daily use.' },
  { lead: 'Proper Exterior Venting', text: 'Venting matters as much as the fan itself, because a fan that dumps moist air into the attic only moves the problem somewhere else. We confirm the ductwork vents outdoors, not into attic spaces, to reduce the risk of mold and mildew.' },
  { lead: 'Testing & Final Inspection', text: 'Before finishing, we test airflow, confirm quiet operation, and check that the system is securely mounted and properly sealed.' },
];

const benefits = [
  'Effectively removing humidity after showers',
  'Improving indoor air quality',
  'Helping prevent mold growth',
  'Reducing mold and mildew buildup',
  'Protecting paint, drywall, and ceilings',
  'Minimizing lingering odors',
  'Improving overall comfort',
];



const faqs = [
  { q: 'Can you repair noisy exhaust fans?', a: 'Yes. Fan noise usually comes from a worn motor, a loose mount, or built-up debris, and each of those calls for a different fix, so we diagnose the source first. A loose mount or a clogged housing can usually be repaired, and if the motor is failing, we recommend a replacement.' },
  { q: 'Do you offer financing for exhaust fan installation and repair?', a: 'Yes. We offer financing for qualifying homeowners and explain pricing clearly so you understand the scope of work before the project begins.' },
  { q: 'Can I install a bathroom exhaust fan myself?', a: 'We do not recommend it. Installation involves electrical wiring and proper exterior venting, and both have to be right, so a licensed electrician ensures the fan is safe, to code, and actually vented outdoors rather than into the attic.' },
  { q: 'Why isn’t my bathroom exhaust fan removing moisture?', a: 'The most common reasons are a fan that is undersized for the room, ductwork that vents into the attic instead of outdoors, a clogged duct, or a weak or worn motor. Since more than one can be at work in the same bathroom, we check all of these before recommending a fix.' },
  { q: 'How long does exhaust fan installation take?', a: 'A standard replacement usually takes a couple of hours. A brand-new installation that requires running new ductwork and exterior venting takes longer, and we will give you a clear estimate up front.' },
];

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: 'Exhaust Fan Installation & Repair',
  description: 'Bathroom and kitchen exhaust fan installation, repair, and replacement.',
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
    { '@type': 'ListItem', position: 4, name: 'Exhaust Fan Installation & Repair', item: `${site.url}/services/exhaust-fan-installation-repair/` },
  ],
};
const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

export default function ExhaustFanPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <LocationHero
        title={`Exhaust Fan Installation & Repair in ${site.serviceArea}`}
        image="/services/exhaust-hero.webp"
        imageAlt="Bathroom ceiling exhaust fan"
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
          { label: 'Electrical', href: '/services/electrical' },
          { label: 'Exhaust Fan Installation & Repair' },
        ]}
      />

      {/* Intro + sidebar */}
      <section className="py-16">
        <MainWithSidebar mascot couponTitle="Any Electrical Service">
          {/* One-format top section: local pros + emergency, one paragraph each */}
          <h2 className="section-title text-brand-700">
            Local Exhaust Fan Installation Pros Who Know {site.serviceArea}
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Exhaust fan work across {site.serviceArea} usually means a bathroom fan that runs
            but leaves the mirror fogged. The cause is most often a fan too small for the room,
            a duct that dumps into the attic instead of outdoors, a clogged duct or a worn
            motor. Of those, attic venting matters most, since that moisture soaks into
            insulation and framing. Finding which of those it is matters, because the fix isn’t
            always a new fan: a newer fan in a sound housing often needs only a motor or switch.
            So we trace the airflow from the grille to wherever the duct ends, and you get a quote
            for the fix before anyone cuts into a ceiling.
          </p>

          <h2 className="mt-10 section-title text-brand-700">
            Exhaust Fan Installation & Repair
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Bathrooms and kitchens create moisture every day. Hot showers, baths, and cooking release
            steam into the air, and if that moisture has no clear path out, it collects on ceilings,
            walls, and in insulation, leading to mold and mildew, peeling paint, musty odors, and even
            structural damage.
          </p>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            A properly functioning exhaust fan does more than clear fog from mirrors. By pulling
            damp air out of the room before it settles into walls and ceilings, it helps prevent
            mold growth and keeps your home comfortable.
          </p>

          {/* Repair or replace */}
          <h2 className="mt-10 section-title text-brand-700">Repair or Replace Your Exhaust Fan?</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            When an exhaust fan is not performing properly, it is not always clear whether repair or
            replacement is the better option. The answer depends on age, airflow strength, and how the
            system is vented.
          </p>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Repair is often the right solution when the unit is newer and the problem is limited to a
            worn motor, loose connection, or faulty switch. If the housing is secure and the ductwork
            vents outdoors properly, restoring the internal components can improve airflow and reduce
            noise without a full replacement.
          </p>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Replacement becomes the smarter choice when the fan is older, undersized, or installed
            incorrectly. Many homes have small units that cannot dehumidify larger bathrooms, or fans
            that vent into the attic where moisture collects. Upgrading to a properly sized system
            improves airflow, helps prevent mold and mildew, and can reduce long-term maintenance and
            improve efficiency.
          </p>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Our electricians evaluate airflow performance, venting, safety, and overall cost before
            recommending the best solution for your home.
          </p>
        </MainWithSidebar>
      </section>

      {/* Band: Signs install vs repair (photo left) */}
      <section className="bg-hero-pink text-white">
        <div className="container-page grid items-start gap-8 py-14 lg:grid-cols-2 lg:py-16">
          <div
            className="aspect-[4/3] rounded-2xl bg-white/15 bg-cover bg-center lg:aspect-auto lg:min-h-[14rem] lg:self-stretch"
            style={{ backgroundImage: 'url(/services/exhaust-fan-installation-repair.webp)' }}
            role="img"
            aria-label="Exhaust fan service"
          />
          <div>
            <h2 className="section-title">
              Signs You Need Installation vs. Repair
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              Homeowners often notice warning signs before they know which service they need. Paying
              attention to these symptoms can help you act before moisture causes damage.
            </p>
            <h3 className="mt-5 font-display text-base font-extrabold uppercase">Signs you may need repair</h3>
            <ul className="mt-2 space-y-1.5">
              {repairSigns.map((s) => (
                <li key={s} className="flex gap-2 text-base font-medium">
                  <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-white" />
                  {s}
                </li>
              ))}
            </ul>
            <p className="mt-3 text-base leading-relaxed text-white/90">
              These usually point to mechanical wear or a minor electrical issue inside a fan that is
              otherwise sized and vented correctly, which is why repair can often restore normal
              performance without replacing the unit.
            </p>
            <h3 className="mt-5 font-display text-base font-extrabold uppercase">Signs you may need installation</h3>
            <ul className="mt-2 space-y-1.5">
              {installSigns.map((s) => (
                <li key={s} className="flex gap-2 text-base font-medium">
                  <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-white" />
                  {s}
                </li>
              ))}
            </ul>
            <p className="mt-3 text-base leading-relaxed text-white/90">
              These often mean the fan is undersized or no longer removing moisture effectively, and the
              damp is already reaching the paint and drywall. A new installation may be needed to move
              enough air to protect those surrounding materials.
            </p>
          </div>
        </div>
      </section>

      {/* Band: Our installation process (photo right) */}
      <section className="bg-hero-pink text-white">
        <div className="container-page grid items-center gap-8 py-14 lg:grid-cols-2 lg:py-16">
          <div className="lg:order-1">
            <h2 className="section-title">
              Our Exhaust Fan Installation Process
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              When you schedule exhaust fan installation, we focus on proper sizing, safe wiring, and
              lasting results:
            </p>
            <ul className="mt-4 space-y-2">
              {process.map((p) => (
                <li key={p.lead} className="flex gap-2.5 text-base leading-relaxed text-white/90">
                  <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-white" />
                  <span>
                    <span className="font-bold text-white">{p.lead}:</span> {p.text}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              Done in that order, the installation keeps steam moving out of the house instead of into
              it, which protects drywall, ceilings, insulation and nearby finishes from moisture damage.
            </p>
          </div>
          <div
            className="aspect-[4/3] rounded-2xl bg-white/15 bg-cover bg-center lg:order-2 lg:aspect-auto lg:min-h-[14rem] lg:self-stretch"
            style={{ backgroundImage: 'url(/services/faucet-expect.webp)' }}
            role="img"
            aria-label="Electrician reviewing an exhaust fan installation with a homeowner"
          />
        </div>
      </section>

      <ServiceReviews service="exhaust-fan-installation-repair" />

      {/* Orange call banner, right under the reviews and awards */}
      <section className="bg-hero-pink">
        <div className="container-page flex flex-col items-center gap-4 py-7 text-center text-white sm:flex-row sm:justify-between sm:text-left">
          <h2 className="font-display text-xl font-extrabold leading-tight sm:text-2xl">
            Bathroom staying humid in {site.serviceArea}?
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
          {/* Benefits */}
          <h2 className="section-title text-brand-700">Benefits of a Properly Installed Exhaust Fan</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Bathrooms and kitchens are high-moisture areas, and ventilation is one of the most
            effective tools for moisture control. A professionally installed exhaust fan helps with:
          </p>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {benefits.map((b) => (
              <li key={b} className="flex items-start gap-2.5 text-[17px] leading-relaxed text-ink/75">
                <Icon name="check" className="mt-0.5 h-5 w-5 flex-shrink-0 text-lime-500" />
                {b}
              </li>
            ))}
          </ul>

          {/* Kitchen */}
          <h2 className="mt-12 section-title text-brand-700">Kitchen Exhaust Fan Installation</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Moisture is not limited to bathrooms. Cooking produces steam, heat, and airborne
            grease that can circulate through your home and settle on cabinets and surfaces, and
            a kitchen exhaust fan installation pulls that air out efficiently before it gets the
            chance.
          </p>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            If your kitchen fan is outdated or underperforming, we offer both repair and replacement,
            depending on what we find. Either way, better kitchen ventilation keeps the room more
            comfortable while you cook and leaves less grease to settle on your cabinets and surfaces.
          </p>

          {/* Financing */}
          <h2 className="mt-12 section-title text-brand-700">Financing an Exhaust Fan</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Installation cost depends on electrical access, ductwork requirements and the fan
            you choose, while replacement cost may depend on whether the exterior venting needs
            adjusting to work properly. {site.name} explains that pricing clearly so you
            understand the scope of work before the project begins, and offers financing for
            qualifying homeowners.
          </p>

          {/* Why us */}
          <h2 className="mt-12 section-title text-brand-700">Why Choose {site.name}</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            A bathroom fan that vents into the attic just moves the moisture somewhere you cannot
            see it. {site.name} electricians check airflow and venting first, and we repair the fan
            you have when that is the better call.
          </p>

        </div>
      </section>

      <ServicePhotoBand />

      <section className="py-14">
        <div className="container-page max-w-4xl">
          {/* FAQ */}
          <h2 className="mt-12 section-title text-brand-700">Exhaust Fan FAQs</h2>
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
              Schedule Your Exhaust Fan Service Today
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-[15px] leading-relaxed text-brand-100">
              If your bathroom stays humid long after showers or your ventilation is underperforming,
              the moisture is going somewhere it should not, and it may be time for service. Call now
              or request an estimate and we will find out where the air is going.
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

      <ServiceSections service="exhaust-fan-installation-repair">
        {/* Exhaust fan service by neighborhood — links DOWN to location pages */}
        <section className="py-16">
          <div className="container-page max-w-4xl">
            <h2 className="section-title text-brand-700">Exhaust fan service by neighborhood</h2>
            <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
              We install and repair bathroom and kitchen exhaust fans across {site.serviceArea}:{' '}
              {locations.filter((l) => exhaustFanCopy[l.slug]).length} neighborhoods and counting.
              Find yours below for local detail on the homes and moisture concerns in your area.
            </p>
            <NeighborhoodLinks copy={exhaustFanCopy} basePath="/services/exhaust-fan-installation-repair" linkPrefix="Exhaust fan service" />
          </div>
        </section>
      </ServiceSections>
    </>
  );
}
