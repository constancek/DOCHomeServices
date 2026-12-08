'use client';

import type { CSSProperties } from 'react';
import Link from 'next/link';
import SlideInRight from '@/components/SlideInRight';
import { services } from '@/content/services';

// Bulldog cartoon for each service category. The service name is drawn into
// each image, so the cards carry no separate text label.
// `color` is sampled from each cartoon's title lettering and drives the card's
// outline and glow; `tint` is a light shade of it for the card's background.
const cartoons: Record<
  string,
  { src: string; width: number; height: number; alt: string; color: string; tint: string }
> = {
  Cooling: {
    src: '/services/cartoons/cooling.webp',
    color: '#1fbfe0',
    tint: '#dcf5fb',
    width: 329,
    height: 428,
    alt: 'Degree of Comfort bulldog technician with AC gauges: Cooling services',
  },
  Heating: {
    src: '/services/cartoons/heating.webp',
    color: '#ea8a1f',
    tint: '#fdeedd',
    width: 317,
    height: 427,
    alt: 'Degree of Comfort bulldog technician beside a furnace: Heating services',
  },
  Plumbing: {
    src: '/services/cartoons/plumbing.webp',
    color: '#e2512b',
    tint: '#fce4dc',
    width: 318,
    height: 426,
    alt: 'Degree of Comfort bulldog technician with a pipe wrench and plunger: Plumbing services',
  },
  Electrical: {
    src: '/services/cartoons/electrical.webp',
    color: '#e9be12',
    tint: '#fcf3cf',
    width: 313,
    height: 426,
    alt: 'Degree of Comfort bulldog technician at an electrical panel: Electrical services',
  },
};

export default function ServiceCartoonCards() {
  return (
    <section aria-labelledby="home-services-heading" className="bg-white py-10 sm:py-14">
      <div className="container-page">
        <h2
          id="home-services-heading"
          className="mb-6 text-center text-lg font-extrabold uppercase tracking-[0.18em] text-pink-500 sm:mb-8 sm:text-2xl"
        >
          Explore Our Services
        </h2>
        <div className="grid grid-cols-2 gap-5 sm:gap-8 lg:grid-cols-4 lg:gap-12">
          {services.map((s, i) => {
            const c = cartoons[s.category];
            return (
              <SlideInRight key={s.slug} delay={i * 120} className="flex">
                <Link
                  href={`/services/${s.slug}`}
                  // An empty touch listener lets iPhone Safari show the active (tap) style.
                  onTouchStart={() => {}}
                  style={
                    {
                      '--card-color': c.color,
                      background: `linear-gradient(160deg, ${c.tint} 0%, #ffffff 80%)`,
                    } as CSSProperties
                  }
                  className="group flex w-full items-center justify-center rounded-2xl border-2 border-[color:var(--card-color)] p-4 shadow-[0_0_14px_-2px_var(--card-color)] transition duration-300 ease-out [@media(hover:hover)]:hover:-translate-y-2 [@media(hover:hover)]:hover:scale-[1.06] [@media(hover:hover)]:hover:shadow-[0_12px_36px_-4px_var(--card-color)] active:-translate-y-2 active:scale-[1.06] active:shadow-[0_12px_36px_-4px_var(--card-color)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[color:var(--card-color)] focus-visible:ring-offset-2 sm:p-6"
                >
                  {/* The dog floats gently on this wrapper; the image inside keeps its
                      own hover/tap zoom. Each dog starts later so they don't bob in sync. */}
                  <span
                    style={{ animationDelay: `${i * 0.9}s` }}
                    className="flex w-full justify-center motion-safe:animate-float-sm"
                  >
                    <img
                      src={c.src}
                      alt={c.alt}
                      width={c.width}
                      height={c.height}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[3/4] h-auto w-full max-w-[240px] object-contain transition duration-300 ease-out [@media(hover:hover)]:group-hover:scale-105 group-active:scale-105"
                    />
                  </span>
                </Link>
              </SlideInRight>
            );
          })}
        </div>
      </div>
    </section>
  );
}
