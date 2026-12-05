import type { Metadata } from 'next';
import Link from 'next/link';
import Icon from '@/components/Icon';
import NeighborhoodLinks from '@/components/NeighborhoodLinks';
import LocationHero from '@/components/LocationHero';
import { ServicePhotoBand, ServiceReviews, ServiceSections } from '@/components/PageSections';
import MainWithSidebar from '@/components/Sidebar';
import Accordion from '@/components/Accordion';
import { locations } from '@/content/locations';
import { gasLineCopy } from '@/content/location-copy/gas-line-repair-replacement';
import { site } from '@/content/site';
import { withSocial } from '@/lib/seo';

export const metadata: Metadata = withSocial({
  title: 'Gas Line Repair & Replacement',
  description: `Gas line repair and replacement across ${site.serviceArea} from ${site.name}. Licensed plumbers diagnose, repair, and install gas lines safely and to code.`,
  alternates: { canonical: '/services/gas-line-repair-replacement' },
});

const signs = [
  { lead: 'Rotten Egg Smell', text: 'Natural gas has a very distinct odor that’s hard to miss. If you catch a whiff, don’t ignore it.' },
  { lead: 'Hissing or Whistling Sounds', text: 'These might come from an appliance or pipe and could point to a leak.' },
  { lead: 'Dead Patches in Your Yard', text: 'If grass or plants start dying in a concentrated spot, a leaking underground gas line might be to blame.' },
  { lead: 'Health Symptoms', text: 'Things like dizziness, headaches, or nausea can happen with gas exposure.' },
  { lead: 'Gas Bill Creeping Up', text: 'If your usage hasn’t changed but your costs have, something may be leaking.' },
];

const process = [
  { lead: 'Initial Assessment', text: 'We review your home layout and appliance requirements.' },
  { lead: 'Material Selection', text: 'We choose the appropriate piping and connectors for the job.' },
  { lead: 'Professional Installation', text: 'We secure the system to code specifications.' },
  { lead: 'Testing & Inspection', text: 'We pressure-test the line and verify there are no leaks.' },
];

const causes = [
  'Corrosion on older lines',
  'Loose or aging connections',
  'Damage from nearby construction or digging',
  'Pressure buildup in the system',
  'Tree root interference underground',
];



const faqs = [
  { q: 'How can I identify gas line problems?', a: 'The rotten-egg smell is mercaptan, added to natural gas precisely so you notice it. Also worth acting on: hissing near a line or appliance, a dead patch of grass over a buried run, soot marks around a burner, or pilots that will not stay lit. If you can smell gas, leave on foot first (do not flip switches or use your phone indoors), then call 911 and Duke Energy from outside. Diagnosis comes after everyone is out.' },
  { q: 'What happens during emergency repairs?', a: 'We isolate the section, find the leak rather than guess at it, and repair it. Then the piping is pressurised and watched on a gauge until it holds, because a repair nobody tested is not a finished job. Where the work needed a permit it is inspected, and only then will the utility restore service. They stop at the meter and will not put gas into piping they cannot vouch for.' },
  { q: 'What is the difference between repair and replacement?', a: 'A repair fixes one fault: a weeping joint, a corroded section, a failed connector. Replacement becomes the answer when a pressure test keeps failing in different places, which tells you the pipe itself is at the end of its life rather than that you have been unlucky. Older houses also accumulate capped stubs from appliances removed decades ago, and enough of those makes replacing a run cheaper than chasing each one.' },
  { q: 'Is natural gas work different from other plumbing?', a: 'Yes, in one important respect. With water, a bad joint announces itself. With gas it does not, which is why the pressure test rather than the repair is what decides whether a job is finished. Gas work also carries permit and inspection requirements that swapping a tap does not, and on the Kentucky side that inspection runs through the state plumbing code rather than a city building department.' },
  { q: 'What causes gas line leaks?', a: 'Corrosion on older black iron, joints worked loose over decades of expansion and contraction, damage from digging or a remodel, and appliance connectors disturbed by later work. On newer houses piped in CSST the common finding is not a leak at all but missing bonding to the electrical grounding system. That is an inspection failure rather than a gas escape, and a far smaller correction.' },
];

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: 'Gas Line Repair & Replacement',
  description: 'Gas line diagnosis, repair, replacement, and new installation for residential properties.',
  provider: { '@type': 'Organization', name: site.name, telephone: site.primaryPhone.number },
  areaServed: site.serviceArea,
};
const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: site.url },
    { '@type': 'ListItem', position: 2, name: 'Services', item: `${site.url}/services/` },
    { '@type': 'ListItem', position: 3, name: 'Plumbing', item: `${site.url}/services/plumbing/` },
    { '@type': 'ListItem', position: 4, name: 'Gas Line Repair & Replacement', item: `${site.url}/services/gas-line-repair-replacement/` },
  ],
};
const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

