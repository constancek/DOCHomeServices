import type { LocationServiceCopy } from '@/components/LocationServicePage';
import { DEPLOYED_LOCATION_SLUGS } from '@/content/locations';
import { part1 } from './pipe-repair-replacement-parts/part1';
import { part2 } from './pipe-repair-replacement-parts/part2';
import { part3 } from './pipe-repair-replacement-parts/part3';
import { part4 } from './pipe-repair-replacement-parts/part4';
import { part5 } from './pipe-repair-replacement-parts/part5';
import { part6 } from './pipe-repair-replacement-parts/part6';
// Fully localized towns (one format), wired in by pipe-repair-replacement-pilot/build-index.mjs.
import { pipeRepairReplacementPilot } from './pipe-repair-replacement-pilot';

// Per-neighborhood, pipe-repair-specific copy, drafted from each
// neighborhood's real local facts in content/locations.ts.
const all: Record<string, LocationServiceCopy> = {
  ...part1,
  ...part2,
  ...part3,
  ...part4,
  ...part5,
  ...part6,
  ...pipeRepairReplacementPilot,
};

// Dev shows all 170; production build ships only the DEPLOYED_LOCATION_SLUGS cohort.
export const pipeRepairCopy: Record<string, LocationServiceCopy> =
  process.env.NODE_ENV === 'development'
    ? all
    : Object.fromEntries(DEPLOYED_LOCATION_SLUGS.filter((s) => all[s]).map((s) => [s, all[s]]));
