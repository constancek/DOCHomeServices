import type { LocationServiceCopy } from '@/components/LocationServicePage';
import { DEPLOYED_LOCATION_SLUGS } from '@/content/locations';
import { part1 } from './sewer-backup-repair-parts/part1';
import { part2 } from './sewer-backup-repair-parts/part2';
import { part3 } from './sewer-backup-repair-parts/part3';
import { part4 } from './sewer-backup-repair-parts/part4';
import { part5 } from './sewer-backup-repair-parts/part5';
import { part6 } from './sewer-backup-repair-parts/part6';
// Fully localized towns (one format), wired in by sewer-backup-repair-pilot/build-index.mjs.
import { sewerBackupRepairPilot } from './sewer-backup-repair-pilot';

// Per-neighborhood sewer backup repair copy, drafted from each neighborhood's
// real local facts in content/locations.ts.
const all: Record<string, LocationServiceCopy> = {
  ...part1,
  ...part2,
  ...part3,
  ...part4,
  ...part5,
  ...part6,
  ...sewerBackupRepairPilot,
};

// Dev shows all 170; production build ships only the DEPLOYED_LOCATION_SLUGS cohort.
export const sewerBackupRepairCopy: Record<string, LocationServiceCopy> =
  process.env.NODE_ENV === 'development'
    ? all
    : Object.fromEntries(DEPLOYED_LOCATION_SLUGS.filter((s) => all[s]).map((s) => [s, all[s]]));
