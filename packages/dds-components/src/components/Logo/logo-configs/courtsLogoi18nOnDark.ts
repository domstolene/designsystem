import { type LogoDefI18n } from '../Logo.types';
import { courtsLogoNbOnDark } from './courtsLogoNbOnDark';
import { courtsMeta } from './meta';

const enDark = new URL(
  '../svg/norges_domstoler_logo_en_on_dark.svg',
  import.meta.url,
).href;
const nnDark = new URL(
  '../svg/norges_domstoler_logo_nn_on_dark.svg',
  import.meta.url,
).href;
const seDark = new URL(
  '../svg/norges_domstoler_logo_se_on_dark.svg',
  import.meta.url,
).href;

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
