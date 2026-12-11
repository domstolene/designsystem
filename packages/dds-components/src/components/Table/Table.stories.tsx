import preview from '#.storybook/preview';
import { type ChangeEvent, useEffect, useState } from 'react';

import { ddsProviderDecorator, windowWidthDecorator } from '../../storybook';
import { Button } from '../Button';
import { Icon } from '../Icon';
import {
  ArrowDownIcon,
  ArrowUpIcon,
  PersonIcon,
  TrashIcon,
} from '../Icon/icons';
import { HStack, VStack } from '../layout';
import { Checkbox } from '../SelectionControl/Checkbox';
import { Link, Paragraph, Typography } from '../Typography';
import { VisuallyHidden } from '../VisuallyHidden';
import {
  type CellDataToSort,
  type HeaderCellToSort,
  data,
  headerCells,
  mapCellContents,
} from './storybook-utils/tableData';

// Importerer ubrukte delkomponenter for å få deres props i storybook docs
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { Table, TableCell, TableRow, TableSortCell } from '.';

const meta = preview.meta({
  title: 'dds-components/Components/Table',
  component: Table,
  decorators: [ddsProviderDecorator],
});

export default meta;

const mappedHeaderCells = headerCells.map(headerCell => {
  return (
    <Table.Cell key={`head-${headerCell.dataName}`}>
      {headerCell.name}
    </Table.Cell>
  );
});

const colKeys = headerCells.map(c => c.dataName);

export const Preview = meta.story({
  render: args => (
    <Table.Wrapper>
      <Table {...args}>
        <Table.Head>
          <Table.Row>{mappedHeaderCells}</Table.Row>
        </Table.Head>
        <Table.Body>
          {mapCellContents(data, headerCells).map(row => (
            <Table.Row key={row.toString()}>
              {row.map(cellContent => (
                <Table.Cell key={`body-${cellContent}`}>
                  {cellContent}
                </Table.Cell>
              ))}
            </Table.Row>
          ))}
        </Table.Body>
      </Table>
    </Table.Wrapper>
  ),
});

export const WithDividers = meta.story({
  render: args => (
    <Table.Wrapper>
      <Table {...args} withDividers>
        <Table.Head>
          <Table.Row>{mappedHeaderCells}</Table.Row>
        </Table.Head>
        <Table.Body>
          {mapCellContents(data, headerCells).map(row => (
            <Table.Row key={row.toString()}>
              {row.map(cellContent => (
                <Table.Cell key={`body-${cellContent}`}>
                  {cellContent}
                </Table.Cell>
              ))}
            </Table.Row>
          ))}
        </Table.Body>
      </Table>
    </Table.Wrapper>
  ),
});

export const SubtleAppearanceWithBorder = meta.story({
  args: { appearance: 'subtle', withBorder: true },
  render: args => (
    <Table.Wrapper>
      <Table {...args}>
        <Table.Head>
          <Table.Row>{mappedHeaderCells}</Table.Row>
        </Table.Head>
        <Table.Body>
          {mapCellContents(data, headerCells).map(row => (
            <Table.Row key={row.toString()}>
              {row.map(cellContent => (
                <Table.Cell key={`body-${cellContent}`}>
                  {cellContent}
                </Table.Cell>
              ))}
            </Table.Row>
          ))}
        </Table.Body>
      </Table>
    </Table.Wrapper>
  ),
});

export const WithoutStripes = meta.story({
  render: args => (
    <Table.Wrapper>
      <Table {...args} withStripes={false}>
        <Table.Head>
          <Table.Row>{mappedHeaderCells}</Table.Row>
        </Table.Head>
        <Table.Body>
          {mapCellContents(data, headerCells).map(row => (
            <Table.Row key={row.toString()}>
              {row.map(cellContent => (
                <Table.Cell key={`body-${cellContent}`}>
                  {cellContent}
                </Table.Cell>
              ))}
            </Table.Row>
          ))}
        </Table.Body>
      </Table>
    </Table.Wrapper>
  ),
});

