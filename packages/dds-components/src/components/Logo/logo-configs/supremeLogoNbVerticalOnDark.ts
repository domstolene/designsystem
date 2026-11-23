import { type LogoDefSingle } from '../Logo.types';
import dark from '../svg/supreme/hoyesterett_logo_nb_vertical_on_dark.svg';
import { supremeMeta } from './meta';

export const supremeLogoNbVerticalOnDark = {
  ...supremeMeta.vertical.nb,
  src: dark,
} satisfies LogoDefSingle;
