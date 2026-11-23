import { type LogoDefI18n } from '../Logo.types';
import enDark from '../svg/supreme/hoyesterett_logo_en_on_dark.svg';
import nnDark from '../svg/supreme/hoyesterett_logo_nn_on_dark.svg';
import seDark from '../svg/supreme/hoyesterett_logo_se_on_dark.svg';
import { supremeMeta } from './meta';
import { supremeLogoNbHorisontalOnDark } from './supremeLogoNbHorisontalOnDark';

export const supremeLogoi18nHorisontalOnDark = {
  variants: {
    nb: supremeLogoNbHorisontalOnDark,
    no: supremeLogoNbHorisontalOnDark,
    nn: {
      ...supremeMeta.horisontal.nn,
      src: nnDark,
    },
    en: {
      ...supremeMeta.horisontal.en,
      src: enDark,
    },
    se: {
      ...supremeMeta.horisontal.se,
      src: seDark,
    },
  },
} satisfies LogoDefI18n;
