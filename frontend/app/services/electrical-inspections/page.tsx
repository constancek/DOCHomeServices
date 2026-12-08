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
import { electricalInspectionsCopy } from '@/content/location-copy/electrical-inspections';
import { withSocial } from '@/lib/seo';

export const metadata: Metadata = withSocial({
  title: 'Electrical Inspections',
  description: `Professional electrical inspections across ${site.serviceArea} from ${site.name}: panel, wiring, grounding, and safety-device checks with a detailed report. Licensed electricians.`,
  alternates: { canonical: '/services/electrical-inspections' },
});

const signs = [
  'Lights that flicker or dim',
  'Breakers that trip often',
  'Burning smells near outlets or switches',
  'Warm or discolored wall plates',
  'Buzzing sounds from the electrical panel',
  'Recent renovations or major upgrades',
];

const process = [
  { lead: 'Electrical Panel Inspection', text: 'We examine breaker condition, grounding, labeling, and signs of overheating.' },
  { lead: 'Wiring & Circuit Review', text: 'We check visible wiring and evaluate load balance across circuits.' },
  { lead: 'Outlet & Switch Testing', text: 'We test outlets and switches to confirm proper operation.' },
  { lead: 'Safety Device Verification', text: 'We confirm GFCI and AFCI protection where required.' },
  { lead: 'Code & Permit Review', text: 'If recent upgrades were completed, we verify compliance with building permits and safety standards.' },
];

const benefits = [
  'Identify aging or outdated wiring',
  'Find loose or overheated connections',
  'Ensure your electrical panel is working safely',
  'Confirm circuits are not overloaded',
  'Verify proper grounding',
  'Stay compliant with local code requirements',
];

const diyMisses = [
  'Loose connections inside the panel',
  'Double-tapped breakers',
  'Improper grounding',
  'Overloaded circuits',
  'Outdated equipment',
];

const diyRisks = [
  'Contact with live wiring',
  'Shock or burn injuries',
  'Arc flash exposure',
  'Misdiagnosed problems',
];

const commonIssues = [
  'Loose or deteriorating wiring',
  'Corroded breakers',
  'Aging panels',
  'Inadequate grounding',
  'Circuits carrying too much load',
  'Work completed without proper permits',
];

const whenToSchedule = [
  'Before buying or selling a home',
  'After major renovations',
  'When adding HVAC systems or large appliances',
  'After severe storms or lightning strikes',
  'If your home is more than 25 years old',
  'When upgrading your electrical panel',
];



const faqs = [
  { q: 'What is an electrical safety inspection?', a: 'It is a thorough check of your electrical system (panel, wiring, outlets, grounding, and protective devices) to find hazards and confirm code compliance. You receive a written report on the system’s condition.' },
  { q: 'How often should I have a home electrical inspection?', a: 'Every few years is reasonable for most homes, and it is smart to inspect before buying or selling, after major renovations, after a severe storm, or if your home is more than 25 years old.' },
  { q: 'What does a certified inspection include?', a: 'It covers the whole system, starting with a panel inspection and a review of the wiring and circuits. We then test outlets and switches, verify GFCI/AFCI protection, and finish with a code-and-permit review of any recent work.' },
  { q: 'What are the signs my home needs an inspection?', a: 'Flickering or dimming lights, frequent breaker trips, burning smells near outlets, warm or discolored wall plates, or a buzzing panel are all good reasons to schedule one.' },
  { q: 'How much will an inspection cost?', a: 'It depends on your home’s size and how much the inspection covers, since a bigger house or a wider scope takes more time to go through. Either way, we give you a flat-rate price up front, so you know the cost before we begin.' },
];

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: 'Electrical Inspections',
  description: 'Home electrical safety inspections covering panel, wiring, grounding, and protective devices.',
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
    { '@type': 'ListItem', position: 4, name: 'Electrical Inspections', item: `${site.url}/services/electrical-inspections/` },
  ],
};
const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

