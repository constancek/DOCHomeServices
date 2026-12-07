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
import { sewerRepairCopy } from '@/content/location-copy/sewer-repair-replacement';
import { withSocial } from '@/lib/seo';

export const metadata: Metadata = withSocial({
  title: 'Sewer Repair & Replacement',
  description: `Sewer line repair, replacement, and trenchless service across ${site.serviceArea} from ${site.name}, with camera inspection, cleanouts, and to-code installation. Same-day and emergency service.`,
  alternates: { canonical: '/services/sewer-repair-replacement' },
});

const problems = [
  { lead: 'Tree root intrusion', text: 'roots grow into the pipe, causing blockages or even breaking the line.' },
  { lead: 'Clogs from debris', text: 'toilet paper, grease, and other debris build up inside the line and block it.' },
  { lead: 'Pipe corrosion', text: 'older metal pipe corrodes and weakens, raising the risk of leaks and breaks.' },
  { lead: 'Shifting soil', text: 'changes in the soil around your home can shift, crack, or misalign the pipe.' },
  { lead: 'Bellied pipes', text: 'a sunken section of pipe collects standing water and causes repeated blockages.' },
  { lead: 'Collapsed sewer lines', text: 'a line that is old or damaged beyond repair can collapse entirely and needs immediate attention.' },
];

const signs = [
  { lead: 'Slow drains', text: 'sinks, showers, or tubs draining slowly can mean a clog or buildup in the sewer line.' },
  { lead: 'Frequent backups', text: 'repeated backups in toilets or sinks point to a deeper blockage in the system.' },
  { lead: 'Unpleasant odors', text: 'foul smells from drains can mean sewage escaping into your yard or basement.' },
  { lead: 'Soggy spots in the yard', text: 'unexplained wet areas can signal a sewer line leaking underground.' },
  { lead: 'Gurgling sounds', text: 'gurgling in drains or toilets often means trapped air from a blockage.' },
  { lead: 'Increased water bills', text: 'a sudden spike can suggest a leak in your sewer line that needs repair.' },
];

const benefits = [
  { lead: 'Prevent property damage', text: 'quick repairs stop sewage backups that damage floors, walls, and belongings.' },
  { lead: 'Maintain health standards', text: 'fixing leaks and blockages reduces exposure to harmful bacteria and odors.' },
  { lead: 'Save money', text: 'early intervention prevents far costlier repairs down the road.' },
  { lead: 'Protect your landscaping', text: 'prompt repairs minimize digging and preserve your yard and garden.' },
  { lead: 'Improve system efficiency', text: 'a well-maintained sewer drains smoothly and clogs far less often.' },
  { lead: 'Increase property value', text: 'a properly functioning sewer system is a real selling point.' },
];

const process = [
  { title: 'Initial Assessment', text: 'We start with a full camera inspection to see the blockages, cracks and roots underground, so we have the complete picture.' },
  { title: 'Diagnosis & Strategy', text: 'If there is a clog or buildup, we clear it, then walk through the findings with you and explain whether the next step is a spot fix or full line work.' },
  { title: 'Repair or Replacement', text: 'Depending on the condition of the pipe, we patch the affected section or move forward with a replacement. An isolated problem usually calls for a repair, while damage spread along much of the line calls for replacement, since a patch there would only move the next failure further down the pipe.' },
  { title: 'Final Inspection & Cleanup', text: 'We re-inspect with the camera to confirm the line is clean and flowing, then tidy up and get your system back to normal.' },
];


