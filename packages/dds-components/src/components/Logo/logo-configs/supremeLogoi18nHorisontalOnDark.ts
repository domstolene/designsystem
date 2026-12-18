import { type LogoDefI18n } from '../Logo.types';
import { supremeMeta } from './meta';
import { supremeLogoNbHorisontalOnDark } from './supremeLogoNbHorisontalOnDark';

const enDark = new URL(
  '../svg/supreme/hoyesterett_logo_en_on_dark.svg',
  import.meta.url,
).href;
const nnDark = new URL(
  '../svg/supreme/hoyesterett_logo_nn_on_dark.svg',
  import.meta.url,
).href;
const seDark = new URL(
  '../svg/supreme/hoyesterett_logo_se_on_dark.svg',
  import.meta.url,
).href;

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
