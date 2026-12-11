import preview from '#.storybook/preview';

import {
  categoryHtml,
  ddsProviderDecorator,
  labelText,
} from '../../../storybook';
import { HelpIcon } from '../../Icon/icons';
import { InlineButton } from '../../InlineButton';
import { StoryVStack } from '../../layout/Stack/storybook-utils';
import { Popover, PopoverGroup } from '../../Popover';
import { Paragraph } from '../Paragraph';
import { inlineTgCommonArgTypes } from '../storybook-utils/storyUtils';
import { TG_LABEL_TYPES } from '../Typography';

import { Label } from '.';

const meta = preview.meta({
  title: 'dds-components/Components/Typography/Label',
  component: Label,
  argTypes: {
    htmlFor: { control: false, table: categoryHtml },
    ...inlineTgCommonArgTypes,
  },
  decorators: [ddsProviderDecorator],
});

export default meta;

export const Preview = meta.story({
  args: { children: 'Label' },
});

export const TypographyStyles = meta.story({
  args: { children: 'Label' },
  render: args => (
    <StoryVStack>
      {TG_LABEL_TYPES.map(type => (
        <Label key={type} typographyType={type} {...args}>
          {labelText(type)}
        </Label>
      ))}
    </StoryVStack>
  ),
});

export const readOnly = meta.story({
  args: { children: 'Label', readOnly: true },
});

export const afterLabelContent = meta.story({
  args: {
    children: 'Label',
    afterLabelContent: (
      <PopoverGroup>
        <InlineButton icon={HelpIcon} aria-label="Vis ekstra info" />
        <Popover>
          <Paragraph>Ekstra info her</Paragraph>
        </Popover>
      </PopoverGroup>
    ),
  },
});