const faqs = [
  { q: 'Can I get financing for my sewer line repair or replacement?', a: 'Yes. Sewer work is a bigger investment than most repairs, so we offer financing with a quick application and flexible terms, which means a line your home needs fixed now does not have to wait while you save up for it.' },
  { q: 'What is the life expectancy of a sewer line?', a: 'It depends on the material: clay lines often last 50–60 years, cast iron 50–75, and modern PVC well beyond either. If your home still has an original older line, it is worth a camera inspection.' },
  { q: 'How do I know if my main sewer line is clogged?', a: 'The tell-tale sign is several fixtures backing up at once, such as a toilet that gurgles when the washer drains, water at a basement floor drain, or multiple slow drains. Those point to the main line, not a single fixture.' },
  { q: 'Can tree roots damage my sewer line?', a: 'Yes, and it is one of the most common causes of sewer trouble. Roots are drawn to the moisture in the line and work into joints and small cracks, first causing blockages and eventually breaking the pipe. Because all of that happens out of sight, a camera inspection is how we confirm roots are the cause.' },
  { q: 'How often should I have my sewer pipe inspected?', a: 'Every couple of years is reasonable for an older home, and it is smart to inspect before buying a house or after any recurring backup.' },
  { q: 'What causes sewer lines to crack or break?', a: 'Age and corrosion, tree-root intrusion, shifting or settling soil, ground pressure, and bellied (sunken) sections of pipe are the usual culprits.' },
  { q: 'Can I avoid sewer line problems?', a: 'Largely, yes, with regular cleanouts, mindful flushing (no wipes or grease), and periodic camera inspections to catch small issues before they become breaks.' },
];

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: 'Sewer Line Repair & Replacement',
  description: 'Sewer line repair, trenchless replacement, cleanouts, and installation with camera inspection.',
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
    { '@type': 'ListItem', position: 4, name: 'Sewer Repair & Replacement', item: `${site.url}/services/sewer-repair-replacement/` },
  ],
};
const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

