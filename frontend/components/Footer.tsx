import Link from 'next/link';
import Icon from './Icon';
import { site } from '@/content/site';
import { services } from '@/content/services';

const year = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="bg-navy-bar text-brand-100">
      <div className="container-page py-12">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-flex flex-col items-start gap-3">
              <img
                src="/mascot.webp"
                alt="Degree of Comfort mascot"
                width={112}
                height={112}
                className="h-28 w-28 flex-shrink-0 object-contain"
              />
              <span className="leading-none">
                <span className="block whitespace-nowrap font-logo text-xl font-black tracking-tight text-white">
                  Degree of Comfort
                </span>
                <span className="mt-1 block text-[9px] font-bold uppercase tracking-[0.16em] text-brand-300">
                  {site.tagline}
                </span>
              </span>
            </Link>

            <div className="mt-5 flex gap-2.5">
              {site.social.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#1877F2] py-2 pl-2.5 pr-5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#166FE5] hover:shadow-md"
                >
                  {/* Facebook's own button style: brand blue with the white mark
                      (the "f" is cut out, so the blue shows through). */}
                  <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6 shrink-0">
                    <path
                      fill="#fff"
                      d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.24 2.68.24v2.96H15.83c-1.49 0-1.95.93-1.95 1.88v2.26h3.32l-.53 3.49h-2.79V24C19.61 23.1 24 18.1 24 12.07z"
                    />
                  </svg>
                  {site.name} on {s.label}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display text-lg font-extrabold uppercase tracking-wide text-gold-500">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a href={site.primaryPhone.href} className="flex items-center gap-2.5 transition hover:text-white">
                  <Icon name="phone" className="h-4 w-4 flex-shrink-0 text-brand-300" />
                  <span className="font-semibold text-white">{site.primaryPhone.number}</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="flex items-center gap-2.5 transition hover:text-white">
                  <Icon name="mail" className="h-4 w-4 flex-shrink-0 text-brand-300" />
                  <span className="break-all">{site.email}</span>
                </a>
              </li>
              <li>
                <a href={site.offices[0].mapHref} className="flex items-center gap-2.5 transition hover:text-white">
                  <Icon name="pin" className="h-4 w-4 flex-shrink-0 text-brand-300" />
                  <address className="not-italic">{site.offices[0].full}</address>
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Icon name="clock" className="h-4 w-4 flex-shrink-0 text-brand-300" />
                <span>{site.hours}</span>
              </li>
            </ul>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-display text-lg font-extrabold uppercase tracking-wide text-gold-500">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="transition hover:text-white">
                    {s.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/blog" className="transition hover:text-white">
                  Blog
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-3 py-5 text-xs text-brand-300 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <div className="flex gap-4">
            <Link href="/sitemap.xml" className="transition hover:text-white">
              Site Map
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
