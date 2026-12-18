import { type LogoDefSingle } from '../Logo.types';
import { courtsMeta } from './meta';

const light = new URL(
  '../svg/norges_domstoler_logo_nb_coat_on_light.svg',
  import.meta.url,
).href;

export const courtsLogoNbCoatOnLight = {
  ...courtsMeta.coat.nb,
  src: light,
} satisfies LogoDefSingle;