export default function SewerPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <LocationHero
        title={`Sewer Line Repair & Replacement in ${site.serviceArea}`}
        image="/services/sewer-hero.webp"
        imageAlt="Sewer line repair work"
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
          { label: 'Plumbing', href: '/services/plumbing' },
          { label: 'Sewer Repair & Replacement' },
        ]}
      />

      {/* Intro + sidebar */}
      <section className="py-16">
        <MainWithSidebar mascot>
          {/* One-format top section: local pros + emergency, one paragraph each */}
          <h2 className="section-title text-brand-700">
            Local Sewer Repair Pros Who Know {site.serviceArea}
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Sewer repair across {site.serviceArea} usually comes down to an older lateral line
            that has cracked, sagged or filled with roots between the house and the street. Clay
            and cast iron pipe wear out with age, and a sunken belly keeps catching waste no
            matter how often it is snaked, so snaking alone rarely ends the trouble. We run a
            camera down the line first, so you see the damage and the price before anyone digs,
            and for a house inside the City of Cincinnati, the plumbing permit goes through the
            Department of Buildings & Inspections.
          </p>

          <h2 className="mt-10 section-title text-brand-700">
            Emergency Sewer Repair in {site.serviceArea}
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            A broken sewer line turns into raw sewage on the basement floor, and that puts small
            children and anyone with a weak immune system at risk first. The clock matters for
            reporting as well, because inside the City of Cincinnati, the Metropolitan Sewer
            District asks for a sewer backup to be reported within 48 hours. Getting a camera
            on the line quickly helps with both, which is why we handle most sewer calls the
            same day, weekends included.
          </p>

          <h2 className="mt-10 section-title text-brand-700">
            Sewer Line Repair & Replacement
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Sewer lines, especially older ones, wear out over time, and the wear shows up as
            leaks, corrosion or, in the worst cases, a full collapse. A repair handles a single
            bad spot, but when the damage runs along much of the pipe, a sewer line replacement
            becomes the fix that lasts. {site.name} provides expert sewer line repair and
            replacement across {site.serviceArea}, helping homeowners replace aging or damaged
            pipe with minimal disruption to their property.
          </p>
        </MainWithSidebar>
      </section>

      {/* Band: Common sewer problems (photo left) */}
      <section className="bg-hero-pink text-white">
        <div className="container-page grid items-center gap-8 py-14 lg:grid-cols-2 lg:py-16">
          <div
            className="aspect-[4/3] rounded-2xl bg-white/15 bg-cover bg-center lg:aspect-auto lg:min-h-[14rem] lg:self-stretch"
            style={{ backgroundImage: 'url(/services/sewer-problems.webp)' }}
            role="img"
            aria-label="Underground sewer pipes"
          />
          <div>
            <h2 className="section-title">
              Most Common Types of Sewer Line Problems
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              Sewer lines develop problems slowly underground, and many of them cause serious
              damage once they finally break through if nobody deals with them early. Homeowners
              across {site.serviceArea} most often run into:
            </p>
            <ul className="mt-4 space-y-2">
              {problems.map((p) => (
                <li key={p.lead} className="flex gap-2.5 text-base leading-relaxed text-white/90">
                  <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-white" />
                  <span>
                    <span className="font-bold text-white">{p.lead}:</span> {p.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Band: Sewer line installation (photo right) */}
      <section className="bg-hero-pink text-white">
        <div className="container-page grid items-center gap-8 py-14 lg:grid-cols-2 lg:py-16">
          <div className="lg:order-1">
            <h2 className="section-title">
              Sewer Line Installation in {site.serviceArea}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              Sewer line installation is a critical part of building a new home or renovating an
              older one, because a properly installed system saves you from future clogs, leaks
              and line breaks. {site.name} specializes in sewer line installation across {site.serviceArea},
              and we build each new system to be durable and to last.
            </p>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              Our team uses high-quality materials and proven techniques to lay pipe that handles the
              daily demands of your home. Everything is done to code, with a focus on efficiency and
              reliability, so your plumbing keeps running smoothly, without surprises down the road.
            </p>
          </div>
          <div
            className="aspect-[4/3] rounded-2xl bg-white/15 bg-cover bg-center lg:order-2 lg:aspect-auto lg:min-h-[14rem] lg:self-stretch"
            style={{ backgroundImage: 'url(/services/faucet-expect.webp)' }}
            role="img"
            aria-label="Plumber discussing a sewer line installation with a homeowner"
          />
        </div>
      </section>

      <ServiceReviews service="sewer-repair-replacement" />

      {/* Orange call banner, right under the reviews and awards */}
      <section className="bg-hero-pink">
        <div className="container-page flex flex-col items-center gap-4 py-7 text-center text-white sm:flex-row sm:justify-between sm:text-left">
          <h2 className="font-display text-xl font-extrabold leading-tight sm:text-2xl">
            Sewer backup in {site.serviceArea}? Call for immediate service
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
          <h2 className="section-title text-brand-700">Fast & Effective Sewer Line Repair</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Not every sewer issue needs a full replacement. In many cases we can fix the problem
            with a targeted repair, whether it is a minor leak, a stubborn clog, or damage from
            tree roots, and restore your system quickly. A repair like that only works when it
            lands on the exact spot, so our licensed technicians use the latest equipment to
            locate the issue and make precise repairs, and you do not have to worry about
            recurring problems or future breakdowns.
          </p>

          {/* Signs */}
          <h2 className="mt-12 section-title text-brand-700">Signs You Need a Sewer System Repair</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Sewer problems are not always obvious, but these warning signs usually mean it is time to
            have your line checked:
          </p>
          <ul className="mt-4 space-y-2">
            {signs.map((s) => (
              <li key={s.lead} className="flex items-start gap-2.5 text-[17px] leading-relaxed text-ink/75">
                <Icon name="check" className="mt-0.5 h-5 w-5 flex-shrink-0 text-pink-500" />
                <span>
                  <span className="font-semibold text-brand-800">{s.lead}:</span> {s.text}
                </span>
              </li>
            ))}
          </ul>

          {/* Process */}
          <h2 className="mt-12 section-title text-brand-700">What to Expect During a Sewer Pipe Repair</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Sewer problems do not always come with a warning. Sometimes it is a slow drain, a strange
            smell, or a gurgling toilet; other times it is a full backup in the basement. However it
            shows up, our goal is to fix it fast and fix it right. Here is what the process looks like:
          </p>
          <div className="mt-6 space-y-6">
            {process.map((p, i) => (
              <div key={p.title} className="flex gap-4">
                <span className="grid h-9 w-9 flex-shrink-0 place-items-center rounded-full bg-pink-500 font-display text-sm font-black text-white">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-display text-base font-extrabold text-brand-700">{p.title}</h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-ink/75">{p.text}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Trenchless highlight */}
          <div className="mt-12 rounded-3xl border border-brand-100 bg-brand-50 p-7 sm:p-8">
            <h2 className="section-title text-brand-700">Trenchless Sewer Line Replacement</h2>
            <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
              Nobody likes the idea of their yard getting torn up just to replace a pipe. That is why
              we offer trenchless sewer line replacement, which is fast, clean, and done without leaving your
              property looking like a construction site.
            </p>
            <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
              We use advanced trenchless technology to pull a new pipe through your existing
              line, so there is no major digging and no torn-up lawn. You end up with a
              reliable, long-lasting sewer line, and your outdoor space stays intact while it
              goes in.
            </p>
          </div>

          {/* Benefits */}
          <h2 className="mt-12 section-title text-brand-700">Benefits of Timely Sewer Repair</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            A cracked or blocked sewer line only gets worse with time, and fixing it early keeps
            both the damage and the repair smaller. Here are the biggest benefits of booking
            sewer repair promptly:
          </p>
          <ul className="mt-4 space-y-2">
            {benefits.map((b) => (
              <li key={b.lead} className="flex items-start gap-2.5 text-[17px] leading-relaxed text-ink/75">
                <Icon name="check" className="mt-0.5 h-5 w-5 flex-shrink-0 text-lime-500" />
                <span>
                  <span className="font-semibold text-brand-800">{b.lead}:</span> {b.text}
                </span>
              </li>
            ))}
          </ul>

          {/* Cleanout */}
          <h2 className="mt-12 section-title text-brand-700">Sewer Line Cleanout Services</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Keeping your sewer lines clean is one of the best ways to prevent blockages and backups.
            Over time, grease, soap, and debris build up inside the pipe, restricting flow and raising
            the chance of a clog. Our cleanout service clears that buildup so your pipes flow freely
            again.
          </p>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Because that buildup returns a little at a time, regular cleanouts are what extend
            the life of your sewer system and keep your plumbing in good shape between repairs.
            We use powerful equipment to break up and remove the blockages that have formed, so
            the line stays clog-free and runs efficiently for longer.
          </p>

          {/* Why us */}
          <h2 className="mt-12 section-title text-brand-700">Why Choose {site.name} for Sewer Line Service</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Sewer line work is a major project, and the planning matters as much as the digging, because a fix aimed at the wrong section or built to the wrong standard has to be dug up again. We evaluate the line and local code requirements first, so the plan fits both your pipe and the rules, then test the finished work before calling the job done.
          </p>

        </div>
      </section>

      <ServicePhotoBand />

      <section className="py-14">
        <div className="container-page max-w-4xl">
          {/* FAQ */}
          <h2 className="mt-12 section-title text-brand-700">Sewer Line FAQs</h2>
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
              Schedule Your Sewer Line Service Today
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-[17px] leading-relaxed text-brand-100">
              From a quick repair to a full trenchless replacement, we handle it with camera
              diagnosis and upfront pricing. Call now or request an estimate.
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

      <ServiceSections service="sewer-repair-replacement">
        {/* Sewer service by neighborhood — links DOWN to location pages */}
        <section className="py-16">
          <div className="container-page max-w-4xl">
            <h2 className="section-title text-brand-700">Sewer repair & replacement by neighborhood</h2>
            <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
              We repair and replace sewer lines across {site.serviceArea}, in{' '}
              {locations.filter((l) => sewerRepairCopy[l.slug]).length} neighborhoods and counting. For local
              detail on the sewer issues common to homes in your area, find yours below.
            </p>
            <NeighborhoodLinks copy={sewerRepairCopy} basePath="/services/sewer-repair-replacement" linkPrefix="Sewer repair" />
          </div>
        </section>
      </ServiceSections>
    </>
  );
}
