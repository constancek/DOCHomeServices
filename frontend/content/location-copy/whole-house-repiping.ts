import type { LocationServiceCopy } from '@/components/LocationServicePage';
import { DEPLOYED_LOCATION_SLUGS } from '@/content/locations';
import { part1 } from './whole-house-repiping-parts/part1';
import { part2 } from './whole-house-repiping-parts/part2';
import { part3 } from './whole-house-repiping-parts/part3';
import { part4 } from './whole-house-repiping-parts/part4';
import { part5 } from './whole-house-repiping-parts/part5';
import { part6 } from './whole-house-repiping-parts/part6';
// Fully localized towns (one format), wired in by whole-house-repiping-pilot/build-index.mjs.
import { wholeHouseRepipingPilot } from './whole-house-repiping-pilot';

// Per-neighborhood, whole-house-repiping-specific copy, drafted from each
// neighborhood's real local facts in content/locations.ts.
const all: Record<string, LocationServiceCopy> = {
  ...part1,
  ...part2,
  ...part3,
  ...part4,
  ...part5,
  ...part6,
  ...wholeHouseRepipingPilot,
};

// Dev shows all 170; production build ships only the DEPLOYED_LOCATION_SLUGS cohort.
export const wholeHouseRepipingCopy: Record<string, LocationServiceCopy> =
  process.env.NODE_ENV === 'development'
    ? all
    : Object.fromEntries(DEPLOYED_LOCATION_SLUGS.filter((s) => all[s]).map((s) => [s, all[s]]));
