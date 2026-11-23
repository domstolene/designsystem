import { type LogoDefByMode } from '../Logo.types';
import { courtsLogoNbCoatOnLight } from './courtsLogoNbCoatOnLight';
import { courtsLogoNbOnDark } from './courtsLogoNbOnDark';

export const courtsLogoNbCoatModes = {
  modes: {
    light: courtsLogoNbCoatOnLight,
    dark: courtsLogoNbOnDark,
  },
} satisfies LogoDefByMode;
