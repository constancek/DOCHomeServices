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
import { mastRepairCopy } from '@/content/location-copy/electrical-mast-repair';
import { withSocial } from '@/lib/seo';

export const metadata: Metadata = withSocial({
  title: 'Electrical Mast Repair',
  description: `Electrical service mast repair across ${site.serviceArea} from ${site.name}. Licensed electricians repair and replace damaged service masts, risers, and entrance cables.`,
  alternates: { canonical: '/services/electrical-mast-repair' },
});

const signs = [
  { lead: 'Damaged or Leaning Mast', text: 'A mast that’s leaning or visibly bent could indicate structural damage that may compromise your electrical connection.' },
  { lead: 'Exposed or Frayed Wires', text: 'If you notice wires sticking out or their insulation wearing off, it’s time to call for repairs.' },
  { lead: 'Water Intrusion Near the Mast', text: 'Water stains or leaks near your mast may signal a failing seal, which can lead to corrosion or electrical issues.' },
  { lead: 'Power Interruptions', text: 'Frequent outages or flickering lights might point to a problem with your mast’s connection.' },
  { lead: 'Storm Damage', text: 'After a strong storm, check for fallen branches, dents, or other damage to your service mast.' },
];



const faqs = [
  { q: 'How do I know if I need an electrical mast repair?', a: 'You likely need one if the mast has gone out of plumb, the weatherhead has pulled away from the wall, the insulation on the conductors is cracked or brittle, rust streaks run down from the fittings, or the meter box is no longer flat against the siding. One thing that is not a mast problem: the whole street being dark. That is a utility outage, and no electrician can shorten it.' },
  { q: 'Can storms damage my service mast?', a: 'Yes, and it is the most common reason we are called out. A limb landing on the service drop pulls on the mast rather than the pole, because the pole is not the weak point, and high wind does the same thing gradually. The damage that matters is the mast bending far enough to loosen the roof penetration or the drop attachment, because that is what lets water in and what stops Duke reconnecting.' },
  { q: 'What is an electrical pole connection, and why is it important?', a: 'It is where Duke’s overhead conductors end and your equipment begins. They own the line from the pole to that point, and they own the meter. The mast holding the connection up, the weatherhead on top of it, the riser, the entrance cable, and the meter box are all yours, which is why storm damage to them lands on your insurance rather than the utility’s.' },
  { q: 'What’s involved in replacing a service mast?', a: 'The utility has to drop the service first, so the work is scheduled around their visit rather than ours. Then the old mast, weatherhead, and damaged entrance cable come off, the new mast is set and properly flashed where it passes through the roof, new conductors are run down to the meter base, and the whole thing is inspected before Duke will reconnect. That sequence is why we file the permit when the job is booked rather than at the end.' },
  { q: 'What is a service entrance cable?', a: 'It is the run of conductors between the weatherhead and your meter base, and it belongs to you. It is also the part that fails quietly: once water gets past the weatherhead it travels down inside that cable into the meter box and the panel, corroding lugs where nobody looks. A cable with cracked or chalky insulation is a replacement rather than a repair.' },
  { q: 'Why is proper roof flashing important?', a: 'Because the mast goes straight through your roof, and that hole is only as good as the flashing around it. Done poorly it leaks into the framing above the ceiling, and it also lets water track down the outside of the conduit into the meter base. We flash the penetration properly as part of the repair rather than leaving it as a roofing problem for somebody else.' },
  { q: 'What is the role of an electrical meter riser?', a: 'The riser is the conduit carrying the service conductors down from the mast into the meter base. It also keeps water out of that run, which is why its flashing and fittings matter as much as the pipe itself.' },
  { q: 'How long does a service mast replacement take?', a: 'The electrical work is usually a single day. What sets the real timeline is the utility disconnect and reconnect visit at either end, and the inspection in between, because Duke will not re-energize before the sign-off. We book the inspection when we book the work, which is the single biggest thing that shortens the wait.' },
  { q: 'How often should I inspect my electrical mast?', a: 'There is no schedule worth following, but there is a habit: after any storm that brings limbs down, look up at where the wires meet the house. You are checking that the mast is still vertical, the weatherhead is tight against the wall, and the meter box is flat to the siding. That takes ten seconds from the driveway and catches most problems before they become an outage.' },
];

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: 'Electrical Mast Repair',
  description: 'Electrical service mast repair and replacement, including risers, meter sockets, and service entrance cables.',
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
    { '@type': 'ListItem', position: 4, name: 'Electrical Mast Repair', item: `${site.url}/services/electrical-mast-repair/` },
  ],
};
const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

