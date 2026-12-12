import * as migration_20261208_120119_initial from './20261208_120119_initial';
import * as migration_20261208_125648_media_object_key from './20261208_125648_media_object_key';
import * as migration_20261208_140030_drafts from './20261208_140030_drafts';
import * as migration_20261208_141309_about_images from './20261208_141309_about_images';
import * as migration_20261208_145028_user_roles from './20261208_145028_user_roles';
import * as migration_20261212_101754_hero_mobile_image from './20261212_101754_hero_mobile_image';

export const migrations = [
  {
    up: migration_20261208_120119_initial.up,
    down: migration_20261208_120119_initial.down,
    name: '20261208_120119_initial',
  },
  {
    up: migration_20261208_125648_media_object_key.up,
    down: migration_20261208_125648_media_object_key.down,
    name: '20261208_125648_media_object_key',
  },
  {
    up: migration_20261208_140030_drafts.up,
    down: migration_20261208_140030_drafts.down,
    name: '20261208_140030_drafts',
  },
  {
    up: migration_20261208_141309_about_images.up,
    down: migration_20261208_141309_about_images.down,
    name: '20261208_141309_about_images',
  },
  {
    up: migration_20261208_145028_user_roles.up,
    down: migration_20261208_145028_user_roles.down,
    name: '20261208_145028_user_roles',
  },
  {
    up: migration_20261212_101754_hero_mobile_image.up,
    down: migration_20261212_101754_hero_mobile_image.down,
    name: '20261212_101754_hero_mobile_image'
  },
];
