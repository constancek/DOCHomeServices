import type { Metadata } from 'next';
import { withSocial } from '@/lib/seo';
import { notFound } from 'next/navigation';
import LocationServicePage, { type ServiceLocationConfig } from '@/components/LocationServicePage';
import { getLocation, getNearby, locations } from '@/content/locations';
import { leakDetectionRepairCopy } from '@/content/location-copy/leak-detection-repair';
import { site } from '@/content/site';

const config: ServiceLocationConfig = {
  slug: 'leak-detection-repair',
  serviceName: 'Leak Detection & Repair',
  localHeadingName: 'Leak Detection and Repair',
  emergencyHeadingName: 'Leak Repair',
  eyebrow: 'Plumbing',
  hubLabel: 'Leak Detection & Repair',
  parentCrumb: { label: 'Plumbing', href: '/services/plumbing' },
  businessType: 'Plumber',
  schemaServiceType: 'Leak Detection and Repair',
  ctaLine: 'Leak in {neighborhood}? Call for same-day service',
  heroImage: '/services/leak-hero.webp',
  introHeading: 'Leak Detection & Repair in {neighborhood}',
  introParagraphs: [
    'The worst leaks are the ones you can’t see: behind a wall, under the slab or inside a ceiling. {brand} finds them for homeowners in {place} with acoustic, thermal and camera tools, then repairs the leak at the source.',
    'Our licensed plumbers explain what we found and the flat-rate price before any work begins, and pressure-test the line once the repair is done.',
  ],
  sidebarSections: [
    {
      title: 'How We Find and Fix Leaks',
      body: [
        'We start with what you have noticed, then use acoustic sensors, thermal cameras and moisture meters to pinpoint the leak before we open anything.',
        'We repair the part that failed, not just the stain, so the same leak doesn’t come back.',
      ],
    },
  ],
  relatedCards: [
    { slug: 'pipe-repair-replacement', title: 'Pipe Repair & Replacement' },
    { slug: 'plumbing-repair', title: 'Plumbing Repair' },
    { slug: 'water-damage-restoration', title: 'Water Damage Restoration' },
    { slug: 'emergency-plumbing', title: 'Emergency Plumbing' },
  ],
  band1Image: '/services/leak-signs.webp',
  band1Heading: 'Signs of a Hidden Leak in {neighborhood}',
  commonSituations: [
    'A sudden or unexplained jump in your water bill',
    'Water stains, bubbling paint or discoloration on walls and ceilings',
    'Damp spots, warped flooring or soft areas around fixtures',
    'The sound of running water when everything is off',
  ],
  trustedBanner: 'Your Local & Trusted Leak Detection and Repair Pros in {neighborhood}',
  band2Image: '/services/leak-tools.webp',
  band2Heading: 'What to Expect From Leak Detection and Repair in {neighborhood}',
  band2Paragraphs: [
    'We listen to what you have noticed, check the visible plumbing and the spots that are easy to overlook, then use acoustic, thermal and camera tools to pinpoint the leak without needless demolition.',
    'Once the leak is located, you hear the repair plan and the flat-rate price before we begin. We fix it, pressure-test the line and confirm the leak is gone before we leave.',
  ],
  proseSections: [
    { title: 'How We Find Hidden Leaks in {neighborhood}', body: 'Acoustic sensors, thermal imaging, moisture meters and pipe cameras locate the exact spot, so the repair is targeted and the mess stays small.' },
    { title: 'Leak Repair in {neighborhood}', body: 'We repair or replace the failed joint or section of pipe, pressure-test the line and confirm the leak is gone.' },
  ],
  whyTitle: 'Why Homeowners in {neighborhood} Call Us for Leak Detection and Repair',
  whyParagraph: 'We find leaks with acoustic and thermal equipment and a camera, so nobody guesses or opens a wall to look. Most leak calls are handled the same day, and you approve a flat price before we start.',
  proofQuote:
    'Our water bill doubled with no explanation. They listened around the house, used the acoustic gear, and found a supply line leaking under the slab. Pinpointed it exactly, opened up only that spot, and fixed it the same week. No guesswork.',
  sharedFaqs: [
    { q: 'How does leak detection work?', a: 'We use acoustic listening devices, thermal imaging, moisture meters, pressure tests and pipe cameras to pinpoint a leak’s exact location before opening anything up, so the repair is targeted and the mess stays small.' },
    { q: 'What should I do if I suspect a water leak in my home?', a: 'If the leak is active, shut off the main water supply and stay off the affected fixtures, then call us. The sooner we find the source, the less damage it does.' },
    { q: 'What does a pipe leak repair involve?', a: 'We locate the leak, repair or replace the damaged section of pipe or the failed joint, pressure-test the line, and confirm everything is sealed before we finish.' },
  ],
  steps: {
    heading: 'What to Expect From Leak Detection and Repair in {neighborhood}',
    items: [
      { icon: 'search', title: 'We Pinpoint the Leak', text: 'Acoustic, thermal and camera tools find the exact spot before anything is opened, so the hole stays small.' },
      { icon: 'fileDollar', title: 'You Approve the Flat Rate', text: 'You hear what failed, the repair plan and the price before any work starts.' },
      { icon: 'gauge', title: 'Repaired and Pressure-Tested', text: 'We fix the joint or pipe that failed, pressure-test the line and confirm the leak is gone.' },
    ],
  },
  related: [
    { label: 'Leak Detection & Repair (overview)', href: '/services/leak-detection-repair' },
    { label: 'Pipe Repair & Replacement', href: '/services/pipe-repair-replacement' },
    { label: 'Plumbing Repair', href: '/services/plumbing-repair' },
    { label: 'Water Damage Restoration', href: '/services/water-damage-restoration' },
    { label: 'Emergency Plumbing', href: '/services/emergency-plumbing' },
  ],
};

export function generateStaticParams() {
  return locations.filter((l) => leakDetectionRepairCopy[l.slug]).map((l) => ({ location: l.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ location: string }>;
}): Promise<Metadata> {
  const { location } = await params;
  const loc = getLocation(location);
  if (!loc) return {};
  const place = loc.city ? `${loc.neighborhood}, ${loc.city}, ${loc.state}` : `${loc.neighborhood}, ${loc.state}`;
  return withSocial({
    title: `Leak Detection & Repair in ${loc.neighborhood}, ${loc.state}`,
    description: `Leak detection and repair in ${place}. Hidden pipe and slab leaks found with acoustic and thermal tools, fixed at the source. Flat-rate pricing, same-day service. Call ${site.primaryPhone.number}.`,
    alternates: { canonical: `/services/leak-detection-repair/${loc.slug}` },
    openGraph: {
      title: `Leak Detection & Repair in ${place} | ${site.name}`,
      description: `Licensed leak detection and repair serving ${place} and nearby areas.`,
    },
  });
}

export default async function LeakDetectionRepairLocationPage({
  params,
}: {
  params: Promise<{ location: string }>;
}) {
  const { location } = await params;
  const loc = getLocation(location);
  if (!loc) notFound();
  const copy = leakDetectionRepairCopy[loc.slug];
  if (!copy) notFound();
  const nearby = getNearby(loc);

  return <LocationServicePage config={config} loc={loc} copy={copy} nearby={nearby} />;
}
