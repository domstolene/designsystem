import { type ComponentPropsWithRef, type ElementType } from 'react';

import { type Language } from '../../i18n/translation.types';
import { Box } from '../layout/Box/Box';
import { Logo, type LogoProps } from '../Logo/Logo';
import { type LogoDefSingle } from '../Logo/Logo.types';
import { courtsFooterLogoNb } from './FooterLogo.helpers';

type HideBreakpoint = 'xs' | 'sm' | 'md';

type FooterLogoSingle = Omit<LogoDefSingle, 'src'> & { src: string };

type FooterLogoDefinition =
  | FooterLogoSingle
  | {
      variants: Record<Language, FooterLogoSingle>;
    };

type ImgLogoProps<T extends ElementType = 'img'> = Omit<
  LogoProps<T>,
  'logo' | 'children' | 'mode'
> & {
  /**Brekkepunkt når logoen skal skjules på mindre skjerm. */
  hideBreakpoint?: HideBreakpoint;
  /**
   * Logo-konfigurasjonen, enkel eller med varianter basert på språk.
   * Det anbefales å bruke ferdige config-objekter [listet opp i docs](http://https://domstolene.github.io/designsystem/?path=/docs/dds-components-components-footer--docs) Under "Logo"-fanen.
   */
  logo?: FooterLogoDefinition;
};

interface ChildrenLogoProps {
  /**Brekkepunkt når logoen skal skjules på mindre skjerm. */
  hideBreakpoint?: HideBreakpoint;
  /**Custom logo som ikke er HTML `<img>`. Settes istedenfor `<img>` props. */
  children: ComponentPropsWithRef<'div'>['children'];
}

export type FooterLogoProps<T extends ElementType = 'img'> =
  ImgLogoProps<T> | ChildrenLogoProps;

export const FooterLogo = <T extends ElementType = 'img'>({
  hideBreakpoint,
  ...rest
}: FooterLogoProps<T>) => {
  const children =
    'children' in rest ? (
      rest.children
    ) : (
      <Logo
        {...(rest as LogoProps<T>)}
        logo={rest.logo ?? courtsFooterLogoNb}
        height={rest.height ?? 80}
      />
    );
  return (
    <Box
      hideBelow={hideBreakpoint ? hideBreakpoint : undefined}
      width="fit-content"
    >
      {children}
    </Box>
  );
};
