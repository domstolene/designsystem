import { type ElementType } from 'react';

import { getBaseHTMLProps } from '../../../types';
import { cn } from '../../../utils';
import typographyStyles from '../../Typography/typographyStyles.module.css';
import { Box, type BoxProps } from '../Box';
import { ContrastContext } from './Contrast.context';
import styles from './Contrast.module.css';

export type ContrastProps<T extends ElementType = 'div'> = BoxProps<T>;

export const Contrast = <T extends ElementType = 'div'>({
  id,
  className,
  style,
  htmlProps,
  ...rest
}: ContrastProps<T>) => {
  return (
    <ContrastContext value={true}>
      <Box
        {...getBaseHTMLProps(
          id,
          cn(className, typographyStyles.contrast, styles.container),
          style,
          htmlProps,
          rest,
        )}
      />
    </ContrastContext>
  );
};

Contrast.displayName = 'Contrast';
