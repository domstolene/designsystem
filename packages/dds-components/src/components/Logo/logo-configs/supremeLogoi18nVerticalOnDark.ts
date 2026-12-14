import { type LogoDefI18n } from '../Logo.types';
import { supremeMeta } from './meta';
import { supremeLogoNbVerticalOnDark } from './supremeLogoNbVerticalOnDark';

const enDark = new URL(
  '../svg/supreme/hoyesterett_logo_en_vertical_on_dark.svg',
  import.meta.url,
).href;
const nnDark = new URL(
  '../svg/supreme/hoyesterett_logo_nn_vertical_on_dark.svg',
  import.meta.url,
).href;
const seDark = new URL(
  '../svg/supreme/hoyesterett_logo_se_vertical_on_dark.svg',
  import.meta.url,
).href;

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
