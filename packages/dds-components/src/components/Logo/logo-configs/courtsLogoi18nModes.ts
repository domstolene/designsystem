import { type LogoDefI18n } from '../Logo.types';
import { courtsLogoNbModes } from './courtsLogoNbModes';
import { courtsMeta } from './meta';

const enDark = new URL(
  '../svg/norges_domstoler_logo_en_on_dark.svg',
  import.meta.url,
).href;
const enLight = new URL(
  '../svg/norges_domstoler_logo_en_on_light.svg',
  import.meta.url,
).href;
const nnDark = new URL(
  '../svg/norges_domstoler_logo_nn_on_dark.svg',
  import.meta.url,
).href;
const nnLight = new URL(
  '../svg/norges_domstoler_logo_nn_on_light.svg',
  import.meta.url,
).href;
const seDark = new URL(
  '../svg/norges_domstoler_logo_se_on_dark.svg',
  import.meta.url,
).href;
const seLight = new URL(
  '../svg/norges_domstoler_logo_se_on_light.svg',
  import.meta.url,
).href;

export const courtsLogoi18nModes = {
  variants: {
    nb: courtsLogoNbModes,
    no: courtsLogoNbModes,
    nn: {
      ...courtsMeta.default.nn,
      src: {
        dark: nnDark,
        light: nnLight,
      },
    },
    en: {
      ...courtsMeta.default.en,
      src: {
        dark: enDark,
        light: enLight,
      },
    },
    se: {
      ...courtsMeta.default.se,
      src: {
        dark: seDark,
        light: seLight,
      },
    },
  },
} satisfies LogoDefI18n;
