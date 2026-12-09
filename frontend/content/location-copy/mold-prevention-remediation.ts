import type { LocationServiceCopy } from '@/components/LocationServicePage';
import { DEPLOYED_LOCATION_SLUGS } from '@/content/locations';
import { moldPreventionRemediationPilot } from './mold-prevention-remediation-pilot';

// Every town page is one-format copy (Dec 9, 2026), wired in by
// mold-prevention-remediation-pilot/build-index.mjs. No page for Queensgate
// (industrial) or English Woods (all CMHA housing).
const all: Record<string, LocationServiceCopy> = { ...moldPreventionRemediationPilot };

// Dev shows every town; production build ships only the DEPLOYED_LOCATION_SLUGS cohort.
export const moldPreventionRemediationCopy: Record<string, LocationServiceCopy> =
  process.env.NODE_ENV === 'development'
    ? all
    : Object.fromEntries(DEPLOYED_LOCATION_SLUGS.filter((s) => all[s]).map((s) => [s, all[s]]));