export default function ElectricalInspectionsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <LocationHero
        title={`Electrical Inspections in ${site.serviceArea}`}
        image="/services/inspect-hero.webp"
        imageAlt="Electrician inspecting an electrical panel"
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
          { label: 'Electrical', href: '/services/electrical' },
          { label: 'Electrical Inspections' },
        ]}
      />

      {/* Intro + sidebar */}
      <section className="py-16">
        <MainWithSidebar mascot couponTitle="Any Electrical Service">
          {/* One-format top section: local pros + emergency, one paragraph each */}
          <h2 className="section-title text-brand-700">
            Local Electrical Inspection Pros Who Know {site.serviceArea}
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            An electrical inspection across {site.serviceArea} usually starts at the panel and what has
            been added to it over the years, because every new circuit changes the load the panel
            carries. We open the panel, check the grounding, then work out through the house testing
            outlets and switches and confirming GFCI and AFCI protection where code calls for it.
            Homes more than 25 years old get the closest look, since their wiring went in under older
            rules, and so does any wiring that went in during a renovation without permits. Everything
            we find goes into a written report, and any repair on it is priced before we touch it.
          </p>

          <h2 className="mt-10 section-title text-brand-700">
            Professional Electrical Inspections
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Your home’s electrical system powers everything you use each day, from lights and
            appliances to HVAC and smart devices, and every one of them depends on safe wiring
            and a working panel.
          </p>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Over time, wiring and breakers wear down, connections loosen, and panels age, mostly
            out of sight behind walls and panel covers. Because nobody sees that wear happening, a
            loose connection or a tired breaker can keep getting worse until it becomes a serious
            safety risk, and an inspection is how those small issues get found early.
          </p>

          <h3 className="mt-8 font-display text-2xl font-black uppercase leading-tight text-brand-600">
            Benefits of Routine Electrical Inspections
          </h3>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Electrical failures are a leading cause of house fires, and many of them begin with small
            problems that build up over time, which is why routine checks do so much to reduce safety
            risks. Scheduling regular service helps you:
          </p>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {benefits.map((b) => (
              <li key={b} className="flex items-start gap-2.5 text-[17px] leading-relaxed text-ink/75">
                <Icon name="check" className="mt-0.5 h-5 w-5 flex-shrink-0 text-lime-500" />
                {b}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Electrical problems are not always visible. A professional inspection looks beyond surface
            issues, checking internal components and protective devices homeowners cannot easily
            access, and fixing small issues early often prevents larger repairs and extends the life
            of your system.
          </p>
        </MainWithSidebar>
      </section>

      {/* Band: Signs you need an inspection (photo left) */}
      <section className="bg-hero-pink text-white">
        <div className="container-page grid items-center gap-8 py-14 lg:grid-cols-2 lg:py-16">
          <div
            className="aspect-[4/3] rounded-2xl bg-white/15 bg-cover bg-center lg:aspect-auto lg:min-h-[14rem] lg:self-stretch"
            style={{ backgroundImage: 'url(/services/electrical-inspections.webp)' }}
            role="img"
            aria-label="Electrician performing an inspection"
          />
          <div>
            <h2 className="section-title">
              Signs You Need an Electrical Inspection
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              Some warning signs should never be ignored, because what you see at a light or an
              outlet often points to a deeper concern inside the panel or the walls. Schedule service
              if you notice:
            </p>
            <ul className="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-2">
              {signs.map((s) => (
                <li key={s} className="flex gap-3 text-base font-medium leading-snug">
                  <span className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-white" />
                  {s}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              Homes more than 25 years old may also benefit, since electrical codes change over time
              and older systems may not meet today’s safety standards. Even if everything appears to
              work, regular checks confirm your system is operating safely.
            </p>
          </div>
        </div>
      </section>

      {/* Band: The inspection process (photo right) */}
      <section className="bg-hero-pink text-white">
        <div className="container-page grid items-center gap-8 py-14 lg:grid-cols-2 lg:py-16">
          <div className="lg:order-1">
            <h2 className="section-title">
              The Electrical Inspection Process
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              We follow a clear, step-by-step process and use a detailed inspection checklist so
              nothing important is missed. Our service includes:
            </p>
            <ul className="mt-4 space-y-2">
              {process.map((p) => (
                <li key={p.lead} className="flex gap-2.5 text-base leading-relaxed text-white/90">
                  <span className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-white" />
                  <span>
                    <span className="font-bold text-white">{p.lead}:</span> {p.text}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              At the end of the visit, we explain our findings in simple terms, and if repairs are
              needed, we outline clear next steps.
            </p>
          </div>
          <div
            className="aspect-[4/3] rounded-2xl bg-white/15 bg-cover bg-center lg:order-2 lg:aspect-auto lg:min-h-[14rem] lg:self-stretch"
            style={{ backgroundImage: 'url(/services/faucet-expect.webp)' }}
            role="img"
            aria-label="Electrician reviewing inspection findings with a homeowner"
          />
        </div>
      </section>

      <ServiceReviews service="electrical-inspections" />

      {/* Orange call banner, right under the reviews and awards */}
      <section className="bg-hero-pink">
        <div className="container-page flex flex-col items-center gap-4 py-7 text-center text-white sm:flex-row sm:justify-between sm:text-left">
          <h2 className="font-display text-xl font-extrabold leading-tight sm:text-2xl">
            Need an electrical inspection in {site.serviceArea}?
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
          {/* Pro vs DIY */}
          <h2 className="section-title text-brand-700">Professional vs. DIY Electrical Inspection</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            It can be tempting to check outlets or breakers yourself, and a quick look may spot
            obvious damage, but it cannot uncover deeper problems. A licensed electrician checks
            the internal panel components and grounding systems that require training and safety
            precautions, along with code issues and hidden risks. DIY reviews often miss:
          </p>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {diyMisses.map((d) => (
              <li key={d} className="flex items-start gap-2.5 text-[17px] leading-relaxed text-ink/75">
                <Icon name="check" className="mt-0.5 h-5 w-5 flex-shrink-0 text-pink-500" />
                {d}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Each of these hides behind the panel cover or inside the circuit itself, so a
            professional inspection finds them safely and gives you written documentation of what
            was checked.
          </p>

          {/* Potential risks of DIY */}
          <h2 className="mt-12 section-title text-brand-700">Potential Risks of DIY Inspections</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Working inside an electrical panel without training can be dangerous. Possible hazards
            include:
          </p>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {diyRisks.map((d) => (
              <li key={d} className="flex items-start gap-2.5 text-[17px] leading-relaxed text-ink/75">
                <Icon name="check" className="mt-0.5 h-5 w-5 flex-shrink-0 text-pink-500" />
                {d}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            The first three can hurt you in a moment, and the last one leaves the real problem in
            place even after all that risk. Electrical systems are complex, and leaving the panel to
            a licensed electrician keeps you safe from both.
          </p>

          {/* Common issues */}
          <h2 className="mt-12 section-title text-brand-700">Common Issues an Inspection Uncovers</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">During service visits, electricians often discover:</p>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {commonIssues.map((c) => (
              <li key={c} className="flex items-start gap-2.5 text-[17px] leading-relaxed text-ink/75">
                <Icon name="check" className="mt-0.5 h-5 w-5 flex-shrink-0 text-pink-500" />
                {c}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Most of these start small and give little warning until a breaker trips or a plate
            turns warm, so correcting them once the inspection turns them up improves both the
            safety and the reliability of the whole system.
          </p>

          {/* When to schedule */}
          <h2 className="mt-12 section-title text-brand-700">When Should You Schedule an Inspection?</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            Inspections are not only for emergencies. Any time the house changes hands or the
            electrical load changes, a check confirms the system can handle it, which makes an
            inspection helpful in many situations:
          </p>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {whenToSchedule.map((w) => (
              <li key={w} className="flex items-start gap-2.5 text-[17px] leading-relaxed text-ink/75">
                <Icon name="check" className="mt-0.5 h-5 w-5 flex-shrink-0 text-pink-500" />
                {w}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">
            Real estate transactions often require proof that the electrical system is safe, and
            insurers may ask for documentation as well. A professional review puts that proof in
            writing and catches problems early, which protects the money you have in the house.
          </p>

          {/* Why us */}
          <h2 className="mt-12 section-title text-brand-700">Why Choose {site.name} for Electrical Inspections</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
            An inspection only helps if you understand the result, so our licensed electricians
            explain what they found in plain terms and put it in writing. With that written
            report, {site.name} lays out what needs fixing now and what can wait, so you can
            plan the repairs in order.
          </p>

        </div>
      </section>

      <ServicePhotoBand />

      <section className="py-14">
        <div className="container-page max-w-4xl">
          {/* FAQ */}
          <h2 className="mt-12 section-title text-brand-700">Electrical Inspection FAQs</h2>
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
            <h2 className="text-2xl font-extrabold sm:text-3xl">Schedule an Electrical Inspection Today</h2>
            <p className="mx-auto mt-3 max-w-xl text-[17px] leading-relaxed text-brand-100">
              If you have noticed warning signs, or you simply want reassurance about the wiring
              in your home, call now or request an estimate and we will set up the inspection.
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

      <ServiceSections service="electrical-inspections">
        {/* Electrical inspections by neighborhood — links DOWN to location pages */}
        <section className="py-16">
          <div className="container-page max-w-4xl">
            <h2 className="section-title text-brand-700">Electrical inspections by neighborhood</h2>
            <p className="mt-3 text-[17px] leading-relaxed text-ink/75">
              We inspect home electrical systems across {site.serviceArea}:{' '}
              {locations.filter((l) => electricalInspectionsCopy[l.slug]).length} neighborhoods and counting.
              Find yours below for local detail on the homes and systems in your area.
            </p>
            <NeighborhoodLinks copy={electricalInspectionsCopy} basePath="/services/electrical-inspections" linkPrefix="Electrical inspections" />
          </div>
        </section>
      </ServiceSections>
    </>
  );
}
