import { type LogoDefSingle } from '../Logo.types';
import dark from '../svg/supreme/hoyesterett_logo_nb_on_dark.svg';
import { supremeMeta } from './meta';

export const supremeLogoNbHorisontalOnDark = {
  ...supremeMeta.horisontal.nb,
  src: dark,
} satisfies LogoDefSingle;
