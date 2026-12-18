import { type LogoDefByMode } from '../Logo.types';
import { supremeLogoNbCoatOnLight } from './supremeLogoNbCoatOnLight';
import { supremeLogoNbHorisontalOnDark } from './supremeLogoNbHorisontalOnDark';

export const supremeLogoNbCoatModes = {
  modes: {
    light: supremeLogoNbCoatOnLight,
    dark: supremeLogoNbHorisontalOnDark,
  },
} satisfies LogoDefByMode;
