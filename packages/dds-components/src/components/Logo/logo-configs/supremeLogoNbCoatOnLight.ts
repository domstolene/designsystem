import { type LogoDefSingle } from '../Logo.types';
import { supremeMeta } from './meta';

const light = new URL(
  '../svg/supreme/hoyesterett_logo_nb_coat_on_light.svg',
  import.meta.url,
).href;

export const supremeLogoNbCoatOnLight = {
  ...supremeMeta.coat.nb,
  src: light,
} satisfies LogoDefSingle;
