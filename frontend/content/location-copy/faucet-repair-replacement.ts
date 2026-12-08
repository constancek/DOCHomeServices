import type { LocationServiceCopy } from '@/components/LocationServicePage';
import { DEPLOYED_LOCATION_SLUGS } from '@/content/locations';
import { faucetRepairReplacementPilot } from './faucet-repair-replacement-pilot';

// Every town page is one-format copy (Dec 4, 2026), wired in by
// faucet-repair-replacement-pilot/build-index.mjs. No page for Queensgate
// (industrial) or English Woods (all CMHA housing).
const all: Record<string, LocationServiceCopy> = { ...faucetRepairReplacementPilot };

// Dev shows every town; production build ships only the DEPLOYED_LOCATION_SLUGS cohort.
export const faucetCopy: Record<string, LocationServiceCopy> =
  process.env.NODE_ENV === 'development'
    ? all
    : Object.fromEntries(DEPLOYED_LOCATION_SLUGS.filter((s) => all[s]).map((s) => [s, all[s]]));
