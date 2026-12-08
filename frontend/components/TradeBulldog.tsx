'use client';

import { usePathname } from 'next/navigation';
import { serviceMenu } from '@/content/servicePages';

// Picks the bulldog cartoon for the trade of the current service page
// (/services/<slug> and /services/<slug>/<town>). Pages outside a trade keep
// the plain bulldog.
const cartoons: Record<string, { src: string; width: number; height: number}> = {
  'Plumbing Services': {
    src: '/services/cartoons/plumbing.webp',
    width: 318,
    height: 426,
  },
  'Heating Services': {
    src: '/services/cartoons/heating.webp',
    width: 317,
    height: 427,
  },
  'Air Conditioning Services': {
    src: '/services/cartoons/cooling.webp',
    width: 329,
    height: 428,
  },
  'Electrical Services': {
    src: '/services/cartoons/electrical.webp',
    width: 313,
    height: 426,
  },
};

function tradeFor(pathname: string | null) {
  const slug = pathname?.split('/')[2];
  if (!pathname?.startsWith('/services/') || !slug) return undefined;
  // Indoor Air Quality sits under both Heating and AC in the menu; it shows the cooling dog.
  if (slug === 'indoor-air-quality') return cartoons['Air Conditioning Services'];
  const href = `/services/${slug}`;
  const group = serviceMenu.find((g) => g.href === href || g.items.some((i) => i.href === href));
  return group ? cartoons[group.category] : undefined;
}

export default function TradeBulldog({ className, lazy = true }: { className?: string; lazy?: boolean }) {
  const c = tradeFor(usePathname());
  return (
    <img
      src={c?.src ?? '/bulldog.webp'}
      alt=""
      aria-hidden="true"
      width={c?.width ?? 768}
      height={c?.height ?? 768}
      loading={lazy ? 'lazy' : undefined}
      decoding="async"
      className={className}
    />
  );
}
