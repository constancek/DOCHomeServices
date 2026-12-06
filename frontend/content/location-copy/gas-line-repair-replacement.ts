import type { LocationServiceCopy } from '@/components/LocationServicePage';
import { DEPLOYED_LOCATION_SLUGS } from '@/content/locations';
import { gasLinePilot } from './gas-line-repair-replacement-pilot';

// Every town page is one-format copy (Dec 6, 2026), wired in by
// gas-line-repair-replacement-pilot/build-index.mjs. No page for Queensgate
// (industrial) or English Woods (all CMHA housing).
const all: Record<string, LocationServiceCopy> = { ...gasLinePilot };

// Dev shows every town; production build ships only the DEPLOYED_LOCATION_SLUGS cohort.
export const gasLineCopy: Record<string, LocationServiceCopy> =
  process.env.NODE_ENV === 'development'
    ? all
    : Object.fromEntries(DEPLOYED_LOCATION_SLUGS.filter((s) => all[s]).map((s) => [s, all[s]]));
