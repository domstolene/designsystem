import { type LogoDefI18n } from '../Logo.types';
import enDark from '../svg/norges_domstoler_logo_en_on_dark.svg';
import enLight from '../svg/norges_domstoler_logo_en_on_light.svg';
import nnDark from '../svg/norges_domstoler_logo_nn_on_dark.svg';
import nnLight from '../svg/norges_domstoler_logo_nn_on_light.svg';
import seDark from '../svg/norges_domstoler_logo_se_on_dark.svg';
import seLight from '../svg/norges_domstoler_logo_se_on_light.svg';
import { courtsLogoNbModes } from './courtsLogoNbModes';
import { courtsMeta } from './meta';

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
