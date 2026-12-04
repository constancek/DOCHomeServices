import type { LocationServiceCopy } from '@/components/LocationServicePage';
import { DEPLOYED_LOCATION_SLUGS } from '@/content/locations';
import { leakDetectionRepairPilot } from './leak-detection-repair-pilot';

// Leak Detection & Repair replaced the separate Leak Detection and Leak Repair
// services (Dec 3, 2026); the old URLs redirect here (vercel.json). Every town
// page is one-format copy, wired in by leak-detection-repair-pilot/build-index.mjs.
// No page for Queensgate (industrial) or English Woods (all CMHA housing).
const all: Record<string, LocationServiceCopy> = { ...leakDetectionRepairPilot };

// Dev shows every town; production build ships only the DEPLOYED_LOCATION_SLUGS cohort.
export const leakDetectionRepairCopy: Record<string, LocationServiceCopy> =
  process.env.NODE_ENV === 'development'
    ? all
    : Object.fromEntries(DEPLOYED_LOCATION_SLUGS.filter((s) => all[s]).map((s) => [s, all[s]]));