export const Small = meta.story({
  render: args => (
    <Table.Wrapper>
      <Table {...args} size="small">
        <Table.Head>
          <Table.Row>{mappedHeaderCells}</Table.Row>
        </Table.Head>
        <Table.Body>
          {mapCellContents(data, headerCells).map(row => (
            <Table.Row key={row.toString()}>
              {row.map(cellContent => (
                <Table.Cell key={`body-${cellContent}`}>
                  {cellContent}
                </Table.Cell>
              ))}
            </Table.Row>
          ))}
        </Table.Body>
      </Table>
    </Table.Wrapper>
  ),
});

export const Large = meta.story({
  render: args => (
    <Table.Wrapper>
      <Table {...args} size="large">
        <Table.Head>
          <Table.Row>{mappedHeaderCells}</Table.Row>
        </Table.Head>
        <Table.Body>
          {mapCellContents(data, headerCells).map(row => (
            <Table.Row key={row.toString()}>
              {row.map(cellContent => (
                <Table.Cell key={`body-${cellContent}`}>
                  {cellContent}
                </Table.Cell>
              ))}
            </Table.Row>
          ))}
        </Table.Body>
      </Table>
    </Table.Wrapper>
  ),
});

export const StickyHeader = meta.story({
  parameters: {
    chromatic: { disableSnapshot: true },
  },
  render: args => (
    <Table.Wrapper>
      <Table {...args} stickyHeader>
        <Table.Head>
          <Table.Row>{mappedHeaderCells}</Table.Row>
        </Table.Head>
        <Table.Body>
          {mapCellContents(data, headerCells).map(row => (
            <Table.Row key={row.toString()}>
              {row.map(cellContent => (
                <Table.Cell key={`body-${cellContent}`}>
                  {cellContent}
                </Table.Cell>
              ))}
            </Table.Row>
          ))}
          {mapCellContents(data, headerCells).map(row => (
            <Table.Row key={row.toString()}>
              {row.map(cellContent => (
                <Table.Cell key={`body-${cellContent}`}>
                  {cellContent}
                </Table.Cell>
              ))}
            </Table.Row>
          ))}
        </Table.Body>
      </Table>
    </Table.Wrapper>
  ),
});

export const Focusable = meta.story({
  parameters: {
    chromatic: { disableSnapshot: true },
  },
  render: args => (
    <Table.Wrapper>
      <Table {...args}>
        <Table.Head>
          <Table.Row>{mappedHeaderCells}</Table.Row>
        </Table.Head>
        <Table.Body>
          {mapCellContents(data, headerCells).map(row => (
            <Table.Row
              key={row.toString()}
              tabIndex={0}
              onClick={() => {
                console.log('click');
              }}
            >
              {row.map(cellContent => (
                <Table.Cell key={`body-${cellContent}`}>
                  {cellContent}
                </Table.Cell>
              ))}
            </Table.Row>
          ))}
        </Table.Body>
      </Table>
    </Table.Wrapper>
  ),
});

export const Hoverable = meta.story({
  parameters: {
    chromatic: { disableSnapshot: true },
  },
  render: args => (
    <Table.Wrapper>
      <Table {...args}>
        <Table.Head>
          <Table.Row>{mappedHeaderCells}</Table.Row>
        </Table.Head>
        <Table.Body>
          {mapCellContents(data, headerCells).map(row => (
            <Table.Row key={row.toString()} hoverable>
              {row.map(cellContent => (
                <Table.Cell key={`body-${cellContent}`}>
                  {cellContent}
                </Table.Cell>
              ))}
            </Table.Row>
          ))}
        </Table.Body>
      </Table>
    </Table.Wrapper>
  ),
});

