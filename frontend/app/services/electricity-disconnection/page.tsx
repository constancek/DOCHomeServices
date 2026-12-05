import type { Metadata } from 'next';
import { withSocial } from '@/lib/seo';
import Link from 'next/link';
import Icon from '@/components/Icon';
import LocationHero from '@/components/LocationHero';
import { ServicePhotoBand, ServiceReviews, ServiceSections } from '@/components/PageSections';
import MainWithSidebar from '@/components/Sidebar';
import Accordion from '@/components/Accordion';
import NeighborhoodLinks from '@/components/NeighborhoodLinks';
import { site } from '@/content/site';
import { locations } from '@/content/locations';
import { electricityDisconnectionCopy } from '@/content/location-copy/electricity-disconnection';

export const metadata: Metadata = withSocial({
  title: 'Electricity Disconnection (Duke Energy)',
  description: `Power disconnected and Duke Energy will not reconnect? They cannot until the homeowner-owned equipment is repaired and inspected. ${site.name}'s licensed electricians do that work across ${site.serviceArea}.`,
  alternates: { canonical: '/services/electricity-disconnection' },
  openGraph: {
    type: 'website',
    title: `Electricity Disconnection (Duke Energy) | ${site.name}`,
    description: `Duke will not reconnect your power until a licensed electrician repairs your equipment and an inspector signs it off. Serving ${site.serviceArea}.`,
    url: `${site.url}/services/electricity-disconnection/`,
  },
});

const whyItWasDisconnected = [
  { lead: 'Damaged Meter Base or Mast', text: 'A pulled-away meter box or a bent mast is homeowner-owned, and Duke will not reconnect to it.' },
  { lead: 'Burned or Overheating Meter Socket', text: 'Scorch marks at the socket mean heat damage, and a socket that has cooked once will not be put back into service as it is.' },
  { lead: 'A Red Tag on the Service', text: 'An unsafe panel, missing grounding, or exposed conductors gets tagged and the power stays off.' },
  { lead: 'Failed Inspection', text: 'Work that did not pass, or that was never permitted, keeps the meter out until it is corrected.' },
  { lead: 'The Property Sat Vacant', text: 'Homes that have been off for a long stretch often need the service checked before it is energized.' },
  { lead: 'Storm or Impact Damage', text: 'A limb through the drop or a vehicle into the service leaves damage on your side of the meter.' },
];

const whatWeHandle = [
  'Same-day diagnosis of why the power is off',
  'Meter base, mast, weatherhead, and entrance cable repair',
  'Panel replacement where the panel is what failed',
  'Grounding and bonding corrected to current code',
  'Permits and meeting the inspector so reconnect is not delayed',
  'Energising circuit by circuit once Duke restores the meter',
];


const faqs = [
  {
    q: 'Duke disconnected my power. How do I get it back?',
    a: 'A licensed electrician has to repair whatever is wrong with your equipment, a permit is pulled where the work requires one, and a local inspector signs it off. Duke then reconnects. We handle the repair, the permit, the inspection, and the scheduling with the utility.',
  },
  {
    q: 'Duke says I need an electrician before they will reconnect. What does that mean?',
    a: 'It means the damage is on equipment you own rather than equipment they own. Duke installs and maintains the service line and the meter, but the weatherhead, riser, mast, attachment hardware, meter box, and everything in the panel are yours. Because that equipment belongs to you, they will not energize it until someone licensed has repaired it.',
  },
  {
    q: 'The meter has Duke’s name on it. How is the meter box mine?',
    a: 'The meter is theirs, but the box it sits in is not, which surprises nearly everyone. That split is also why this repair lands on the homeowner, and why your insurance, rather than the utility, is usually the one paying for storm damage to the box.',
  },
  {
    q: 'How fast can you get me reconnected?',
    a: 'The repair itself is often a single day. The variable is the inspection, which runs on your local building department’s schedule, not ours. We book the inspector at the same time as the work rather than after it, which is the single biggest thing that shortens the wait.',
  },
  {
    q: 'Do I really need a permit and an inspection?',
    a: 'For meter base, mast, service entrance, or panel work, yes. It is not optional and it is not something to skip in the name of speed, because Duke will be looking for the sign-off before they put the meter back in. Skipping it makes the outage longer, not shorter.',
  },
  {
    q: 'Only half my house has power. Is that the same problem?',
    a: 'Usually it means one leg of the service has been lost, either at the drop or inside the panel. It is a related fault and it is worth diagnosing quickly, because running a house on one leg puts odd voltages across anything with a motor or a control board.',
  },
  {
    q: 'Can I run a generator in the meantime?',
    a: 'A portable generator outside, well away from windows and doors, with appliances plugged directly into it, is fine. Never feed one into a wall outlet or the panel without a proper transfer switch. That pushes voltage back onto the utility line and can kill a lineworker.',
  },
  {
    q: 'The house has been vacant. Why will they not just turn it on?',
    a: 'A service that has been dead for a long period gets treated with more caution, particularly on older properties where the panel or the grounding may not meet anything close to current code. Often a short inspection of the old equipment is all it takes, though sometimes what we find turns it into a panel replacement, and we will tell you which after looking.',
  },
  {
    q: 'What does it cost?',
    a: 'It depends entirely on what failed, because a meter base repair and a full service replacement are very different days of work. That is why we quote flat-rate in writing after the diagnosis and before any work starts, and we separate our costs from anything Duke charges so you can see which is which.',
  },
];

