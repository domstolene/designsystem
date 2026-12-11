import { type LogoDefI18n } from '../Logo.types';
import enDark from '../svg/norges_domstoler_logo_en_on_dark.svg';
import nnDark from '../svg/norges_domstoler_logo_nn_on_dark.svg';
import seDark from '../svg/norges_domstoler_logo_se_on_dark.svg';
import { courtsLogoNbOnDark } from './courtsLogoNbOnDark';
import { courtsMeta } from './meta';

export const courtsLogoi18nOnDark = {
  variants: {
    no: courtsLogoNbOnDark,
    nb: courtsLogoNbOnDark,
    nn: {
      ...courtsMeta.default.nn,
      src: nnDark,
    },
    en: {
      ...courtsMeta.default.en,
      src: enDark,
    },
    se: {
      ...courtsMeta.default.se,
      src: seDark,
    },
  },
} satisfies LogoDefI18n;
