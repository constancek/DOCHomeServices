'use client';

import { useEffect, useRef, useState } from 'react';
import Icon from './Icon';
import { videoTestimonials } from '@/content/videoTestimonials';

// Video testimonials section: a blue band of numbered customer thumbnails
// (six visible, three on phones, looping, with arrows), then the selected customer's name,
// rating, and words beside their playable video. Driven by
// content/videoTestimonials.ts, the same source as /video-testimonials.
// Video bytes only download once the video scrolls into view (preload="none").
const ITEMS = videoTestimonials;
const N = ITEMS.length;
const STRIP_COUNT = Math.min(6, N);

export default function VideoTestimonials() {
  const [active, setActive] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  // The poster waits until the page has finished loading (or the section comes
  // near the screen, if that happens first), so it does not compete with the
  // hero photo for bandwidth on slow phones.
  const [near, setNear] = useState(false);

  useEffect(() => {
    const show = () => setNear(true);
    if (document.readyState === 'complete') {
      show();
      return;
    }
    window.addEventListener('load', show, { once: true });
    const el = sectionRef.current;
    const io =
      el && 'IntersectionObserver' in window
        ? new IntersectionObserver(([entry]) => entry.isIntersecting && show(), {
            rootMargin: '800px 0px',
          })
        : null;
    if (io && el) io.observe(el);
    return () => {
      window.removeEventListener('load', show);
      io?.disconnect();
    };
  }, []);

  // Plays the selected video muted (controls let visitors unmute) while it is
  // on screen and pauses it when it leaves. Re-attaches when a new customer is
  // picked, so their video starts straight away. Skipped for reduced motion.
  useEffect(() => {
    const el = videoRef.current;
    if (!el || !('IntersectionObserver' in window)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.play().catch(() => {});
        else el.pause();
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [active]);

  // The strip opens on the first testimonial. The arrows walk it one
  // tile at a time and wrap at either end; clicking a tile selects it.
  const [stripStart, setStripStart] = useState(0);
  const strip = Array.from({ length: STRIP_COUNT }, (_, k) => (stripStart + k) % N);
  const scrollStrip = (dir: number) => setStripStart((s) => (s + dir + N) % N);

  function select(i: number) {
    setActive(i);
  }

  const t = ITEMS[active];
  if (!t) return null;

  return (
    <section ref={sectionRef} className="cv-auto bg-cream py-14 sm:py-16">
      <div className="container-page">
        <div className="text-center">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-pink-500">
            In Their Own Words
          </p>
          <h2 className="mt-2 font-display text-3xl font-black text-brand-700 sm:text-4xl">
            Video Testimonials
          </h2>
        </div>

        {/* Below lg the layout stacks: heading, thumbnail band, video, then the
            quote. The grid uses display:contents there so its children can be
            reordered; from lg up it is the normal two-column grid. */}
        <div className="flex flex-col">
        {/* Thumbnail band: number badges sit on the band's top edge, all in
            one line; thumbnails are spread evenly and the selected one is larger. */}
        <div className="order-1 -mx-5 mt-12 flex items-center gap-0.5 bg-[#1a3aa6] px-2 pb-5 sm:mx-0 sm:gap-6 sm:rounded-2xl sm:px-8 sm:pb-7 lg:order-none">
          <button
            type="button"
            onClick={() => scrollStrip(-1)}
            aria-label="Scroll testimonials left"
            className="mt-3 grid h-8 w-8 flex-shrink-0 place-items-center text-white transition sm:mt-4 sm:h-10 sm:w-10 sm:rounded-full sm:border-2 sm:border-white sm:hover:bg-white sm:hover:text-[#1a3aa6]"
          >
            <Icon name="chevron" className="h-4 w-4 rotate-180" />
          </button>

          <div className="flex flex-1 items-start justify-between">
            {strip.map((idx, k) => {
              const item = ITEMS[idx];
              const isActive = idx === active;
              return (
                <button
                  key={`${idx}-${k}`}
                  type="button"
                  onClick={() => select(idx)}
                  aria-label={`Show testimonial from ${item.name}`}
                  aria-current={isActive}
                  className={`group flex-shrink-0 flex-col items-center transition-transform duration-200 ease-out hover:-translate-y-1 focus-visible:-translate-y-1 motion-reduce:transition-none ${k >= 3 ? 'hidden sm:flex' : 'flex'}`}
                >
                  <span className="-mt-2.5 whitespace-nowrap rounded-full bg-pink-500 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white ring-2 ring-[#1a3aa6] sm:-mt-3.5 sm:px-3 sm:py-1 sm:text-xs">
                    {item.name.split(' ')[0]}
                  </span>
                  {/* Every thumbnail is the same size; only the white outline
                      moves to the selected one. */}
                  <span className="mt-3 flex items-center p-1 sm:mt-5">
                    <span
                      className={`block h-[min(21vw,96px)] w-[min(21vw,96px)] overflow-hidden rounded-xl ring-2 ring-offset-2 ring-offset-[#1a3aa6] transition duration-200 ease-out group-hover:scale-105 group-hover:shadow-[0_12px_24px_rgba(0,0,0,0.35)] group-focus-visible:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100 sm:h-[100px] sm:w-[100px] sm:rounded-2xl sm:ring-[3px] ${
                        isActive ? 'ring-white' : 'ring-transparent'
                      }`}
                    >
                      <img
                        src={item.avatar ?? item.poster}
                        alt=""
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => scrollStrip(1)}
            aria-label="Scroll testimonials right"
            className="mt-3 grid h-8 w-8 flex-shrink-0 place-items-center text-white transition sm:mt-4 sm:h-10 sm:w-10 sm:rounded-full sm:border-2 sm:border-white sm:hover:bg-white sm:hover:text-[#1a3aa6]"
          >
            <Icon name="chevron" className="h-4 w-4" />
          </button>
        </div>

        {/* Selected testimonial */}
        <div className="max-lg:contents lg:mt-10 lg:grid lg:grid-cols-[1fr_300px] lg:items-start lg:gap-10">
          <div className="order-3 mt-10 lg:order-none lg:mt-0">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-2xl font-black uppercase text-pink-500 sm:text-3xl">
                  {t.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-ink/50">{t.location}</p>
              </div>
              <div className="flex gap-1" role="img" aria-label={`${t.rating} out of 5 stars`}>
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Icon key={i} name="star" className="h-5 w-5 fill-pink-500 text-pink-500" />
                ))}
              </div>
            </div>
            <blockquote className="mt-5 text-[16px] leading-relaxed text-ink/75">
              &ldquo;{t.quote}&rdquo;
            </blockquote>
            <div className="mt-8 flex items-center gap-2" aria-hidden>
              <span className="h-[3px] w-8 rounded-full bg-pink-500" />
              <span className="h-[3px] w-3 rounded-full bg-pink-500" />
              <span className="h-[3px] w-3 rounded-full bg-pink-500" />
              <span className="h-[3px] w-3 rounded-full bg-pink-500" />
            </div>
          </div>

          <div className="relative order-2 mx-auto mt-8 aspect-[9/16] w-full max-w-[300px] lg:order-none lg:mt-0 overflow-hidden rounded-2xl bg-brand-900 shadow-2xl">
            <video
              key={active}
              ref={videoRef}
              src={t.video}
              poster={near ? t.poster : undefined}
              className="h-full w-full object-cover"
              aria-label={`Video testimonial from ${t.name}`}
              muted
              loop
              playsInline
              preload="none"
              controls
            />
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}
