import * as migration_20260903_064137 from './20260903_064137';
import * as migration_20260916_075638 from './20260916_075638';

export const migrations = [
  {
    up: migration_20260903_064137.up,
    down: migration_20260903_064137.down,
    name: '20260903_064137',
  },
  {
    up: migration_20260916_075638.up,
    down: migration_20260916_075638.down,
    name: '20260916_075638'
  },
];
