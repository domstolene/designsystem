import { type LogoDefI18n } from '../Logo.types';
import { supremeMeta } from './meta';
import { supremeLogoNbCoatModes } from './supremeLogoNbCoatModes';

const enLight = new URL(
  '../svg/supreme/hoyesterett_logo_en_coat_on_light.svg',
  import.meta.url,
).href;
const enDark = new URL(
  '../svg/supreme/hoyesterett_logo_en_on_dark.svg',
  import.meta.url,
).href;
const nnLight = new URL(
  '../svg/supreme/hoyesterett_logo_nn_coat_on_light.svg',
  import.meta.url,
).href;
const nnDark = new URL(
  '../svg/supreme/hoyesterett_logo_nn_on_dark.svg',
  import.meta.url,
).href;
const seLight = new URL(
  '../svg/supreme/hoyesterett_logo_se_coat_on_light.svg',
  import.meta.url,
).href;
const seDark = new URL(
  '../svg/supreme/hoyesterett_logo_se_on_dark.svg',
  import.meta.url,
).href;

export const supremeLogoi18nCoatModes = {
  variants: {
    nb: supremeLogoNbCoatModes,
    no: supremeLogoNbCoatModes,
    nn: {
      modes: {
        light: {
          ...supremeMeta.coat.nn,
          src: nnLight,
        },
        dark: {
          ...supremeMeta.horisontal.nn,
          src: nnDark,
        },
      },
    },
    en: {
      modes: {
        light: {
          ...supremeMeta.coat.en,
          src: enLight,
        },
        dark: {
          ...supremeMeta.horisontal.en,
          src: enDark,
        },
      },
    },
    se: {
      modes: {
        light: {
          ...supremeMeta.coat.se,
          src: seLight,
        },
        dark: {
          ...supremeMeta.horisontal.se,
          src: seDark,
        },
      },
    },
  },
} satisfies LogoDefI18n;
