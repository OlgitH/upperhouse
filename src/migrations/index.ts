import * as migration_20261208_120119_initial from './20261208_120119_initial';
import * as migration_20261208_125648_media_object_key from './20261208_125648_media_object_key';
import * as migration_20261208_140030_drafts from './20261208_140030_drafts';
import * as migration_20261208_141309_about_images from './20261208_141309_about_images';
import * as migration_20261208_145028_user_roles from './20261208_145028_user_roles';
import * as migration_20261212_101754_hero_mobile_image from './20261212_101754_hero_mobile_image';
import * as migration_20261215_092259_hero_image_position from './20261215_092259_hero_image_position';
import * as migration_20261215_092959_client_changes from './20261215_092959_client_changes';
import * as migration_20261215_100000_footer_address from './20261215_100000_footer_address';
import * as migration_20261215_110000_home_about_photos from './20261215_110000_home_about_photos';
import * as migration_20261215_120000_rates_footnote from './20261215_120000_rates_footnote';
import * as migration_20261215_130000_downloads from './20261215_130000_downloads';
import * as migration_20261215_140000_experience_gallery from './20261215_140000_experience_gallery';
import * as migration_20261215_150000_footer_lines from './20261215_150000_footer_lines';
import * as migration_20261215_160000_footer_credit from './20261215_160000_footer_credit';
import * as migration_20261215_170000_footer_copyright from './20261215_170000_footer_copyright';
import * as migration_20261215_180000_home_documents_button from './20261215_180000_home_documents_button';
import * as migration_20261216_095459_footer_owner from './20261216_095459_footer_owner';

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
    name: '20261212_101754_hero_mobile_image',
  },
  {
    up: migration_20261215_092259_hero_image_position.up,
    down: migration_20261215_092259_hero_image_position.down,
    name: '20261215_092259_hero_image_position',
  },
  {
    up: migration_20261215_092959_client_changes.up,
    down: migration_20261215_092959_client_changes.down,
    name: '20261215_092959_client_changes',
  },
  {
    up: migration_20261215_100000_footer_address.up,
    down: migration_20261215_100000_footer_address.down,
    name: '20261215_100000_footer_address',
  },
  {
    up: migration_20261215_110000_home_about_photos.up,
    down: migration_20261215_110000_home_about_photos.down,
    name: '20261215_110000_home_about_photos',
  },
  {
    up: migration_20261215_120000_rates_footnote.up,
    down: migration_20261215_120000_rates_footnote.down,
    name: '20261215_120000_rates_footnote',
  },
  {
    up: migration_20261215_130000_downloads.up,
    down: migration_20261215_130000_downloads.down,
    name: '20261215_130000_downloads',
  },
  {
    up: migration_20261215_140000_experience_gallery.up,
    down: migration_20261215_140000_experience_gallery.down,
    name: '20261215_140000_experience_gallery',
  },
  {
    up: migration_20261215_150000_footer_lines.up,
    down: migration_20261215_150000_footer_lines.down,
    name: '20261215_150000_footer_lines',
  },
  {
    up: migration_20261215_160000_footer_credit.up,
    down: migration_20261215_160000_footer_credit.down,
    name: '20261215_160000_footer_credit',
  },
  {
    up: migration_20261215_170000_footer_copyright.up,
    down: migration_20261215_170000_footer_copyright.down,
    name: '20261215_170000_footer_copyright',
  },
  {
    up: migration_20261215_180000_home_documents_button.up,
    down: migration_20261215_180000_home_documents_button.down,
    name: '20261215_180000_home_documents_button',
  },
  {
    up: migration_20261216_095459_footer_owner.up,
    down: migration_20261216_095459_footer_owner.down,
    name: '20261216_095459_footer_owner'
  },
];
