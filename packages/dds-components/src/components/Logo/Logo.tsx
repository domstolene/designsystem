import { type ComponentProps, type ElementType } from 'react';

import { useLanguage } from '../../i18n';
import { type Language } from '../../i18n/translation.types';
import { ElementAs } from '../../polymorphic/ElementAs';
import {
  type PolymorphicBaseComponentProps,
  getBaseHTMLProps,
} from '../../types';
import { useIsInContrast } from '../layout/Contrast/Contrast.context';
import { useTheme } from '../ThemeProvider';
import { type DdsThemeMode } from '../ThemeProvider';
import { type LogoDefinition } from './Logo.types';
import { getDimensions } from './Logo.utils';

export type LogoProps<T extends ElementType = 'img'> =
  PolymorphicBaseComponentProps<
    T,
    {
      /**Logo config, enkel eller med varianter basert på språk og/eller mørk/lys modus.
       * Inkluderer selve logoen i svg, alt-tekst, standard dimensjoner og eventuelle varianter for språk og mørk/lys modus.
       * Bruk ferdige config-objekter [listet opp i docs](http://https://domstolene.github.io/designsystem/?path=/docs/dds-components-components-logo--docs#logokonfigurasjoner).  */
      logo: LogoDefinition;
      /** Overstyrer lys/mørk variant for logo.
       * Standard er `'dark'` hvis logoen er i `<Contrast>`, ellers tema fra `DdsProvider`.
       * Har effekt kun hvis `logo` har varianter for modus; viser variant for valgt modus. */
      mode?: DdsThemeMode;
      /** Overstyrer språk for flerspråklige logoer, inkludert alt-tekst.
       * Standard følger `DdsProvider`.
       * Har effekt kun hvis `logo` har varianter for språk; viser variant for valgt språk.
       */
      language?: Language;
      /** HTML `height`.
       * Overstyrer default høyde på logoen.
       * Hvis denne er satt, men ikke `width`, beregnes bredden basert på logoens aspektforhold.
       */
      height?: ComponentProps<'img'>['height'];
      /** HTML `width`.
       * Overstyrer default bredde på logoen.
       * Hvis denne er satt, men ikke `height`, beregnes høyden basert på logoens aspektforhold.
       */
      width?: ComponentProps<'img'>['width'];
    } & Pick<ComponentProps<'img'>, 'loading' | 'src' | 'alt'>
  >;

export const Logo = <T extends ElementType = 'img'>({
  id,
  className,
  style,
  htmlProps,
  logo,
  mode: propThemeMode,
  language: propLang,
  height,
  width,
  as: propAs,
  ...rest
}: LogoProps<T>) => {
  const { themeMode } = useTheme();
  const contextLang = useLanguage();
  const isInContrast = useIsInContrast();

  const as = propAs ?? 'img';
  const mode: DdsThemeMode =
    propThemeMode ?? (isInContrast ? 'dark' : themeMode);
  const currentLang: Language = propLang ?? contextLang;

  /**Sjekk om logoen er enkel eller har varianter basert på språk */
  const langVariant = 'variants' in logo ? logo.variants[currentLang] : logo;
  /**Sjekk om logoen er enkel eller har varianter med egne dimensjoner basert på modus */
  const variant =
    'modes' in langVariant ? langVariant.modes[mode] : langVariant;
  /**Sjekk om logoen er enkel eller har varianter med samme dimensjoner basert på modus */
  const src = typeof variant.src === 'string' ? variant.src : variant.src[mode];
  /**Sjekk om alt-tekst er enkel eller har varianter basert på språk */
  const alt =
    typeof variant.alt === 'string' ? variant.alt : variant.alt[currentLang];
  const dimensions = getDimensions(variant, height, width);

  return (
    <ElementAs
      as={as}
      src={src}
      alt={alt}
      {...getBaseHTMLProps(id, className, style, htmlProps, rest)}
      height={dimensions.height}
      width={dimensions.width}
    />
  );
};

Logo.displayName = 'Logo';
