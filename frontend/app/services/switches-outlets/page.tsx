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
import { switchesOutletsCopy } from '@/content/location-copy/switches-outlets';
import { withSocial } from '@/lib/seo';

export const metadata: Metadata = withSocial({
  title: 'Switches & Outlets',
  description: `Switch and outlet installation across ${site.serviceArea} from ${site.name}: outlet replacement, GFCI and USB upgrades, and switch repair by licensed electricians.`,
  alternates: { canonical: '/services/switches-outlets' },
});

const problems = [
  { lead: 'Broken Outlets', text: 'Damaged outlets often result from wear and tear or accidental damage, and a cracked or loose receptacle is not something to keep plugging into. We replace damaged outlets with durable, high-quality options.' },
  { lead: 'Light Switch Failures', text: 'A loose or unresponsive switch is frustrating, and the cause sits behind the plate, in the device or the wiring feeding it. We handle the light switch wiring and get everything back in working order.' },
  { lead: 'Outdated Electrical Components', text: 'Older outlets might not meet current electrical codes, so when we replace them we install modern options like GFCI outlets for safety and USB outlets for convenience.' },
  { lead: 'Overloaded Circuits', text: 'Plugging too many devices into a single outlet increases the risk of electrical fires, and it usually happens because the room simply has too few receptacles. Adding outlets spreads that load out and keeps your home safe.' },
  { lead: 'Potential Safety Hazards', text: 'Poor wiring or worn components can lead to electrical shock, often with little warning beforehand. Our professional inspections find those weak spots, and our repairs eliminate the risk.' },
];

const whatsInvolved = [
  {
    title: 'Assessing Your Needs',
    paras: [
      'Every outlet replacement starts with an in-depth assessment. We take a close look at your current outlets, checking for damage, wear, or outdated components that no longer meet safety standards, and that check usually shows what the house is short of. Many homes need upgrades like GFCI outlets, or additional outlets to handle today’s electronic devices.',
      'Once we understand the condition of your outlets, we talk through your family’s needs. Overloaded circuits, flickering lights and a simple shortage of outlets each call for a different fix, so we recommend the solutions that suit what we found and build a plan tailored to your home.',
    ],
  },
  {
    title: 'Preparing for the Installation',
    paras: [
      'Before we replace anything, we check that the rest of the system can take it. That includes testing your electrical panel to confirm it can handle new installations and checking the wiring throughout your home, since a new outlet on a weak panel or a worn wire can lead to hazards like shocks or short circuits.',
      'We also flag upgrades that support long-term safety and efficiency (for example, improvements to indoor lighting systems and light switch wiring) so every part of your electrical system stays reliable.',
    ],
  },
  {
    title: 'Installing the New Outlets',
    paras: [
      'With a clear plan in place, our team installs the new outlets. We work carefully to make sure each one is properly wired, secured, and meets all local electrical codes, replacing old components with outlets that fit your home’s needs.',
      'Since most of this work happens inside rooms you use every day, our technicians work efficiently to keep the disruption to your routine small, without cutting corners on the wiring, so the results last and improve the safety and usability of your electrical system.',
    ],
  },
  {
    title: 'System Upgrades & Enhancements',
    paras: [
      'When a repair shows the house has outgrown its wiring, we recommend upgrades that improve your home’s electrical setup. An electrical panel replacement, for example, can provide the power capacity a modern home requires.',
      'Home rewiring may also be suggested during an outlet replacement, especially for older properties. Outdated wiring struggles with today’s electronics and appliances, and that strain raises the risk of electrical fires, so where we find it, we update it to meet current safety standards.',
    ],
  },
  {
    title: 'Testing & Final Touches',
    paras: [
      'After the electrical work is complete, we thoroughly test each outlet to confirm it’s working as intended, checking for proper grounding, power flow, and stability under load. An outlet can look fine and still fail one of those checks, so testing is what guarantees your outlets are safe for daily use.',
      'Once everything is double-checked, we clean up the workspace and leave your home exactly as we found it, only better equipped to handle your electrical needs. All of that sits behind our satisfaction guarantee, which means the job is done right the first time.',
    ],
  },
];



