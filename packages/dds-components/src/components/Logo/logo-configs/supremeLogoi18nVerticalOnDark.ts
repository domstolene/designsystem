import { type LogoDefI18n } from '../Logo.types';
import enDark from '../svg/supreme/hoyesterett_logo_en_vertical_on_dark.svg';
import nnDark from '../svg/supreme/hoyesterett_logo_nn_vertical_on_dark.svg';
import seDark from '../svg/supreme/hoyesterett_logo_se_vertical_on_dark.svg';
import { supremeMeta } from './meta';
import { supremeLogoNbVerticalOnDark } from './supremeLogoNbVerticalOnDark';

export const supremeLogoi18nVerticalOnDark = {
  variants: {
    nb: supremeLogoNbVerticalOnDark,
    no: supremeLogoNbVerticalOnDark,
    nn: {
      ...supremeMeta.vertical.nn,
      src: nnDark,
    },
    en: {
      ...supremeMeta.vertical.en,
      src: enDark,
    },
    se: {
      ...supremeMeta.vertical.se,
      src: seDark,
    },
  },
} satisfies LogoDefI18n;
