import {
  type BaseComponentPropsWithChildren,
  createSizes,
  getBaseHTMLProps,
} from '../../types';
import { createDensities } from '../../types/Density';
import { cn } from '../../utils';
import { type Breakpoint } from '../layout';
import tableStyles from '../Table/Table.module.css';
import tgStyles from '../Typography/typographyStyles.module.css';
import { DetailListContext } from './DetailList.context';
import styles from './DetailList.module.css';

export const DETAIL_LIST_SIZES = createSizes('small', 'medium', 'large');
export const DETAIL_LIST_DENSITIES = createDensities(
  'tight',
  'default',
  'loose',
);

export type DetailListSize = (typeof DETAIL_LIST_SIZES)[number];
export type DetailListDensity = (typeof DETAIL_LIST_DENSITIES)[number];

export type DetailListProps = BaseComponentPropsWithChildren<
  HTMLDListElement,
  {
    /**
     * Tekststørrelse.
     * @default "medium"
     */
    size?: DetailListSize;
    /**
     * Om rader skal ha skillelinje.
     * @default true
     */
    withDividers?: boolean;
    /**
     * Om rader skal ha sebrastriper.
     * @default true
     */
    striped?: boolean;
    /**
     * Tetthet i cellene.
     * @default "default"
     */
    density?: DetailListDensity;
    /**Brekkpunkt for små skjermer; den gjør om rader til kolonner. */
    smallScreenBreakpoint?: Breakpoint;
  }
>;

export const DetailList = ({
  id,
  className,
  style,
  htmlProps,
  withDividers = true,
  striped = true,
  size = 'medium',
  density = 'default',
  smallScreenBreakpoint,
  ...rest
}: DetailListProps) => (
  <DetailListContext value={{ smallScreenBreakpoint }}>
    <dl
      {...getBaseHTMLProps(
        id,
        cn(
          className,
          tgStyles[`body-short-${size}`],
          tableStyles.table,
          styles.list,
          styles[`list--${density}`],
          withDividers && tableStyles['table--with-dividers'],
          striped && !smallScreenBreakpoint && tableStyles['table--striped'],
          striped && smallScreenBreakpoint && styles['list--striped-with-bp'],
        ),
        style,
        htmlProps,
        rest,
      )}
    />
  </DetailListContext>
);

DetailList.displayName = 'DetailList';
