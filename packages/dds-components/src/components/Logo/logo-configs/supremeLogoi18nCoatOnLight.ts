import { type LogoDefI18n } from '../Logo.types';
import { supremeMeta } from './meta';
import { supremeLogoNbCoatOnLight } from './supremeLogoNbCoatOnLight';

const enLight = new URL(
  '../svg/supreme/hoyesterett_logo_en_coat_on_light.svg',
  import.meta.url,
).href;
const nnLight = new URL(
  '../svg/supreme/hoyesterett_logo_nn_coat_on_light.svg',
  import.meta.url,
).href;
const seLight = new URL(
  '../svg/supreme/hoyesterett_logo_se_coat_on_light.svg',
  import.meta.url,
).href;

export const supremeLogoi18nCoatOnLight = {
  variants: {
    nb: supremeLogoNbCoatOnLight,
    no: supremeLogoNbCoatOnLight,
    nn: {
      ...supremeMeta.coat.nn,
      src: nnLight,
    },
    en: {
      ...supremeMeta.coat.en,
      src: enLight,
    },
    se: {
      ...supremeMeta.coat.se,
      src: seLight,
    },
  },
} satisfies LogoDefI18n;
