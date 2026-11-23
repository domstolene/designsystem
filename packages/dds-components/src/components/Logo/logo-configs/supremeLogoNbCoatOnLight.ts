import { type LogoDefSingle } from '../Logo.types';
import light from '../svg/supreme/hoyesterett_logo_nb_coat_on_light.svg';
import { supremeMeta } from './meta';

export const supremeLogoNbCoatOnLight = {
  ...supremeMeta.coat.nb,
  src: light,
} satisfies LogoDefSingle;