const faqs = [
  { q: 'What is involved in a switch installation?', a: 'Switch installation includes evaluating home wiring, confirming code compliance, and connecting the switch to the appropriate circuit for reliable operation.' },
  { q: 'What are the benefits of GFCI outlets?', a: 'A GFCI compares the current going out against the current coming back, and cuts power in a fraction of a second if even a few milliamps go missing, which is what happens when current starts traveling through a person instead. It does not sense water; water is simply the most common reason that leak occurs, which is why code requires them in kitchens, bathrooms, garages, basements, and outdoors.' },
  { q: 'How can I tell if my light switches are faulty?', a: 'Flickering lights, unusual sounds, or no response when you toggle the switch are the usual signs that it is failing. If you notice any of them, we can diagnose what is wrong and repair the issue.' },
  { q: 'How do I know if I need outlet installation services?', a: 'Consider installation if your home lacks sufficient outlets or you experience issues like tripped breakers and over-reliance on extension cords.' },
  { q: 'Why is outlet installation important?', a: 'Proper installation ensures safe, efficient power distribution while protecting your home and devices from electrical issues.' },
];

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: 'Switch & Outlet Installation',
  description: 'Switch and outlet installation, replacement, and repair, including GFCI and USB outlet upgrades.',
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
    { '@type': 'ListItem', position: 4, name: 'Switches & Outlets', item: `${site.url}/services/switches-outlets/` },
  ],
};
const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

