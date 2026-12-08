import type { LocationServiceCopy } from '@/components/LocationServicePage';
import { DEPLOYED_LOCATION_SLUGS } from '@/content/locations';
import { waterDamagePilot } from './water-damage-restoration-pilot';

// Every town page is one-format copy (Dec 8, 2026), wired in by
// water-damage-restoration-pilot/build-index.mjs. No page for Queensgate
// (industrial) or English Woods (all CMHA housing).
const all: Record<string, LocationServiceCopy> = { ...waterDamagePilot };

// Dev shows every town; production build ships only the DEPLOYED_LOCATION_SLUGS cohort.
export const waterDamageRestorationCopy: Record<string, LocationServiceCopy> =
  process.env.NODE_ENV === 'development'
    ? all
    : Object.fromEntries(DEPLOYED_LOCATION_SLUGS.filter((s) => all[s]).map((s) => [s, all[s]]));
