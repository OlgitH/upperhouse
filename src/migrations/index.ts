import * as migration_20261208_120119_initial from './20261208_120119_initial';

export const migrations = [
  {
    up: migration_20261208_120119_initial.up,
    down: migration_20261208_120119_initial.down,
    name: '20261208_120119_initial'
  },
];
