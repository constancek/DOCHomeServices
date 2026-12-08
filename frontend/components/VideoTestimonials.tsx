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
// The strip holds three copies of the list so it can scroll forever: it starts
// on the middle copy and quietly jumps back by one copy whenever it drifts
// into the first or last one.
const LOOP = [0, 1, 2].flatMap((copy) => ITEMS.map((_, i) => ({ copy, idx: i })));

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

  // Thumbnail strip: swipe on touch screens, click-and-drag with a mouse, or
  // use the arrows (one tile per click). It snaps to whole tiles and loops.
  const trackRef = useRef<HTMLDivElement>(null);
  const drag = useRef({ down: false, moved: false, startX: 0, startLeft: 0 });

  // Exact (fractional) tile width: on phones a tile is a third of the strip,
  // e.g. 102.33px. Rounding it would shift the strip a little on every loop
  // jump until the outline at the edge got cut off.
  const slotWidth = () =>
    trackRef.current?.firstElementChild?.getBoundingClientRect().width ?? 0;
  // Nearest scroll position that lines a tile up with the strip's edge.
  const aligned = (left: number) => {
    const slot = slotWidth();
    return slot ? Math.round(left / slot) * slot : left;
  };
  const copyWidth = () => slotWidth() * N;

  // Jump back into the middle copy without any visible movement.
  const recenter = () => {
    const el = trackRef.current;
    const w = copyWidth();
    if (!el || !w || drag.current.down) return;
    if (el.scrollLeft < w * 0.5) el.scrollLeft = aligned(el.scrollLeft + w);
    else if (el.scrollLeft > w * 1.5) el.scrollLeft = aligned(el.scrollLeft - w);
  };

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    let timer: ReturnType<typeof setTimeout>;
    const onScroll = () => {
      clearTimeout(timer);
      timer = setTimeout(recenter, 150);
    };
    // The section renders lazily (content-visibility), so the strip may have
    // no width yet. Park it on the middle copy once it does, and keep it on
    // whole tiles when the screen size changes.
    let lastSlot = 0;
    const ro = new ResizeObserver(() => {
      const slot = slotWidth();
      if (!slot || slot === lastSlot) return;
      const tile = lastSlot ? Math.round(el.scrollLeft / lastSlot) % N : 0;
      lastSlot = slot;
      el.scrollLeft = (N + tile) * slot;
    });
    ro.observe(el);
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      clearTimeout(timer);
      ro.disconnect();
      el.removeEventListener('scroll', onScroll);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const scrollStrip = (dir: number) => {
    recenter();
    const el = trackRef.current;
    if (!el) return;
    el.scrollTo({ left: aligned(el.scrollLeft) + dir * slotWidth(), behavior: 'smooth' });
  };

  // Mouse drag. Touch and pen use the browser's own swipe scrolling.
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    // Browsers ignore the starting position while the section is offscreen,
    // so make sure there is room to scroll both ways before any swipe or drag.
    recenter();
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    const el = trackRef.current;
    if (!el) return;
    drag.current = { down: true, moved: false, startX: e.clientX, startLeft: el.scrollLeft };
    el.style.scrollSnapType = 'none';
  };
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    const el = trackRef.current;
    if (!d.down || !el) return;
    const dx = e.clientX - d.startX;
    if (!d.moved && Math.abs(dx) > 5) {
      d.moved = true;
      el.setPointerCapture(e.pointerId);
      el.style.cursor = 'grabbing';
    }
    if (d.moved) {
      el.scrollLeft = d.startLeft - dx;
      // Keep looping mid-drag too.
      const w = copyWidth();
      if (el.scrollLeft < w * 0.5) { el.scrollLeft += w; d.startLeft += w; }
      else if (el.scrollLeft > w * 1.5) { el.scrollLeft -= w; d.startLeft -= w; }
    }
  };
  const endDrag = () => {
    const d = drag.current;
    const el = trackRef.current;
    if (!d.down || !el) return;
    d.down = false;
    el.style.cursor = '';
    el.scrollTo({ left: aligned(el.scrollLeft), behavior: 'smooth' });
    setTimeout(() => {
      el.style.scrollSnapType = '';
      recenter();
    }, 400);
  };
  // A drag that ends on a thumbnail must not count as a click on it.
  const onClickCapture = (e: React.MouseEvent) => {
    if (drag.current.moved) {
      e.preventDefault();
      e.stopPropagation();
      drag.current.moved = false;
    }
  };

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
        <div className="order-1 -mx-5 mt-12 flex items-center gap-0.5 bg-[#1a3aa6] px-1 pb-5 sm:mx-0 sm:gap-6 sm:rounded-2xl sm:px-8 sm:pb-7 lg:order-none">
          <button
            type="button"
            onClick={() => scrollStrip(-1)}
            aria-label="Scroll testimonials left"
            className="mt-3 grid h-8 w-7 flex-shrink-0 place-items-center text-white transition sm:mt-4 sm:h-10 sm:w-10 sm:rounded-full sm:border-2 sm:border-white sm:hover:bg-white sm:hover:text-[#1a3aa6]"
          >
            <Icon name="chevron" className="h-4 w-4 rotate-180" />
          </button>

          {/* Three tiles show on phones, six on desktop. The scroll area clips
              whatever sticks out of it, so the negative margins plus padding
              give it room above (name badges, which sit over the band's edge)
              and below (the hover lift, zoom and shadow). */}
          <div
            ref={trackRef}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            onClickCapture={onClickCapture}
            onDragStart={(e) => e.preventDefault()}
            className="-mb-10 -mt-6 flex min-w-0 flex-1 cursor-grab snap-x snap-mandatory items-start overflow-x-auto overscroll-x-contain pb-10 pt-6 select-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {LOOP.map(({ copy, idx }) => {
              const item = ITEMS[idx];
              const isActive = idx === active;
              const clone = copy !== 1;
              return (
                <button
                  key={`${copy}-${idx}`}
                  type="button"
                  onClick={() => select(idx)}
                  aria-label={`Show testimonial from ${item.name}`}
                  aria-current={isActive}
                  aria-hidden={clone || undefined}
                  tabIndex={clone ? -1 : undefined}
                  className="group flex shrink-0 basis-1/3 snap-start flex-col items-center transition-transform duration-200 ease-out hover:-translate-y-1 focus-visible:-translate-y-1 motion-reduce:transition-none sm:min-w-[116px] sm:basis-1/6"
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
                        draggable={false}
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
            className="mt-3 grid h-8 w-7 flex-shrink-0 place-items-center text-white transition sm:mt-4 sm:h-10 sm:w-10 sm:rounded-full sm:border-2 sm:border-white sm:hover:bg-white sm:hover:text-[#1a3aa6]"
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
