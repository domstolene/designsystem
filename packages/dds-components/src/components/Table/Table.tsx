import { type ComponentPropsWithRef, type ReactNode, useRef } from 'react';

import { type Breakpoint, type ExtractStrict, type Size } from '../..';
import type { Density } from '../../types/Density';
import { cn } from '../../utils';
import { scrollbar } from '../helpers/styling/utilStyles.module.css';
import tgStyles from '../Typography/typographyStyles.module.css';
import { CollapsibleTableContext } from './CollapsibleTable.context';
import styles from './Table.module.css';

export type TableSize = ExtractStrict<Size, 'small' | 'medium' | 'large'>;
export type TableDensity = ExtractStrict<
  Density,
  'tight' | 'default' | 'loose'
>;

export type TableAppearance = 'default' | 'subtle';

export type TableProps = {
  /**
   * Utseende på tabellheaderen og stripene. Ved subtle får oddetallsrader mørk
   * overflate, mens default gir dem lys overflate.
   * @default "default"
   */
  appearance?: TableAppearance;
  /**
   * Størrelse på tabellen. Påvirker fontstørrelsen.
   * @default "medium"
   */
  size?: TableSize;
  /**
   * Tetthet i cellene. Påvirker hvor mye luft det er i tabellcellene.
   * @default "default"
   */
  density?: TableDensity;
  /**Spesifiserer om cellene i `<Head>` skal bli sticky ved scrolling. */
  stickyHeader?: boolean;
  /**
   * Legger en ramme rundt hele tabellen.
   * @default false
   */
  withBorder?: boolean;
  /**Legger skillelinjer mellom radene. */
  withDividers?: boolean;
  /**Rader veksler bakgrunnsfarge.
   * @default true
   */
  withStripes?: boolean;
  /**Implementerer collapsible-oppførsel. Brekkpunkt der tabellen kollapser. Tabellen viser kollapset layout under dette brekkpunktet. */
  collapseBelow?: Breakpoint;
} & ComponentPropsWithRef<'table'>;

export const Table = ({
  appearance = 'default',
  size = 'medium',
  density = 'default',
  stickyHeader,
  withBorder = false,
  withDividers,
  withStripes = true,
  className,
  children,
  collapseBelow,
  ...rest
}: TableProps) => {
  const labelsStore = useRef<Map<string, ReactNode>>(new Map());

  const table = (
    <table
      {...rest}
      className={cn(
        className,
        styles.table,
        styles[`table--appearance--${appearance}`],
        styles[`table--font--${size}`],
        styles[`table--density--${density}`],
        withBorder && styles['table--with-border'],
        withDividers && styles['table--with-dividers'],
        withStripes && styles['table--striped'],
        withStripes && collapseBelow && styles['table--collapsible--striped'],
        stickyHeader && styles['table--sticky-header'],
        scrollbar,
        tgStyles[`body-long-${size}`],
      )}
    >
      {children}
    </table>
  );

  return collapseBelow ? (
    <CollapsibleTableContext
      value={{ collapseBelow, labelsStore: labelsStore.current }}
    >
      {table}
    </CollapsibleTableContext>
  ) : (
    table
  );
};
Table.displayName = 'Table';
