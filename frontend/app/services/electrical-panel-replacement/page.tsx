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
import { panelReplacementCopy } from '@/content/location-copy/electrical-panel-replacement';
import { withSocial } from '@/lib/seo';

export const metadata: Metadata = withSocial({
  title: 'Electrical Panel Replacement',
  description: `Electrical panel replacement and repair across ${site.serviceArea} from ${site.name}: breaker panel upgrades and fuse-box replacements by licensed electricians, with minimal disruption.`,
  alternates: { canonical: '/services/electrical-panel-replacement' },
});

const signs = [
  { lead: 'Frequent Circuit Breaker Trips', text: 'If your breakers are constantly tripping, it could be a sign that your panel is struggling to keep up with your home’s power needs.' },
  { lead: 'Flickering or Dimming Lights', text: 'This can indicate poor distribution of electricity or overloaded circuits.' },
  { lead: 'Burning Smells', text: 'If you catch a whiff of something burning near your panel, this could mean there is a serious issue with overheating wires.' },
  { lead: 'Outdated Fuse Boxes', text: 'If your home still uses fuses instead of circuit breakers, it is time for a new electrical panel.' },
  { lead: 'Appliances Not Running at Full Power', text: 'If larger appliances like your fridge or HVAC system are not getting enough power, your panel might be the culprit.' },
];

const related = [
  { lead: 'Home Rewiring', href: '/services/home-rewiring', text: 'If your home’s wiring is outdated or damaged, we replace it to improve safety and reliability.' },
  { lead: 'Surge Protector Installation', href: '/services/surge-protector-installation', text: 'Protect your electronics and appliances from power surges with professional surge protection.' },
  { lead: 'Electrical Inspection', href: '/services/electrical-inspections', text: 'We confirm that your electrical system is up to code and functioning properly.' },
];



const faqs = [
  { q: 'What are the common signs that my electrical panel needs to be replaced?', a: 'Look for frequent breaker trips, flickering or dimming lights, buzzing sounds, burning smells, scorch marks, warm or hot panel surfaces, and an inability to support new high-demand appliances.' },
  { q: 'How long does an electrical panel typically last?', a: 'Most panels last 25–40 years, depending on use and environmental conditions. A panel near or past that range should be evaluated by a licensed electrician, especially if other warning signs are present.' },
  { q: 'Can I replace the electrical panel myself?', a: 'No. Panel replacement involves high-voltage work and must comply with safety codes. It should only be done by a licensed electrician to avoid electrical hazards, code violations, and insurance issues.' },
  { q: 'How much does panel replacement cost?', a: 'Costs vary depending on panel size, amperage, permits, and any required upgrades to the wiring or meter. We provide a clear, upfront quote after assessing your system.' },
  { q: 'Will a new electrical panel help with insurance or resale value?', a: 'Yes. Many insurers require updated panels to maintain coverage, and a modern panel can be a selling point for buyers, especially when it replaces an outdated or unsafe one.' },
];

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: 'Electrical Panel Replacement',
  description: 'Electrical panel replacement, repair, and upgrades, including fuse-box replacement and amperage upgrades.',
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
    { '@type': 'ListItem', position: 4, name: 'Electrical Panel Replacement', item: `${site.url}/services/electrical-panel-replacement/` },
  ],
};
const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

export default function ElectricalPanelReplacementPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <LocationHero
        title={`Electrical Panel Replacement in ${site.serviceArea}`}
        image="/services/panel-hero.webp"
        imageAlt="Modern electrical panel with breakers"
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
          { label: 'Electrical', href: '/services/electrical' },
          { label: 'Electrical Panel Replacement' },
        ]}
      />

      <section className="py-16">
        <MainWithSidebar stacked mascot couponTitle="Any Electrical Service">
          {/* One-format top section: local pros + emergency, one paragraph each */}
          <h2 className="section-title text-brand-700">
            Local Panel Replacement Pros Who Know {site.serviceArea}
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Panel replacement across {site.serviceArea} is mostly about age and load. Most panels last
            25 to 40 years, and some houses still run on fuses or on a breaker panel sized before
            central air and EV chargers, so the panel is often older and smaller than what the house
            now asks of it. To size the job, we check the amperage, the wiring feeding each breaker and
            whether the meter base needs work too, since that changes the scope. That same check
            sometimes shows the panel itself is fine: some only need a new breaker or a tightened
            connection, and we will say so. When a replacement is the answer, the quote is written and
            fixed before the old panel comes out.
          </p>

          <h2 className="mt-10 section-title text-brand-700">
            Professional Electrical Panel Replacement
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Your electrical panel is the heart of your home’s electrical system: it distributes
            power to every circuit and protects your home when something goes wrong. When a
            panel is outdated or undersized, it can no longer keep up with what the house asks
            of it.
          </p>
        </MainWithSidebar>
      </section>

      <section className="bg-hero-pink text-white">
        <div className="container-page grid items-center gap-8 py-14 lg:grid-cols-2 lg:py-16">
          <div className="aspect-[4/3] rounded-2xl bg-white/15 bg-cover bg-center lg:aspect-auto lg:min-h-[14rem] lg:self-stretch" style={{ backgroundImage: 'url(/services/panel-signs.webp)' }} role="img" aria-label="Open electrical breaker panel" />
          <div>
            <h2 className="section-title">
              Signs Your Electrical Panel Needs Replacing
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              Your electrical panel isn’t something to ignore when it starts showing wear and tear. Here
              are some clear indicators it’s time to think about an upgrade:
            </p>
            <ul className="mt-4 space-y-2">
              {signs.map((s) => (
                <li key={s.lead} className="flex gap-2.5 text-base leading-relaxed text-white/90">
                  <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-white" />
                  <span><span className="font-bold text-white">{s.lead}:</span> {s.text}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              If you’re seeing any of these signs, don’t wait for things to get worse. Overheating
              wires and overloaded circuits do not settle down on their own, so replacing your panel sooner
              rather than later can save you from bigger headaches down the road.
            </p>
            <p className="mt-3 text-sm font-bold uppercase tracking-wide text-white">
              Your Local &amp; Trusted Electrical Panel Service Pros
            </p>
          </div>
        </div>
      </section>

      <section className="bg-hero-pink text-white">
        <div className="container-page grid items-center gap-8 py-14 lg:grid-cols-2 lg:py-16">
          <div className="lg:order-1">
            <h2 className="section-title">
              Benefits of an Electrical Panel Upgrade
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              An upgrade comes with real advantages for the whole house, since every circuit
              runs through the panel. If your home still relies on an outdated panel or an old
              fuse box, switching to a new electrical panel improves both safety and
              performance.
            </p>
            <p className="mt-3 text-base leading-relaxed text-white/90">
              First, an upgrade makes sure your home can safely handle the increased electrical
              load of modern appliances. Many older homes weren’t built to support today’s
              energy needs, so their panels run close to the limit once a modern kitchen,
              laundry and electronics are all drawing at the same time. Upgrading gives you the
              headroom to add new appliances and devices without worrying about tripping
              breakers or overloading circuits.
            </p>
            <p className="mt-3 text-base leading-relaxed text-white/90">
              Second, a new panel pays off beyond daily use. It can increase the value of your
              home and gives buyers one less thing to worry about, so it works as a selling point.
              Because the electrical system is safer, you’ll also run into fewer problems while you
              live there, saving you time and money on repairs.
            </p>
          </div>
          <div className="aspect-[4/3] rounded-2xl bg-white/15 bg-cover bg-center lg:order-2 lg:aspect-auto lg:min-h-[14rem] lg:self-stretch" style={{ backgroundImage: 'url(/services/faucet-expect.webp)' }} role="img" aria-label="Electrician reviewing a panel upgrade plan" />
        </div>
      </section>

      <ServiceReviews service="electrical-panel-replacement" />

      <section className="bg-hero-pink">
        <div className="container-page flex flex-col items-center gap-4 py-7 text-center text-white sm:flex-row sm:justify-between sm:text-left">
          <h2 className="font-display text-xl font-extrabold leading-tight sm:text-2xl">
            Outgrowing your old electrical panel?
          </h2>
          <a href={site.primaryPhone.href} className="flex flex-shrink-0 items-center gap-2 rounded-full bg-lime-500 px-6 py-3 text-sm font-extrabold uppercase tracking-wide text-white shadow-pill btn-pop hover:bg-lime-600">
            <Icon name="phone" className="h-5 w-5" />
            Call Now
          </a>
        </div>
      </section>

      <section className="py-14">
        <div className="container-page max-w-4xl">
          <h2 className="section-title text-brand-700">Electrical Panel Replacement in {site.serviceArea}</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Living in {site.serviceArea} means a licensed electrician is close by when your
            panel starts giving trouble. Whether the panel needs replacing outright or an
            upgrade to carry more circuits, {site.name} is ready to look at what you have and
            tell you which job it is.
          </p>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            We help homeowners upgrade their breaker panels with minimal disruption to daily
            life. The technicians who do the work are skilled and friendly, and they aim to make
            the process as smooth as possible for you and your family while the new panel goes
            in.
          </p>

          <h2 className="mt-12 section-title text-brand-700">Electrical Panel Repair</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            If a full replacement isn’t necessary, panel repair may be the right option. A panel that
            is the right size for the house but has one worn breaker, a damaged wire or a specific
            fault doesn’t need to come out of the wall. Replacing the individual breaker, fixing the
            wiring or addressing that one fault is often enough to restore your system.
          </p>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            When your power is out or your breakers keep tripping, you want things fixed fast. We inspect
            your system, diagnose the problem, and clearly explain your options. If a repair can solve the
            issue, we take care of it quickly so you can get back to your routine.
          </p>

          <h2 className="mt-12 section-title text-brand-700">Unmatched Expertise for Every Need</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            We don’t just handle panel installations. We offer a full range of electrical services to meet
            your home’s needs, including:
          </p>
          <ul className="mt-4 space-y-2">
            {related.map((r) => (
              <li key={r.href} className="flex gap-2.5 text-[17px] leading-relaxed text-ink/75">
                <Icon name="check" className="mt-0.5 h-5 w-5 flex-shrink-0 text-pink-500" />
                <span>
                  <Link href={r.href} className="font-semibold text-pink-600 hover:text-pink-700 hover:underline">
                    {r.lead}
                  </Link>
                  : {r.text}
                </span>
              </li>
            ))}
          </ul>

          <h2 className="mt-12 section-title text-brand-700">Upgrade Your Electrical Panel Today</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Scheduling a panel upgrade across {site.serviceArea} starts with one call. A new
            panel takes the worry out of the old one, the tripping breakers and the warm cover,
            and leaves you with an electrical system that is safe and efficient, with room for
            today’s technology.
          </p>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            After that call, we guide you through the entire process, from the initial consultation
            where we size the panel to the final installation and inspection, making
            sure everything runs smoothly.
          </p>

          <h2 className="mt-12 section-title text-brand-700">Why Choose {site.name} for Panel Replacement</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            A new panel should be sized to what your home actually draws, not just matched to the
            old one, because the old one is often the reason breakers keep tripping. {site.name} electricians handle the paperwork that goes with that sizing: we pull the permit, the
            work passes final inspection, and you approve an upfront price before anything starts.
          </p>

        </div>
      </section>

      <ServicePhotoBand />

      <section className="py-14">
        <div className="container-page max-w-4xl">
          <h2 className="mt-12 section-title text-brand-700">Electrical Panel Replacement FAQs</h2>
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
            <h2 className="text-2xl font-extrabold sm:text-3xl">Schedule Panel Replacement Today</h2>
            <p className="mx-auto mt-3 max-w-xl text-[17px] leading-relaxed text-brand-100">
              If an aging panel has you worried, {site.name} replaces and repairs electrical panels across{' '}
              {site.serviceArea}. Call now or request an estimate and we will tell you which of the two your panel needs.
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

      <ServiceSections service="electrical-panel-replacement">
        {/* Electrical panel replacement by neighborhood — links DOWN to location pages */}
        <section className="py-16">
          <div className="container-page max-w-4xl">
            <h2 className="section-title text-brand-700">Electrical panel replacement by neighborhood</h2>
            <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
              We replace and upgrade electrical panels across {site.serviceArea},{' '}
              {locations.filter((l) => panelReplacementCopy[l.slug]).length} neighborhoods and counting.
              Find yours below for local detail on the homes and electrical loads in your area.
            </p>
            <NeighborhoodLinks copy={panelReplacementCopy} basePath="/services/electrical-panel-replacement" linkPrefix="Panel replacement" />
          </div>
        </section>
      </ServiceSections>
    </>
  );
}
