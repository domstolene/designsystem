import { createTexts, useTranslation } from '../../i18n';
import { cn } from '../../utils';
import { Button } from '../Button';
import { Icon } from '../Icon';
import { ArrowDownIcon, ArrowUpIcon, FilterListIcon } from '../Icon/icons';
import {
  Popover,
  PopoverGroup,
  type PopoverGroupProps,
  type PopoverProps,
} from '../Popover';
import { Cell, type TableCellProps } from './Cell';
import styles from './Table.module.css';

export type SortOrder = 'ascending' | 'descending';

export type TableFilterCellProps = {
  /**Sorteringsrekkefølge i kolonnen. Avgjør hvilket ikon skal vises i cellen og `aria-sort`. */
  sortOrder?: SortOrder;
  /**Tallet som vises i badge, typisk antall filtre. */
  badgeCount?: number;
  /**Props for popover-elementet. */
  popoverProps?: Omit<PopoverProps, 'children'>;
  /**Innholdet som skal vises i popoveren når filterikonet klikkes. */
  popoverChildren?: React.ReactNode;
  /**Props for `<PopoverGroup>` unntatt `children`. */
  popoverGroupProps?: Omit<PopoverGroupProps, 'children'>;
} & Omit<TableCellProps, 'type' | 'collapseKey'>;

export const FilterCell = ({
  sortOrder,
  children,
  className,
  badgeCount,
  popoverProps,
  popoverChildren,
  popoverGroupProps,
  ...rest
}: TableFilterCellProps) => {
  const { t } = useTranslation();
  const SortIcon = !sortOrder
    ? undefined
    : sortOrder === 'ascending'
      ? ArrowUpIcon
      : ArrowDownIcon;

  const hasBadgeCount = !!badgeCount;

  return (
    <Cell
      type="head"
      aria-sort={sortOrder ? sortOrder : undefined}
      {...rest}
      className={cn(styles['filter-cell'], className)}
    >
      {children}
      <PopoverGroup {...popoverGroupProps}>
        <Button
          type="button"
          icon={FilterListIcon}
          purpose="secondary"
          size="xsmall"
          aria-label={`${t(texts.openFilterMenu)}${badgeCount ? ` ${badgeCount}` : ''}`}
          badgeProps={
            hasBadgeCount
              ? { children: badgeCount, purpose: 'neutral' }
              : undefined
          }
        ></Button>
        <Popover {...popoverProps} aria-label={t(texts.filterMenu)}>
          {popoverChildren}
        </Popover>
      </PopoverGroup>
      {SortIcon && <Icon icon={SortIcon} iconSize="inherit" />}
    </Cell>
  );
};

FilterCell.displayName = 'Table.FilterCell';

const texts = createTexts({
  openFilterMenu: {
    nb: 'Åpne filtreringsmeny',
    no: 'Åpne filtreringsmeny',
    nn: 'Opne filtreringsmeny',
    en: 'Open filter menu',
    se: 'Rába sillenfálu',
  },
  filterMenu: {
    nb: 'Filtreringsmeny',
    no: 'Filtreringsmeny',
    nn: 'Filtreringsmeny',
    en: 'Filter menu',
    se: 'Sillenfállu',
  },
});
