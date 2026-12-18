import { type LogoDefSingle } from '../Logo.types';
import { courtsMeta } from './meta';

const dark = new URL(
  '../svg/norges_domstoler_logo_nb_on_dark.svg',
  import.meta.url,
).href;
const light = new URL(
  '../svg/norges_domstoler_logo_nb_on_light.svg',
  import.meta.url,
).href;

export const courtsLogoNbModes = {
  ...courtsMeta.default.nb,
  src: {
    dark,
    light,
  },
} satisfies LogoDefSingle;
