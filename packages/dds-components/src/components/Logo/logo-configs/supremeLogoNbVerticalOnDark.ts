import { type LogoDefSingle } from '../Logo.types';
import { supremeMeta } from './meta';

const dark = new URL(
  '../svg/supreme/hoyesterett_logo_nb_vertical_on_dark.svg',
  import.meta.url,
).href;

export const supremeLogoNbVerticalOnDark = {
  ...supremeMeta.vertical.nb,
  src: dark,
} satisfies LogoDefSingle;
