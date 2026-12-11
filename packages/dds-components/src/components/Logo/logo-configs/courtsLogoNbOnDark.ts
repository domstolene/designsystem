import { type LogoDefSingle } from '../Logo.types';
import dark from '../svg/norges_domstoler_logo_nb_on_dark.svg';
import { courtsMeta } from './meta';

export const courtsLogoNbOnDark = {
  ...courtsMeta.default.nb,
  src: dark,
} satisfies LogoDefSingle;
