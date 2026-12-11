import { type LogoDefSingle } from '../Logo.types';
import dark from '../svg/norges_domstoler_logo_nb_on_dark.svg';
import light from '../svg/norges_domstoler_logo_nb_on_light.svg';
import { courtsMeta } from './meta';

export const courtsLogoNbModes = {
  ...courtsMeta.default.nb,
  src: {
    dark,
    light,
  },
} satisfies LogoDefSingle;