export default function ElectricalMastRepairPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <LocationHero
        title={`Electrical Mast Repair in ${site.serviceArea}`}
        image="/services/mast-hero.webp"
        imageAlt="Electrical service mast on a home exterior"
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
          { label: 'Electrical', href: '/services/electrical' },
          { label: 'Electrical Mast Repair' },
        ]}
      />

      <section className="py-16">
        <MainWithSidebar stacked mascot couponTitle="Any Electrical Service">
          {/* One-format top section: local pros + emergency, one paragraph each */}
          <h2 className="section-title text-brand-700">
            Local Electrical Mast Repair Pros Who Know {site.serviceArea}
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Electrical mast repair across {site.serviceArea} usually means storm damage. A limb on the
            service drop bends the mast, which loosens the roof flashing and lets water run down the
            entrance cable into the meter base. Who pays for that depends on where the damage sits:
            Duke Energy owns the line from the pole and the meter, while the mast, weatherhead, riser
            and meter box are yours. Duke is also part of the repair itself, since they disconnect
            before the work and reconnect only after the inspection passes, and that is why we file the
            permit at booking instead of at the end. You see the price before any of it starts.
          </p>

          <h2 className="mt-10 section-title text-brand-700">
            Emergency Electrical Mast Repair in {site.serviceArea}
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            A mast torn loose by a falling limb, wires sparking at the weatherhead or half the house
            losing power is an emergency. If a line is down, stay well away from it and call the
            utility, because it may still be live. For damage on the house side, most calls are handled
            the same day, weekends included.
          </p>
        </MainWithSidebar>
      </section>

      <section className="bg-hero-pink text-white">
        <div className="container-page grid items-center gap-8 py-14 lg:grid-cols-2 lg:py-16">
          <div className="aspect-[4/3] rounded-2xl bg-white/15 bg-cover bg-center lg:aspect-auto lg:min-h-[14rem] lg:self-stretch" style={{ backgroundImage: 'url(/services/mast-signs.webp)' }} role="img" aria-label="Utility power line connection to a home" />
          <div>
            <h2 className="section-title">
              Signs You Need Service Mast Repair
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              A service mast is built to endure harsh weather, but like any part of your home, it can wear
              out over time. Recognizing issues early helps prevent further damage and keeps your
              electricity flowing safely. Watch for these signs:
            </p>
            <ul className="mt-4 space-y-2">
              {signs.map((s) => (
                <li key={s.lead} className="flex gap-2.5 text-base leading-relaxed text-white/90">
                  <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-white" />
                  <span><span className="font-bold text-white">{s.lead}:</span> {s.text}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm font-bold uppercase tracking-wide text-white">
              Your Local &amp; Trusted Electrical Mast Service Pros
            </p>
          </div>
        </div>
      </section>

      <section className="bg-hero-pink text-white">
        <div className="container-page grid items-center gap-8 py-14 lg:grid-cols-2 lg:py-16">
          <div className="lg:order-1">
            <h2 className="section-title">
              Electrical Mast Repair Services
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              We take pride in providing dependable electrical mast repair for families across {site.serviceArea}.
              The mast carries the service wires from the utility into your home, so with every
              repair our goal is to keep your home’s power safe and consistent.
            </p>
            <p className="mt-3 text-base leading-relaxed text-white/90">
              Customers know our team for careful, detailed work, clear communication and an
              approach that puts the homeowner first. When you choose us, you can stop worrying
              about your home’s electrical system, because it is in good hands.
            </p>
          </div>
          <div className="aspect-[4/3] rounded-2xl bg-white/15 bg-cover bg-center lg:order-2 lg:aspect-auto lg:min-h-[14rem] lg:self-stretch" style={{ backgroundImage: 'url(/services/faucet-expect.webp)' }} role="img" aria-label="Electrician reviewing mast repair work" />
        </div>
      </section>

      <ServiceReviews service="electrical-mast-repair" />

      <section className="bg-hero-pink">
        <div className="container-page flex flex-col items-center gap-4 py-7 text-center text-white sm:flex-row sm:justify-between sm:text-left">
          <h2 className="font-display text-xl font-extrabold leading-tight sm:text-2xl">
            Storm-damaged or leaning service mast?
          </h2>
          <a href={site.primaryPhone.href} className="flex flex-shrink-0 items-center gap-2 rounded-full bg-lime-500 px-6 py-3 text-sm font-extrabold uppercase tracking-wide text-white shadow-pill btn-pop hover:bg-lime-600">
            <Icon name="phone" className="h-5 w-5" />
            Call Now
          </a>
        </div>
      </section>

      <section className="py-14">
        <div className="container-page max-w-4xl">
          <h2 className="section-title text-brand-700">Service Mast Replacement Services</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Replacing a service mast means more than swapping out parts, because the mast, the
            entrance cable and the meter base all have to work together as one connection. The
            goal is a safe, efficient connection tailored to your home, so the job runs in two
            stages, planning and then installation, with every detail handled with care along the way.
          </p>

          <h3 className="mt-8 font-display text-xl font-extrabold text-brand-700">Planning & Preparing for Your Replacement</h3>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            The first step is a detailed inspection of your home’s electrical system. We check components
            like the breaker box, meter socket, and service entrance cable to identify potential issues,
            which is what lets us plan a replacement around what your house actually has rather than a standard kit.
          </p>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            During this stage, we also discuss upgrade options, including{' '}
            <Link href="/services/home-rewiring" className="font-semibold text-pink-600 hover:text-pink-700 hover:underline">
              home rewiring
            </Link>
            , so you get a solution that meets your family’s needs both now and in the future.
          </p>

          <h3 className="mt-8 font-display text-xl font-extrabold text-brand-700">Installation & Final Touches</h3>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Once the plan is set, installation is about safety and precision. A mast takes the pull
            of the service drop in every storm, so we use high-quality materials and proven
            techniques to make sure your new mast is strong, secure and built to last.
          </p>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            After installation, we complete a thorough{' '}
            <Link href="/services/electrical-inspections" className="font-semibold text-pink-600 hover:text-pink-700 hover:underline">
              electrical inspection
            </Link>{' '}
            to confirm everything is functioning properly, so your power keeps flowing smoothly for years
            to come.
          </p>

          <h2 className="mt-12 section-title text-brand-700">What Makes Up Your Service Mast</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            The service mast is more than a single pipe. It includes the meter riser that connects to the
            meter base, the service entrance cable that carries electricity into your home, and roof
            flashing that seals the system against water. When any of these parts fail, the whole
            connection is at risk, which is why we inspect and address them together.
          </p>

          <h2 className="mt-12 section-title text-brand-700">Why Choose {site.name} for Mast Repair</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            The mast and weatherhead belong to you, not the utility, so keeping them sound falls
            to the homeowner. Letting them go costs more than the mast itself, because water that
            gets past a loose weatherhead corrodes the meter box and panel below it. {site.name} repairs or replaces the mast to code and files the permit when
            you book, so the inspection and reconnection are lined up from the start.
          </p>

        </div>
      </section>

      <ServicePhotoBand />

      <section className="py-14">
        <div className="container-page max-w-4xl">
          <h2 className="mt-12 section-title text-brand-700">Electrical Mast Repair FAQs</h2>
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
            <h2 className="text-2xl font-extrabold sm:text-3xl">Schedule Mast Repair or Replacement Today</h2>
            <p className="mx-auto mt-3 max-w-xl text-[17px] leading-relaxed text-brand-100">
              If your electrical mast is leaning, leaking or storm damaged, {site.name} repairs and replaces masts across{' '}
              {site.serviceArea}. Call now or request an estimate and we will look at it before the damage spreads.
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

      <ServiceSections service="electrical-mast-repair">
        {/* Electrical mast repair by neighborhood — links DOWN to location pages */}
        <section className="py-16">
          <div className="container-page max-w-4xl">
            <h2 className="section-title text-brand-700">Electrical mast repair by neighborhood</h2>
            <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
              We repair and replace service masts across {site.serviceArea},{' '}
              {locations.filter((l) => mastRepairCopy[l.slug]).length} neighborhoods and counting.
              Find yours below for local detail on the homes and storm exposure in your area.
            </p>
            <NeighborhoodLinks copy={mastRepairCopy} basePath="/services/electrical-mast-repair" linkPrefix="Mast repair" />
          </div>
        </section>
      </ServiceSections>
    </>
  );
}
