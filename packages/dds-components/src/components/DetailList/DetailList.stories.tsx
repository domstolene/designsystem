import preview from '#.storybook/preview';

import {
  StoryLabel,
  commonArgTypesWithNodeChildren,
  labelText,
  windowWidthDecorator,
} from '../../storybook';
import { InlineButton } from '../InlineButton';
import { VStack } from '../layout';
import { StoryVStack } from '../layout/Stack/storybook-utils';

import {
  DETAIL_LIST_DENSITIES,
  DETAIL_LIST_SIZES,
  DetailList,
  DetailListDesc,
  DetailListRow,
  DetailListTerm,
} from '.';

const meta = preview.meta({
  title: 'dds-components/Components/DetailList',
  component: DetailList,
  argTypes: {
    ...commonArgTypesWithNodeChildren,
  },
});

export default meta;

const children = [
  <DetailListRow>
    <DetailListTerm>Term</DetailListTerm>
    <DetailListDesc>Beskrivelse</DetailListDesc>
    <DetailListDesc textAlign="right">
      <InlineButton
        onClick={() => {
          //kun for showcase
        }}
      >
        Knapp
      </InlineButton>
    </DetailListDesc>
  </DetailListRow>,
  <DetailListRow>
    <DetailListTerm>Term</DetailListTerm>
    <DetailListDesc>Beskrivelse</DetailListDesc>
    <DetailListDesc textAlign="right">
      <InlineButton
        onClick={() => {
          //kun for showcase
        }}
      >
        Knapp
      </InlineButton>
    </DetailListDesc>
  </DetailListRow>,
  <DetailListRow>
    <DetailListTerm>Term</DetailListTerm>
    <DetailListDesc>Beskrivelse</DetailListDesc>
    <DetailListDesc textAlign="right">
      <InlineButton
        onClick={() => {
          //kun for showcase
        }}
      >
        Knapp
      </InlineButton>
    </DetailListDesc>
  </DetailListRow>,
  <DetailListRow>
    <DetailListTerm>Term</DetailListTerm>
    <DetailListDesc>Beskrivelse</DetailListDesc>
    <DetailListDesc textAlign="right">
      <InlineButton
        onClick={() => {
          //kun for showcase
        }}
      >
        Knapp
      </InlineButton>
    </DetailListDesc>
  </DetailListRow>,
];

export const Preview = meta.story({
  render: args => <DetailList {...args}>{children}</DetailList>,
});

export const Sizes = meta.story({
  render: args => (
    <StoryVStack gap="x1.5">
      {DETAIL_LIST_SIZES.map(size => (
        <VStack width="100%" gap="x0.25">
          <StoryLabel>{labelText(size)}</StoryLabel>
          <DetailList {...args} key={size} size={size}>
            {children}
          </DetailList>
        </VStack>
      ))}
    </StoryVStack>
  ),
});

export const Densities = meta.story({
  render: args => (
    <StoryVStack gap="x1.5">
      {DETAIL_LIST_DENSITIES.map(density => (
        <VStack key={density} width="100%" gap="x0.25">
          <StoryLabel>{labelText(density)}</StoryLabel>
          <DetailList {...args} density={density}>
            {children}
          </DetailList>
        </VStack>
      ))}
    </StoryVStack>
  ),
});

export const SmallScreen = meta.story({
  render: args => (
    <DetailList {...args} smallScreenBreakpoint="xl">
      {children}
    </DetailList>
  ),
});

export const Responsive = meta.story({
  parameters: {
    chromatic: { disableSnapshot: true },
  },
  decorators: [
    Story =>
      windowWidthDecorator(
        <Story />,
        'Versjonen for liten skjerm vises ved sm brekkpunkt og nedover.',
      ),
  ],
  args: { smallScreenBreakpoint: 'sm' },
  render: args => <DetailList {...args}>{children}</DetailList>,
});