export default function SwitchesOutletsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <LocationHero
        title={`Switches & Outlets in ${site.serviceArea}`}
        image="/services/outlets-hero.webp"
        imageAlt="Electrician installing a wall outlet"
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
          { label: 'Electrical', href: '/services/electrical' },
          { label: 'Switches & Outlets' },
        ]}
      />

      <section className="py-16">
        <MainWithSidebar stacked mascot couponTitle="Any Electrical Service">
          {/* One-format top section: local pros + emergency, one paragraph each */}
          <h2 className="section-title text-brand-700">
            Local Switch and Outlet Pros Who Know {site.serviceArea}
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Switch and outlet work across {site.serviceArea} is usually a small job with a bigger
            question behind it. A warm outlet, a buzzing switch or a breaker that trips when the vacuum
            runs can be a worn device, or wiring and a panel that need attention. To tell which, we
            test grounding and load at the box first, and you hear what the fix costs before we swap
            anything. While we are there, we also check the kitchens, bathrooms, garages, basements and
            outdoor outlets every visit, because code requires GFCI outlets in all of those spots.
          </p>

          <h2 className="mt-10 section-title text-brand-700">
            Switch & Outlet Installation
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Outlets and switches are the parts of your electrical system you touch every day. They don’t
            get much attention until they stop working, and even minor issues can cause big headaches or
            pose safety risks.
          </p>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Because even a minor fault at an outlet or switch can become that kind of safety risk, we
            treat each one as real electrical work. From replacing broken outlets and repairing faulty
            switches to adding modern GFCI and USB outlets, our licensed electricians wire everything
            safely and to code.
          </p>
        </MainWithSidebar>
      </section>

      <section className="bg-hero-pink text-white">
        <div className="container-page grid items-center gap-8 py-14 lg:grid-cols-2 lg:py-16">
          <div className="aspect-[4/3] rounded-2xl bg-white/15 bg-cover bg-center lg:aspect-auto lg:min-h-[14rem] lg:self-stretch" style={{ backgroundImage: 'url(/services/outlets-signs.webp)' }} role="img" aria-label="Light switch on a wall" />
          <div>
            <h2 className="section-title">
              Common Problems With Outlets & Switches
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              Outlets and switches don’t get much attention until they stop working. Here are the issues
              homeowners run into most, and how we help:
            </p>
            <ul className="mt-4 space-y-2">
              {problems.map((p) => (
                <li key={p.lead} className="flex gap-2.5 text-base leading-relaxed text-white/90">
                  <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-white" />
                  <span><span className="font-bold text-white">{p.lead}:</span> {p.text}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm font-bold uppercase tracking-wide text-white">
              Your Local &amp; Trusted Switch &amp; Outlet Service Pros
            </p>
          </div>
        </div>
      </section>

      <section className="bg-hero-pink text-white">
        <div className="container-page grid items-center gap-8 py-14 lg:grid-cols-2 lg:py-16">
          <div className="lg:order-1">
            <h2 className="section-title">
              Reliable Outlet & Switch Installation
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              Your home’s electrical system needs to be safe and dependable. Our outlet installation is
              designed to enhance convenience and safety, with every detail handled so your outlets meet
              modern electrical codes and your family’s needs.
            </p>
            <p className="mt-3 text-base leading-relaxed text-white/90">
              Switches may seem simple, but every light, fan and fixture in your home answers to
              one, so a loose or miswired switch shows up in daily life quickly. When we upgrade
              old switches or install new ones, our team works with precision and care,
              connecting each switch to the correct circuit so it operates dependably every day.
            </p>
          </div>
          <div className="aspect-[4/3] rounded-2xl bg-white/15 bg-cover bg-center lg:order-2 lg:aspect-auto lg:min-h-[14rem] lg:self-stretch" style={{ backgroundImage: 'url(/services/faucet-expect.webp)' }} role="img" aria-label="Electrician reviewing outlet work with a homeowner" />
        </div>
      </section>

      <ServiceReviews service="switches-outlets" />

      <section className="bg-hero-pink">
        <div className="container-page flex flex-col items-center gap-4 py-7 text-center text-white sm:flex-row sm:justify-between sm:text-left">
          <h2 className="font-display text-xl font-extrabold leading-tight sm:text-2xl">
            Need outlets or switches fixed or added?
          </h2>
          <a href={site.primaryPhone.href} className="flex flex-shrink-0 items-center gap-2 rounded-full bg-lime-500 px-6 py-3 text-sm font-extrabold uppercase tracking-wide text-white shadow-pill btn-pop hover:bg-lime-600">
            <Icon name="phone" className="h-5 w-5" />
            Call Now
          </a>
        </div>
      </section>

      <section className="py-14">
        <div className="container-page max-w-4xl">
          <h2 className="section-title text-brand-700">What’s Involved in Electrical Outlet Replacement</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Replacing outlets involves more than swapping out old components. We follow a thorough process
            to make sure your outlets are safe, functional, and suited to your family’s needs.
          </p>
          {whatsInvolved.map((step) => (
            <div key={step.title} className="mt-8">
              <h3 className="font-display text-xl font-extrabold text-brand-700">{step.title}</h3>
              {step.paras.map((para, i) => (
                <p key={i} className="mt-3 text-[17px] leading-relaxed text-ink/75">
                  {para}
                </p>
              ))}
            </div>
          ))}
          <p className="mt-6 text-[17px] leading-relaxed text-ink/75">
            For larger projects, a{' '}
            <Link href="/services/electrical-panel-replacement" className="font-semibold text-pink-600 hover:text-pink-700 hover:underline">
              panel replacement
            </Link>{' '}
            or{' '}
            <Link href="/services/home-rewiring" className="font-semibold text-pink-600 hover:text-pink-700 hover:underline">
              home rewiring
            </Link>{' '}
            may be recommended to support modern power demands.
          </p>

          <h2 className="mt-12 section-title text-brand-700">Why Choose {site.name} for Switches & Outlets</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Older outlets may not meet current electrical code, so we check the circuit and the
            panel before adding anything new. That check also shows how many receptacles a room
            really needs: if you are plugging power strips into power strips, that room needs
            more outlets, not a bigger strip.
          </p>

        </div>
      </section>

      <ServicePhotoBand />

      <section className="py-14">
        <div className="container-page max-w-4xl">
          <h2 className="mt-12 section-title text-brand-700">Switch & Outlet FAQs</h2>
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
            <h2 className="text-2xl font-extrabold sm:text-3xl">Schedule Switch & Outlet Service Today</h2>
            <p className="mx-auto mt-3 max-w-xl text-[15px] leading-relaxed text-brand-100">
              Need outlets added or switches repaired? {site.name} serves {site.serviceArea}. Call now or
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

      <ServiceSections service="switches-outlets">
        {/* Switches & outlets by neighborhood — links DOWN to location pages */}
        <section className="py-16">
          <div className="container-page max-w-4xl">
            <h2 className="section-title text-brand-700">Switches & outlets by neighborhood</h2>
            <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
              We install and repair switches and outlets across {site.serviceArea},{' '}
              {locations.filter((l) => switchesOutletsCopy[l.slug]).length} neighborhoods and counting.
              Find yours below for local detail on the homes and wiring in your area.
            </p>
            <NeighborhoodLinks copy={switchesOutletsCopy} basePath="/services/switches-outlets" linkPrefix="Switches & outlets" />
          </div>
        </section>
      </ServiceSections>
    </>
  );
}
