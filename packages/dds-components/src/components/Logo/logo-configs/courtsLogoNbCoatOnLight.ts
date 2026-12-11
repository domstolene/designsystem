import { type LogoDefSingle } from '../Logo.types';
import light from '../svg/norges_domstoler_logo_nb_coat_on_light.svg';
import { courtsMeta } from './meta';

export const courtsLogoNbCoatOnLight = {
  ...courtsMeta.coat.nb,
  src: light,
} satisfies LogoDefSingle;