const businessSchema = {
  '@context': 'https://schema.org',
  '@type': 'Electrician',
  name: `${site.name}: Electricity Disconnection`,
  telephone: site.primaryPhone.number,
  url: `${site.url}/services/electricity-disconnection/`,
  areaServed: { '@type': 'Place', name: site.serviceArea },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Cincinnati',
    addressRegion: 'OH',
    addressCountry: 'US',
  },
};
const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: 'Electrical Service Restoration After Disconnection',
  description:
    'Diagnosis and repair of homeowner-owned electrical service equipment behind a Duke Energy disconnection (meter base, service mast, weatherhead, entrance cable, and panel), including permitting and inspection so power can be reconnected.',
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
    { '@type': 'ListItem', position: 4, name: 'Electricity Disconnection', item: `${site.url}/services/electricity-disconnection/` },
  ],
};
const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

export default function ElectricityDisconnectionPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <LocationHero
        title={`Electricity Disconnection in ${site.serviceArea}`}
        image="/services/panel-hero.webp"
        imageAlt="Residential electric meter and service equipment"
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
          { label: 'Electrical', href: '/services/electrical' },
          { label: 'Electricity Disconnection' },
        ]}
      />

      <section className="py-16">
        <MainWithSidebar stacked mascot couponTitle="Any Electrical Service">
          {/* One-format top section: local pros + emergency, one paragraph each */}
          <h2 className="section-title text-brand-700">
            Local Electricity Disconnection Repair Pros Who Know {site.serviceArea}
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Electricity disconnection repair across {site.serviceArea} usually means Duke Energy has
            cut service because something on the homeowner’s side failed: a pulled-away meter base,
            a bent mast or a damaged panel. Duke Energy Ohio and Duke Energy Kentucky both stop at
            the meter, and everything past that point belongs to the house, so the repair and the
            inspection fall to the homeowner rather than the utility. We take that whole side off
            your hands, doing the electrical work and pulling the permit, then setting up the
            reconnect with Duke once the inspector has signed off. Before anything is touched, we
            diagnose what failed and put the price for the repair in writing.
          </p>

          <h2 className="mt-10 section-title text-brand-700">
            Emergency Electricity Disconnection Repair in {site.serviceArea}
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            A house with no power loses heat or cooling along with the sump pump, and every day
            without it costs more than the last, which is why we treat a disconnection as urgent.
            Most disconnection calls get an electrician the same day, weekends included. Until
            that electrician gets there, stay clear of a meter box that has pulled off the wall,
            since the damaged equipment can still be live, and if a line is down, call 911 and
            Duke Energy first.
          </p>

          <h2 className="mt-10 section-title text-brand-700">
            Your Power Is Off. Here Is What Happens Next.
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Duke Energy will not reconnect your power until a licensed electrician repairs the equipment you
            own and, in most cases, a local inspector signs the work off. That is the answer, and it does not
            change no matter how many times you call them.
          </p>
        </MainWithSidebar>
      </section>

      <section className="bg-hero-pink text-white">
        <div className="container-page grid items-center gap-8 py-14 lg:grid-cols-2 lg:py-16">
          <div className="aspect-[4/3] rounded-2xl bg-white/15 bg-cover bg-center lg:aspect-auto lg:min-h-[14rem] lg:self-stretch" style={{ backgroundImage: 'url(/services/panel-signs.webp)' }} role="img" aria-label="Electrician inspecting a damaged electrical service" />
          <div>
            <h2 className="section-title">
              Why Your Power Was Disconnected
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              Homeowners are rarely given much detail at the door, so the cause is often a mystery until we
              look. These are the reasons we actually find when we turn up:
            </p>
            <ul className="mt-4 space-y-2">
              {whyItWasDisconnected.map((s) => (
                <li key={s.lead} className="flex gap-2.5 text-base leading-relaxed text-white/90">
                  <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-white" />
                  <span><span className="font-bold text-white">{s.lead}:</span> {s.text}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm font-bold uppercase tracking-wide text-white">
              Licensed Service Repair Across {site.serviceArea}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-hero-pink text-white">
        <div className="container-page grid items-center gap-8 py-14 lg:grid-cols-2 lg:py-16">
          <div className="lg:order-1">
            <h2 className="section-title">
              What We Handle
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              We handle everything between the disconnection and the lights coming back on, and the whole job
              is quoted flat-rate before we start.
            </p>
            <ul className="mt-4 space-y-2">
              {whatWeHandle.map((w) => (
                <li key={w} className="flex gap-2.5 text-base leading-relaxed text-white/90">
                  <Icon name="check" className="mt-0.5 h-5 w-5 flex-shrink-0 text-lime-400" />
                  {w}
                </li>
              ))}
            </ul>
          </div>
          <div className="aspect-[4/3] rounded-2xl bg-white/15 bg-cover bg-center lg:order-2 lg:aspect-auto lg:min-h-[14rem] lg:self-stretch" style={{ backgroundImage: 'url(/services/inspect-hero.webp)' }} role="img" aria-label="Electrical inspection of residential service equipment" />
        </div>
      </section>

      <ServiceReviews service="electricity-disconnection" />

      <section className="bg-hero-pink">
        <div className="container-page flex flex-col items-center gap-4 py-7 text-center text-white sm:flex-row sm:justify-between sm:text-left">
          <h2 className="font-display text-xl font-extrabold leading-tight sm:text-2xl">
            No power and Duke will not reconnect?
          </h2>
          <a href={site.primaryPhone.href} className="flex flex-shrink-0 items-center gap-2 rounded-full bg-lime-500 px-6 py-3 text-sm font-extrabold uppercase tracking-wide text-white shadow-pill btn-pop hover:bg-lime-600">
            <Icon name="phone" className="h-5 w-5" />
            Call Now
          </a>
        </div>
      </section>

      <section className="py-14">
        <div className="container-page max-w-4xl">
          <h2 className="section-title text-brand-700">What To Do Right Now</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            <span className="font-bold text-brand-700">If there is a wire down, stay away from it.</span>{' '}
            Treat every downed conductor as live, keep children and pets indoors, and do not move branches
            resting on it. Call 911 and Duke Energy. No electrician should be your first call for a downed
            line.
          </p>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            <span className="font-bold text-brand-700">Stop resetting the main breaker.</span> If it trips
            again immediately, something downstream is faulted, and every reset pushes current through
            equipment that may already be damaged.
          </p>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            <span className="font-bold text-brand-700">Keep whatever Duke left you.</span> A tag, a door
            hanger, or a note usually names the reason for the disconnection, and handing it to us points
            straight at the failed equipment, which saves diagnostic time and therefore saves you money. If
            you have nothing, that is fine too: we start at the service and work in.
          </p>

          <h2 className="mt-12 section-title text-brand-700">How We Get Your Power Restored</h2>

          <h3 className="mt-8 font-display text-xl font-extrabold text-brand-700">1. Diagnose</h3>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            We look at the whole service: mast, weatherhead, entrance cable, meter base, panel, grounding.
            That tells us whether this is a{' '}
            <Link href="/services/electrical-mast-repair" className="font-semibold text-pink-600 hover:text-pink-700 hover:underline">
              mast repair
            </Link>
            , a meter base replacement, or a{' '}
            <Link href="/services/electrical-panel-replacement" className="font-semibold text-pink-600 hover:text-pink-700 hover:underline">
              panel replacement
            </Link>
            , and it determines the permit.
          </p>

          <h3 className="mt-8 font-display text-xl font-extrabold text-brand-700">2. Repair</h3>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            We replace the mast pipe, weatherhead, entrance cable, meter socket or panel as
            required, and wherever we have been up on the roof, the penetration gets resealed
            properly. Grounding and bonding get corrected to current code even when they were
            not part of the original complaint, because the inspector will look at them and
            because they are what makes the rest safe.
          </p>

          <h3 className="mt-8 font-display text-xl font-extrabold text-brand-700">3. Inspection</h3>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            The local inspector signs the work off. This is the step that decides how long you are without
            power, so we book it alongside the repair rather than once the repair is finished. If the house
            has other issues worth documenting, an{' '}
            <Link href="/services/electrical-inspections" className="font-semibold text-pink-600 hover:text-pink-700 hover:underline">
              electrical inspection
            </Link>{' '}
            at the same time saves a second visit.
          </p>

          <h3 className="mt-8 font-display text-xl font-extrabold text-brand-700">4. Reconnect</h3>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            We give Duke what they need and schedule the reconnect. When the meter goes back in we energize
            circuit by circuit rather than throwing the main and hoping, label the panel properly, and put in
            writing anything we found that is worth watching: aluminum branch wiring, an overloaded
            subpanel, or wiring old enough to need a{' '}
            <Link href="/services/home-rewiring" className="font-semibold text-pink-600 hover:text-pink-700 hover:underline">
              rewire
            </Link>
            .
          </p>

          <h2 className="mt-12 section-title text-brand-700">When You Should Not Call Us</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            <span className="font-bold text-brand-700">Check which utility actually serves you first.</span>{' '}
            Duke Energy Ohio, Duke Energy Kentucky and Duke Energy Indiana are separate operating companies
            with their own crews and procedures, and much of Hamilton is served by the city&rsquo;s own
            municipal electric system rather than Duke at all. Your rights sit with the regulator for your
            state: the{' '}
            <a href="https://puco.ohio.gov" target="_blank" rel="noopener noreferrer" className="font-semibold text-pink-600 hover:text-pink-700 hover:underline">
              Public Utilities Commission of Ohio
            </a>
            , the{' '}
            <a href="https://psc.ky.gov" target="_blank" rel="noopener noreferrer" className="font-semibold text-pink-600 hover:text-pink-700 hover:underline">
              Kentucky Public Service Commission
            </a>
            , or the{' '}
            <a href="https://www.in.gov/iurc/" target="_blank" rel="noopener noreferrer" className="font-semibold text-pink-600 hover:text-pink-700 hover:underline">
              Indiana Utility Regulatory Commission
            </a>
            .
          </p>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            <span className="font-bold text-brand-700">And check which utility actually serves you.</span>{' '}
            Duke Energy Ohio, Duke Energy Kentucky, and Duke Energy Indiana are separate operating companies
            with their own crews and their own restoration schedules, and much of Hamilton is served by the
            city&rsquo;s own municipal electric system rather than Duke at all. Reporting an outage to the
            wrong one costs you time you do not have.
          </p>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            <span className="font-bold text-brand-700">If the whole street is dark, this is not your repair.</span>{' '}
            Look at your neighbors. If they are out too, it is a utility outage, Duke already knows, and
            you wait. You should not be paying a call-out fee to be told that. Duke publishes what is
            homeowner-owned and what is theirs on their{' '}
            <a href="https://www.duke-energy.com/outages/meter-damage" target="_blank" rel="noopener noreferrer" className="font-semibold text-pink-600 hover:text-pink-700 hover:underline">
              meter and service connection damage page
            </a>
            .
          </p>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            <span className="font-bold text-brand-700">If a storm took your service out</span>, the repair is
            the same but the queue is not. Our{' '}
            <Link href="/services/storm-electricity-outage" className="font-semibold text-pink-600 hover:text-pink-700 hover:underline">
              storm electricity outage
            </Link>{' '}
            page covers what to do when every electrician in the region is booked on the same morning.
          </p>

          <h2 className="mt-12 section-title text-brand-700">Why Homeowners Call {site.name}</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Family-owned since {site.founded}, we treat service-entrance work as the place where
            shortcuts show up years later in someone else&rsquo;s house fire. So we do it the
            long way, and we tell you plainly when the problem is not ours to fix.
          </p>

        </div>
      </section>

      <ServicePhotoBand />

      <section className="py-14">
        <div className="container-page max-w-4xl">
          <h2 className="mt-12 section-title text-brand-700">Electricity Disconnection FAQs</h2>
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
            <h2 className="text-2xl font-extrabold sm:text-3xl">Get Your Power Back On</h2>
            <p className="mx-auto mt-3 max-w-xl text-[15px] leading-relaxed text-brand-100">
              Tell us what Duke told you and we will tell you what it takes to fix it. We handle
              the diagnosis, the repair, the inspection and the reconnect across {site.serviceArea}.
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

      <ServiceSections service="electricity-disconnection">
        {/* Electricity disconnection by neighborhood */}
        <section className="py-16">
          <div className="container-page max-w-4xl">
            <h2 className="section-title text-brand-700">Electricity disconnection by neighborhood</h2>
            <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
              Housing age decides most of this: how old the panel is, whether the meter base has
              ever been replaced, and what an inspector will want to see before Duke reconnects.
              Because those details vary from one neighborhood to the next, all {locations.length} neighborhoods
              we cover are listed below.
            </p>
            <NeighborhoodLinks
              copy={electricityDisconnectionCopy}
              basePath="/services/electricity-disconnection"
              linkPrefix="Electricity disconnection"
              listAll
            />
          </div>
        </section>
      </ServiceSections>
    </>
  );
}
