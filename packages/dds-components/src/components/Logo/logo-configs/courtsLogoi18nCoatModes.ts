import { type LogoDefI18n } from '../Logo.types';
import { courtsLogoNbCoatModes } from './courtsLogoNbCoatModes';
import { courtsMeta } from './meta';

const enLight = new URL(
  '../svg/norges_domstoler_logo_en_coat_on_light.svg',
  import.meta.url,
).href;
const enDark = new URL(
  '../svg/norges_domstoler_logo_en_on_dark.svg',
  import.meta.url,
).href;
const nnLight = new URL(
  '../svg/norges_domstoler_logo_nn_coat_on_light.svg',
  import.meta.url,
).href;
const nnDark = new URL(
  '../svg/norges_domstoler_logo_nn_on_dark.svg',
  import.meta.url,
).href;
const seLight = new URL(
  '../svg/norges_domstoler_logo_se_coat_on_light.svg',
  import.meta.url,
).href;
const seDark = new URL(
  '../svg/norges_domstoler_logo_se_on_dark.svg',
  import.meta.url,
).href;

export const courtsLogoi18nCoatModes = {
  variants: {
    nb: courtsLogoNbCoatModes,
    no: courtsLogoNbCoatModes,
    nn: {
      modes: {
        light: {
          ...courtsMeta.coat.nn,
          src: nnLight,
        },
        dark: {
          ...courtsMeta.default.nn,
          src: nnDark,
        },
      },
    },
    en: {
      modes: {
        light: {
          ...courtsMeta.coat.en,
          src: enLight,
        },
        dark: {
          ...courtsMeta.default.en,
          src: enDark,
        },
      },
    },
    se: {
      modes: {
        light: {
          ...courtsMeta.coat.se,
          src: seLight,
        },
        dark: {
          ...courtsMeta.default.se,
          src: seDark,
        },
      },
    },
  },
} satisfies LogoDefI18n;
