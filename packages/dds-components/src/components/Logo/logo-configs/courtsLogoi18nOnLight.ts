import { type LogoDefI18n } from '../Logo.types';
import enLight from '../svg/norges_domstoler_logo_en_on_light.svg';
import nnLight from '../svg/norges_domstoler_logo_nn_on_light.svg';
import seLight from '../svg/norges_domstoler_logo_se_on_light.svg';
import { courtsLogoNbOnLight } from './courtsLogoNbOnLight';
import { courtsMeta } from './meta';

export const courtsLogoi18nOnLight = {
  variants: {
    nb: courtsLogoNbOnLight,
    no: courtsLogoNbOnLight,
    nn: {
      ...courtsMeta.default.nn,
      src: nnLight,
    },
    en: {
      ...courtsMeta.default.en,
      src: enLight,
    },
    se: {
      ...courtsMeta.default.se,
      src: seLight,
    },
  },
} satisfies LogoDefI18n;
