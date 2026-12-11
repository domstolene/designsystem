import { type LogoDefI18n } from '../Logo.types';
import enLight from '../svg/supreme/hoyesterett_logo_en_coat_on_light.svg';
import enDark from '../svg/supreme/hoyesterett_logo_en_on_dark.svg';
import nnLight from '../svg/supreme/hoyesterett_logo_nn_coat_on_light.svg';
import nnDark from '../svg/supreme/hoyesterett_logo_nn_on_dark.svg';
import seLight from '../svg/supreme/hoyesterett_logo_se_coat_on_light.svg';
import seDark from '../svg/supreme/hoyesterett_logo_se_on_dark.svg';
import { supremeMeta } from './meta';
import { supremeLogoNbCoatModes } from './supremeLogoNbCoatModes';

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
