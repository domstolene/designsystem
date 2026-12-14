import { type LogoDefI18n } from '../Logo.types';
import { courtsLogoNbCoatOnLight } from './courtsLogoNbCoatOnLight';
import { courtsMeta } from './meta';

const enLight = new URL(
  '../svg/norges_domstoler_logo_en_coat_on_light.svg',
  import.meta.url,
).href;
const nnLight = new URL(
  '../svg/norges_domstoler_logo_nn_coat_on_light.svg',
  import.meta.url,
).href;
const seLight = new URL(
  '../svg/norges_domstoler_logo_se_coat_on_light.svg',
  import.meta.url,
).href;

export const courtsLogoi18nCoatOnLight = {
  variants: {
    nb: courtsLogoNbCoatOnLight,
    no: courtsLogoNbCoatOnLight,
    nn: {
      ...courtsMeta.coat.nn,
      src: nnLight,
    },

    en: {
      ...courtsMeta.coat.en,
      src: enLight,
    },

    se: {
      ...courtsMeta.coat.se,
      src: seLight,
    },
  },
} satisfies LogoDefI18n;
