import { type LogoDefSingle } from '../Logo.types';
import light from '../svg/norges_domstoler_logo_nb_on_light.svg';
import { courtsMeta } from './meta';

export const courtsLogoNbOnLight = {
  ...courtsMeta.default.nb,
  src: light,
} satisfies LogoDefSingle;
