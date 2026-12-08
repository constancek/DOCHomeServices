import type { LocationServiceCopy } from '@/components/LocationServicePage';
import { DEPLOYED_LOCATION_SLUGS } from '@/content/locations';
import { afterFloodPilot } from './after-flood-plumbing-pilot';

// Every town page is one-format copy (Dec 7, 2026), wired in by
// after-flood-plumbing-pilot/build-index.mjs. No page for Queensgate
// (industrial) or English Woods (all CMHA housing).
const all: Record<string, LocationServiceCopy> = { ...afterFloodPilot };

// Dev shows every town; production build ships only the DEPLOYED_LOCATION_SLUGS cohort.
export const afterFloodPlumbingCopy: Record<string, LocationServiceCopy> =
  process.env.NODE_ENV === 'development'
    ? all
    : Object.fromEntries(DEPLOYED_LOCATION_SLUGS.filter((s) => all[s]).map((s) => [s, all[s]]));