const adminIcon = <Icon icon={PersonIcon} />;
const deleteButton = (
  <Button purpose="secondary" size="small" icon={TrashIcon} iconPosition="left">
    Fjern tilgang
  </Button>
);
export const WithButtonAndIcons = meta.story({
  render: args => (
    <Table.Wrapper>
      <Table {...args}>
        <Table.Head>
          <Table.Row>
            <Table.Cell>Navn</Table.Cell>
            <Table.Cell>Navn</Table.Cell>
            <Table.Cell>Rolle</Table.Cell>
            <Table.Cell>
              <VisuallyHidden>Handlinger</VisuallyHidden>
            </Table.Cell>
          </Table.Row>
        </Table.Head>
        <Table.Body>
          {data.map(item => (
            <Table.Row key={item.dommer}>
              <Table.Cell layout="text and icon">
                {adminIcon} {item.dommer}
              </Table.Cell>
              <Table.Cell layout="text and icon">
                {item.dommer} {adminIcon}
              </Table.Cell>
              <Table.Cell>Admin</Table.Cell>
              <Table.Cell layout="center">{deleteButton}</Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table>
    </Table.Wrapper>
  ),
});

const sumData = [
  {
    id: '20-1234531TVI',
    amount: 472,
  },
  {
    id: '21-4317383TVI',
    amount: 4,
  },
  {
    id: '89-9204832TVI',
    amount: 56,
  },
  {
    id: '30-9204712TVI',
    amount: 23,
  },
];

export const WithSum = meta.story({
  render: args => (
    <Table.Wrapper>
      <Table {...args}>
        <Table.Head>
          <Table.Row>
            <Table.Cell>Saksnummer</Table.Cell>
            <Table.Cell layout="right">Antall dokumenter</Table.Cell>
          </Table.Row>
        </Table.Head>
        <Table.Body>
          {sumData.map(item => (
            <Table.Row key={item.id}>
              <Table.Cell>{item.id}</Table.Cell>
              <Table.Cell layout="right">{item.amount}</Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
        <Table.Foot>
          <Table.Row mode="sum">
            <Table.Cell>Totalt</Table.Cell>
            <Table.Cell layout="right">
              {sumData.reduce((a, b) => a + (b.amount || 0), 0)}
            </Table.Cell>
          </Table.Row>
        </Table.Foot>
      </Table>
    </Table.Wrapper>
  ),
});

export const WithCheckbox = meta.story({
  render: args => {
    type chechboxRow = {
      id: string;
    } & CellDataToSort;

    const rows: Array<chechboxRow> = [
      {
        id: 'ch-1',
        ...data[0],
      },
      {
        id: 'ch-2',
        ...data[1],
      },
      {
        id: 'ch-3',
        ...data[2],
      },
      {
        id: 'ch-4',
        ...data[3],
      },
    ];

    const [selectedRows, setselectedRows] = useState<Array<chechboxRow>>([]);

    function handleChange(e: ChangeEvent<HTMLInputElement>, row: chechboxRow) {
      const currentRows = [...selectedRows];
      if (e.target.checked) {
        currentRows.push(row);
      } else {
        const index = currentRows.findIndex(
          selectedRow => selectedRow.id === row.id,
        );
        currentRows.splice(index, 1);
      }
      setselectedRows(currentRows);
    }

    function changeAll(e: ChangeEvent<HTMLInputElement>) {
      if (e.target.checked) {
        setselectedRows([...rows]);
      } else {
        setselectedRows([]);
      }
    }
    return (
      <Table.Wrapper>
        <Table {...args}>
          <Table.Head>
            <Table.Row>
              <Table.Cell>
                <Checkbox
                  indeterminate={
                    selectedRows?.length > 0 &&
                    selectedRows?.length !== rows.length
                      ? true
                      : false
                  }
                  checked={selectedRows?.length === rows.length ? true : false}
                  onChange={e => changeAll(e)}
                  aria-label="Velg alle"
                />
              </Table.Cell>
              {mappedHeaderCells}
            </Table.Row>
          </Table.Head>
          <Table.Body>
            {rows.map(row => {
              const isSelected = selectedRows.find(
                selectedRow => row.id === selectedRow.id,
              )
                ? true
                : false;
              return (
                <Table.Row
                  key={`row-${row.id}`}
                  hoverable
                  selected={isSelected}
                >
                  <Table.Cell>
                    <Checkbox
                      id={row.id}
                      name={row.dommer}
                      checked={isSelected}
                      onChange={e => handleChange(e, row)}
                      aria-label={`Velg rad ${row.id}`}
                    />
                  </Table.Cell>
                  <Table.Cell>{row.dommer}</Table.Cell>
                  <Table.Cell>{row.domstol}</Table.Cell>
                  <Table.Cell>{row.favorittRett}</Table.Cell>
                  <Table.Cell>{row.favorittDyr}</Table.Cell>
                </Table.Row>
              );
            })}
          </Table.Body>
        </Table>
      </Table.Wrapper>
    );
  },
});

export const Sortable = meta.story({
  render: args => {
    const [headerSortCells, setHeaderSortCells] =
      useState<Array<HeaderCellToSort>>(headerCells);
    const [dataCellContents, setDataCellContents] =
      useState<Array<Array<string>>>();

    useEffect(() => {
      if (headerSortCells) {
        const sortedData = handleSort(data);
        const mappedCellContents = mapCellContents(sortedData, headerSortCells);
        setDataCellContents(mappedCellContents);
      }
    }, [headerSortCells]);

    const onClickSort = (sortHeaderCell: HeaderCellToSort) => {
      const updateSortInfo = headerSortCells.map(
        (headerCell): HeaderCellToSort => {
          if (sortHeaderCell.dataName === headerCell.dataName) {
            return {
              ...sortHeaderCell,
              isSorted: true,
              sortOrder:
                sortHeaderCell.sortOrder === 'ascending'
                  ? 'descending'
                  : 'ascending',
            };
          }
          return {
            ...headerCell,
            isSorted: false,
            sortOrder: headerCell.sortOrder ? 'none' : undefined,
          };
        },
      );
      setHeaderSortCells(updateSortInfo);
    };

    const handleSort = (data: Array<CellDataToSort>) =>
      data.sort((a, b) => {
        const sorted = headerSortCells.find(headerCell => headerCell.isSorted);
        if (!sorted) return 1;

        const { sortOrder, dataName } = sorted;
        const name = dataName as keyof CellDataToSort;

        if (sortOrder === 'ascending') return a[name] > b[name] ? 1 : -1;
        if (sortOrder === 'descending') return a[name] < b[name] ? 1 : -1;
        return 0;
      });

    return (
      <Table.Wrapper>
        <Table {...args}>
          <Table.Head>
            <Table.Row>
              {headerSortCells.map(headerCell => {
                if (!headerCell.sortOrder) {
                  return (
                    <Table.Cell key={`head-${headerCell.dataName}`}>
                      {headerCell.name}
                    </Table.Cell>
                  );
                }
                return (
                  <Table.SortCell
                    key={`head-${headerCell.dataName}`}
                    onClick={() => onClickSort(headerCell)}
                    isSorted={headerCell.isSorted}
                    sortOrder={
                      headerCell.sortOrder === 'none'
                        ? undefined
                        : headerCell.sortOrder
                    }
                  >
                    {headerCell.name}
                  </Table.SortCell>
                );
              })}
            </Table.Row>
          </Table.Head>
          <Table.Body>
            {dataCellContents?.map(row => (
              <Table.Row key={row.toString()}>
                {row.map(cellContent => (
                  <Table.Cell key={`body-${cellContent}`}>
                    {cellContent}
                  </Table.Cell>
                ))}
              </Table.Row>
            ))}
          </Table.Body>
        </Table>
      </Table.Wrapper>
    );
  },
});

export const Collapsible = meta.story({
  parameters: {
    chromatic: { disableSnapshot: true },
  },
  args: { collapseBelow: 'sm' },
  render: args => (
    <Table.Wrapper>
      <Table {...args}>
        <Table.Head>
          <Table.Row>
            <Table.Cell>{headerCells[0].name}</Table.Cell>
            <Table.Cell collapseKey={colKeys[1]}>
              {headerCells[1].name}
            </Table.Cell>
            <Table.Cell collapseKey={colKeys[2]}>
              {headerCells[2].name}
            </Table.Cell>
            <Table.Cell collapseKey={colKeys[3]}>
              {headerCells[3].name}
            </Table.Cell>
          </Table.Row>
        </Table.Head>
        <Table.Body>
          {data.map(row => (
            <Table.Row key={row.dommer}>
              <Table.Cell>{row.dommer}</Table.Cell>
              <Table.Cell collapseKey={colKeys[1]}>{row.domstol}</Table.Cell>
              <Table.Cell collapseKey={colKeys[2]}>
                {row.favorittRett}
              </Table.Cell>
              <Table.Cell collapseKey={colKeys[3]}>
                {row.favorittDyr}
              </Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table>
    </Table.Wrapper>
  ),
  decorators: [
    Story =>
      windowWidthDecorator(
        <Story />,
        'Kollapset versjon vises ved sm brekkpunkt.',
      ),
  ],
});

export const Collapsed = meta.story({
  args: { collapseBelow: 'xl' },
  render: args => (
    <Table.Wrapper>
      <Table {...args}>
        <Table.Head>
          <Table.Row>
            <Table.Cell>{headerCells[0].name}</Table.Cell>
            <Table.Cell collapseKey={colKeys[1]}>
              {headerCells[1].name}
            </Table.Cell>
            <Table.Cell collapseKey={colKeys[2]}>
              {headerCells[2].name}
            </Table.Cell>
            <Table.Cell collapseKey={colKeys[3]}>
              {headerCells[3].name}
            </Table.Cell>
          </Table.Row>
        </Table.Head>
        <Table.Body>
          {data.map(row => (
            <Table.Row key={row.dommer}>
              <Table.Cell>{row.dommer}</Table.Cell>
              <Table.Cell collapseKey={colKeys[1]}>{row.domstol}</Table.Cell>
              <Table.Cell collapseKey={colKeys[2]}>
                {row.favorittRett}
              </Table.Cell>
              <Table.Cell collapseKey={colKeys[3]}>
                {row.favorittDyr}
              </Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table>
    </Table.Wrapper>
  ),
});

export const CollapsibleWithButtonAndIcons = meta.story({
  parameters: {
    chromatic: { disableSnapshot: true },
  },
  args: { collapseBelow: 'sm' },
  render: args => {
    const deleteButton = (
      <Button
        purpose="secondary"
        icon={TrashIcon}
        iconPosition="left"
        size="small"
      >
        Fjern tilgang
      </Button>
    );
    return (
      <Table {...args}>
        <Table.Head>
          <Table.Row>
            <Table.Cell>Navn til venstre</Table.Cell>
            <Table.Cell collapseKey="navn-hoyre">Navn til høyre</Table.Cell>
            <Table.Cell collapseKey="rolle">Rolle</Table.Cell>
            <Table.Cell collapseKey="aksjoner">Aksjoner</Table.Cell>
          </Table.Row>
        </Table.Head>
        <Table.Body>
          {data.map(item => (
            <Table.Row key={item.dommer}>
              <Table.Cell layout="text and icon">
                {adminIcon} {item.dommer}
              </Table.Cell>
              <Table.Cell collapseKey="navn-hoyre" layout="text and icon">
                {item.dommer} {adminIcon}
              </Table.Cell>
              <Table.Cell collapseKey="rolle">Admin</Table.Cell>
              <Table.Cell collapseKey="aksjoner" layout="center">
                {deleteButton}
              </Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table>
    );
  },
});

export const WithScroll = meta.story({
  render: args => (
    <>
      <Paragraph withMargins>
        Denne tabellen kan scrolles horisontalt når den blir bredere enn
        vinduets bredde. Du kan teste ut dette ved å gjøre nettleservinduet ditt
        mindre.
      </Paragraph>
      <Table.Wrapper>
        <Table {...args}>
          <Table.Head>
            <Table.Row>
              <Table.Cell type="data"></Table.Cell>
              {headerCells.map(headerCell => (
                <Table.Cell
                  key={`head-${headerCell.dataName}`}
                  type="head"
                  scope="col"
                >
                  {headerCell.name}
                </Table.Cell>
              ))}
            </Table.Row>
          </Table.Head>
          <Table.Body>
            {data.map(item => (
              <Table.Row key={item.dommer}>
                <Table.Cell type="head" scope="row">
                  Header
                </Table.Cell>
                <Table.Cell> {item.dommer} </Table.Cell>
                <Table.Cell> {item.domstol} </Table.Cell>
                <Table.Cell> {item.favorittRett} </Table.Cell>
                <Table.Cell> {item.favorittDyr} </Table.Cell>
              </Table.Row>
            ))}
          </Table.Body>
        </Table>
      </Table.Wrapper>
    </>
  ),
});

export const InteractiveContent = meta.story({
  render: args => (
    <Table.Wrapper>
      <Table {...args}>
        <Table.Head>
          <Table.Row>
            <Table.Cell>Dokument</Table.Cell>
            <Table.Cell>Sakbehandler</Table.Cell>
            <Table.Cell>Status</Table.Cell>
          </Table.Row>
        </Table.Head>
        <Table.Body>
          {data.map(item => (
            <Table.Row key={item.dommer} hoverable>
              <Table.Cell>
                <Link href="#"> Dokument.pdf</Link>
              </Table.Cell>
              <Table.Cell>{item.dommer}</Table.Cell>
              <Table.Cell>Ulest</Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table>
    </Table.Wrapper>
  ),
});

export const WithFilterCells = meta.story({
  render: args => {
    const categories = ['fil', 'bilag', 'vedlegg', 'katt'];
    type Category = (typeof categories)[number];
    const [filters, setFilters] = useState<Set<Category>>(new Set());
    const [pendingFilters, setPendingFilters] = useState<Set<Category>>(
      new Set(),
    );
    const [sortOrder, setSortOrder] = useState<
      'ascending' | 'descending' | undefined
    >();
    const [popoverOpen, setPopoverOpen] = useState(false);

    const sortedData = [...data].sort((a, b) => {
      if (!sortOrder) return 0;

      const comparison = a.dommer.localeCompare(b.dommer, 'nb');
      return sortOrder === 'ascending' ? comparison : -comparison;
    });

    return (
      <Table.Wrapper>
        <Table {...args}>
          <Table.Head>
            <Table.Row>
              <Table.FilterCell
                sortOrder={sortOrder}
                badgeCount={filters.size}
                popoverGroupProps={{
                  isOpen: popoverOpen,
                  setIsOpen: setPopoverOpen,
                }}
                popoverProps={{
                  withCloseButton: false,
                  sizeProps: {
                    height: '350px',
                    width: '250px',
                  },
                }}
                popoverChildren={
                  <VStack position="relative" height="100%">
                    <VStack
                      gap="x0.75"
                      role="group"
                      aria-labelledby="sort-label"
                    >
                      <Typography
                        id="sort-label"
                        typographyType="label-medium"
                        as="span"
                      >
                        Sorter
                      </Typography>
                      <HStack gap="x0.75">
                        <Button
                          purpose="secondary"
                          size="small"
                          onClick={() => setSortOrder('ascending')}
                          icon={ArrowUpIcon}
                        >
                          Stigende
                        </Button>
                        <Button
                          purpose="secondary"
                          size="small"
                          onClick={() => setSortOrder('descending')}
                          icon={ArrowDownIcon}
                        >
                          Synkende
                        </Button>
                      </HStack>
                    </VStack>
                    <VStack gap="x0.5" marginBlock="x0.75" overflowY="auto">
                      <Paragraph>
                        Disse filtre viser hvordan de bør interagere med badge
                        og knapper som setter filtre. De filtrerer ikke
                        tabellen.
                      </Paragraph>
                      {categories.map(category => (
                        <Checkbox
                          key={category}
                          label={category}
                          checked={pendingFilters.has(category)}
                          onChange={() => {
                            const newFilters = new Set(pendingFilters);
                            if (newFilters.has(category)) {
                              newFilters.delete(category);
                            } else {
                              newFilters.add(category);
                            }
                            setPendingFilters(newFilters);
                          }}
                        />
                      ))}
                    </VStack>
                    <VStack gap="x0.75">
                      <Typography as="span" color="text-medium">
                        {pendingFilters.size}{' '}
                        {pendingFilters.size === 1 ? 'filter' : 'filtre'} valgt
                      </Typography>
                      <HStack gap="x0.75">
                        <Button
                          size="small"
                          onClick={() => {
                            setFilters(new Set(pendingFilters));
                            setPopoverOpen(false);
                          }}
                        >
                          Filtrer
                        </Button>
                        <Button
                          size="small"
                          purpose="secondary"
                          onClick={() => {
                            setFilters(new Set());
                            setPendingFilters(new Set());
                          }}
                        >
                          Tøm filter
                        </Button>
                      </HStack>
                    </VStack>
                  </VStack>
                }
              >
                Dommer
              </Table.FilterCell>
              <Table.Cell>Domstol</Table.Cell>
              <Table.Cell>Favoritt dyr</Table.Cell>
            </Table.Row>
          </Table.Head>
          <Table.Body>
            {sortedData.map(item => (
              <Table.Row key={item.dommer}>
                <Table.Cell>{item.dommer}</Table.Cell>
                <Table.Cell>{item.domstol}</Table.Cell>
                <Table.Cell>{item.favorittDyr}</Table.Cell>
              </Table.Row>
            ))}
          </Table.Body>
        </Table>
      </Table.Wrapper>
    );
  },
});

export const ColumnAndRowHeaders = meta.story({
  render: args => (
    <Table.Wrapper>
      <Table {...args}>
        <Table.Head>
          <Table.Row>
            <Table.Cell type="data"></Table.Cell>
            {headerCells.map(headerCell => (
              <Table.Cell
                key={`head-${headerCell.dataName}`}
                type="head"
                scope="col"
              >
                {headerCell.name}
              </Table.Cell>
            ))}
          </Table.Row>
        </Table.Head>
        <Table.Body>
          {data.map(item => (
            <Table.Row key={item.dommer}>
              <Table.Cell type="head" scope="row">
                Header
              </Table.Cell>
              <Table.Cell> {item.dommer} </Table.Cell>
              <Table.Cell> {item.domstol} </Table.Cell>
              <Table.Cell> {item.favorittRett} </Table.Cell>
              <Table.Cell> {item.favorittDyr} </Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table>
    </Table.Wrapper>
  ),
});

export const Complex = meta.story({
  render: args => (
    <Table.Wrapper>
      <Table {...args} stickyHeader>
        <colgroup>
          <col />
        </colgroup>
        <colgroup span={2}></colgroup>
        <colgroup span={2}></colgroup>
        <Table.Body>
          <Table.Row>
            <Table.Cell rowSpan={2}></Table.Cell>
            <Table.Cell type="head" colSpan={2} scope="colgroup">
              Mars
            </Table.Cell>
            <Table.Cell type="head" colSpan={2} scope="colgroup">
              Venus
            </Table.Cell>
          </Table.Row>
          <Table.Row type="head">
            <Table.Cell type="head" scope="col">
              Produced
            </Table.Cell>
            <Table.Cell type="head" scope="col">
              Sold
            </Table.Cell>
            <Table.Cell type="head" scope="col">
              Produced
            </Table.Cell>
            <Table.Cell type="head" scope="col">
              Sold
            </Table.Cell>
          </Table.Row>
          <Table.Row>
            <Table.Cell type="head" scope="row">
              Teddy Bears
            </Table.Cell>
            <Table.Cell>50,000</Table.Cell>
            <Table.Cell>30,000</Table.Cell>
            <Table.Cell>100,000</Table.Cell>
            <Table.Cell>80,000</Table.Cell>
          </Table.Row>
          <Table.Row>
            <Table.Cell type="head" scope="row">
              Board Games
            </Table.Cell>
            <Table.Cell>10,000</Table.Cell>
            <Table.Cell>5,000</Table.Cell>
            <Table.Cell>12,000</Table.Cell>
            <Table.Cell>9,000</Table.Cell>
          </Table.Row>
          <Table.Row>
            <Table.Cell type="head" scope="row">
              Dolls
            </Table.Cell>
            <Table.Cell>50,000</Table.Cell>
            <Table.Cell>30,000</Table.Cell>
            <Table.Cell>100,000</Table.Cell>
            <Table.Cell>80,000</Table.Cell>
          </Table.Row>
          <Table.Row>
            <Table.Cell type="head" scope="row">
              Action Figures
            </Table.Cell>
            <Table.Cell>10,000</Table.Cell>
            <Table.Cell>5,000</Table.Cell>
            <Table.Cell>12,000</Table.Cell>
            <Table.Cell>9,000</Table.Cell>
          </Table.Row>
        </Table.Body>
      </Table>
    </Table.Wrapper>
  ),
});
