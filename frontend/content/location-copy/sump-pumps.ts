import type { LocationServiceCopy } from '@/components/LocationServicePage';
import { DEPLOYED_LOCATION_SLUGS } from '@/content/locations';
import { sumpPumpsPilot } from './sump-pumps-pilot';

// Every town page is one-format copy (Dec 5, 2026), wired in by
// sump-pumps-pilot/build-index.mjs. No page for Queensgate (industrial) or
// English Woods (all CMHA housing).
const all: Record<string, LocationServiceCopy> = { ...sumpPumpsPilot };

// Dev shows every town; production build ships only the DEPLOYED_LOCATION_SLUGS cohort.
export const sumpPumpsCopy: Record<string, LocationServiceCopy> =
  process.env.NODE_ENV === 'development'
    ? all
    : Object.fromEntries(DEPLOYED_LOCATION_SLUGS.filter((s) => all[s]).map((s) => [s, all[s]]));