export default function GasLinePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <LocationHero
        title={`Gas Line Repair & Replacement in ${site.serviceArea}`}
        image="/services/gasline-hero.webp"
        imageAlt="Gas line piping and valve"
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
          { label: 'Plumbing', href: '/services/plumbing' },
          { label: 'Gas Line Repair & Replacement' },
        ]}
      />

      <section className="py-16">
        <MainWithSidebar stacked mascot>
          {/* One-format top section: local pros + emergency, one paragraph each */}
          <h2 className="section-title text-brand-700">
            Local Gas Line Repair Pros Who Know {site.serviceArea}
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Gas line repair across {site.serviceArea} usually means a leak at a joint that has worked
            loose over decades, corrosion on older black iron, or a line damaged by digging or a
            remodel. Newer houses piped in CSST raise a different issue: missing bonding to the
            electrical grounding system, which fails inspection without any gas escaping. Every repair
            is pressure-tested on a gauge before the gas goes back on, and you agree to the price before
            the first fitting is loosened.
          </p>

          <h2 className="mt-10 section-title text-brand-700">
            Emergency Gas Line Repair in {site.serviceArea}
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            If you smell gas, leave the house first, without touching switches, and call 911 or your gas
            utility from outside. The utility will not restore gas to piping it cannot vouch for, so a
            damaged line has to be repaired and pressure-tested first. We take most gas line calls the
            same day, weekends included.
          </p>

          <h2 className="mt-10 section-title text-brand-700">
            Professional Gas Line Repair & Replacement
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Gas lines power some of your home’s most important appliances, but they leave no room for
            error. A damaged or aging line is a safety issue that needs a qualified professional.
          </p>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            {site.name} provides gas line repair, replacement, and installation across {site.serviceArea}.
            Our licensed plumbers diagnose problems, complete repairs to code, and pressure-test every
            line before we consider the job done.
          </p>
        </MainWithSidebar>
      </section>

      <section className="bg-hero-pink text-white">
        <div className="container-page grid items-center gap-8 py-14 lg:grid-cols-2 lg:py-16">
          <div className="aspect-[4/3] rounded-2xl bg-white/15 bg-cover bg-center lg:aspect-auto lg:min-h-[14rem] lg:self-stretch" style={{ backgroundImage: 'url(/services/gasline-signs.webp)' }} role="img" aria-label="Plumber working on a gas pipe" />
          <div>
            <h2 className="section-title">
              Signs of a Problem With Your Gas Line
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              When gas lines are working right, they quietly power things like stoves, water heaters, and
              furnaces. But if something goes wrong, the signs can show up in ways that aren’t always
              obvious at first. Here are a few red flags that it’s time for a gas pipe repair:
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
              If you notice any of these, get to safety first, then call for a professional inspection.
            </p>
            <p className="mt-3 text-sm font-bold uppercase tracking-wide text-white">
              Your Local &amp; Trusted Gas Line Service Pros
            </p>
          </div>
        </div>
      </section>

      <section className="bg-hero-pink text-white">
        <div className="container-page grid items-center gap-8 py-14 lg:grid-cols-2 lg:py-16">
          <div className="lg:order-1">
            <h2 className="section-title">
              Schedule Your Gas Line Repair or Replacement Today
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              Gas line emergencies require immediate attention. Our emergency gas line repair and
              replacement services are available to address urgent issues promptly. We understand the
              risks associated with gas leaks and act swiftly to protect your household.
            </p>
            <p className="mt-3 text-base leading-relaxed text-white/90">
              Our team is equipped to handle emergency situations, providing fast and effective solutions.
              Don’t hesitate to contact us when you need urgent assistance with your gas lines.
            </p>
            <p className="mt-3 text-base leading-relaxed text-white/90">
              Need help? Call us today. We’re standing by to assist you across {site.serviceArea}.
            </p>
          </div>
          <div className="aspect-[4/3] rounded-2xl bg-white/15 bg-cover bg-center lg:order-2 lg:aspect-auto lg:min-h-[14rem] lg:self-stretch" style={{ backgroundImage: 'url(/services/faucet-expect.webp)' }} role="img" aria-label="Plumber reviewing a gas line plan" />
        </div>
      </section>

      <ServiceReviews service="gas-line-repair-replacement" />

      <section className="bg-hero-pink">
        <div className="container-page flex flex-col items-center gap-4 py-7 text-center text-white sm:flex-row sm:justify-between sm:text-left">
          <h2 className="font-display text-xl font-extrabold leading-tight sm:text-2xl">
            Suspect a gas line problem?
          </h2>
          <a href={site.primaryPhone.href} className="flex flex-shrink-0 items-center gap-2 rounded-full bg-lime-500 px-6 py-3 text-sm font-extrabold uppercase tracking-wide text-white shadow-pill btn-pop hover:bg-lime-600">
            <Icon name="phone" className="h-5 w-5" />
            Call Now
          </a>
        </div>
      </section>

      <section className="py-14">
        <div className="container-page max-w-4xl">
          <h2 className="section-title text-brand-700">Our Gas Line Installation Process</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Every gas line job follows a careful, code-driven process:
          </p>
          <ul className="mt-4 space-y-2">
            {process.map((p) => (
              <li key={p.lead} className="flex gap-2.5 text-[17px] leading-relaxed text-ink/75">
                <Icon name="check" className="mt-0.5 h-5 w-5 flex-shrink-0 text-pink-500" />
                <span><span className="font-bold text-brand-700">{p.lead}:</span> {p.text}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            We focus on thorough diagnostics, reliable repairs, and clear communication at every step.
          </p>

          <h2 className="mt-12 section-title text-brand-700">Repair or Replacement?</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            A repair addresses a specific point of damage, while a replacement removes and installs new
            piping when the problem is more systemic. After a thorough diagnosis, we explain which option
            fits your situation and why.
          </p>

          <h2 className="mt-12 section-title text-brand-700">Common Causes of Gas Line Leaks</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">Leaks usually trace back to one of these causes:</p>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {causes.map((c) => (
              <li key={c} className="flex items-start gap-2.5 text-[17px] leading-relaxed text-ink/75">
                <Icon name="check" className="mt-0.5 h-5 w-5 flex-shrink-0 text-pink-500" />
                {c}
              </li>
            ))}
          </ul>

          <h2 className="mt-12 section-title text-brand-700">Why Choose {site.name} for Gas Line Service</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            With gas, a bad joint doesn’t announce itself the way a water leak does. So our
            licensed plumbers pressure-test every repair and replacement before calling it
            finished, and tell you when a repair is all your line needs.
          </p>

        </div>
      </section>

      <ServicePhotoBand />

      <section className="py-14">
        <div className="container-page max-w-4xl">
          <h2 className="mt-12 section-title text-brand-700">Gas Line FAQs</h2>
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
            <h2 className="text-2xl font-extrabold sm:text-3xl">Schedule Gas Line Service Today</h2>
            <p className="mx-auto mt-3 max-w-xl text-[15px] leading-relaxed text-brand-100">
              Need a gas line repaired or installed? {site.name} serves {site.serviceArea}. Call now or
              request an estimate.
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

      <ServiceSections service="gas-line-repair-replacement">
        {/* Gas line service by neighborhood — links DOWN to location pages */}
        <section className="py-16">
          <div className="container-page max-w-4xl">
            <h2 className="section-title text-brand-700">Gas line service by neighborhood</h2>
            <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
              We repair, replace, and install gas lines across {site.serviceArea},{' '}
              {locations.filter((l) => gasLineCopy[l.slug]).length} neighborhoods and counting.
              Find yours below for local detail on the homes and lines in your area.
            </p>
            <NeighborhoodLinks copy={gasLineCopy} basePath="/services/gas-line-repair-replacement" linkPrefix="Gas line service" />
          </div>
        </section>
      </ServiceSections>
    </>
  );
}
