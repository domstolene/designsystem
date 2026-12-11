import { type ReactNode } from 'react';

import { optAttr } from '../../../utils';
import { type ExtendedInputSize } from '../../helpers/Input';
import { type TypographyLabelType } from '../Typography';
import { Label, type LabelProps } from './Label';

type RenderLabelProps = {
  label?: ReactNode;
  componentSize?: ExtendedInputSize;
} & Omit<LabelProps, 'withMargins' | 'children' | 'size'>;

export function renderLabel(props: RenderLabelProps) {
  const { label, componentSize, ...rest } = props;

  const hasLabel = !!label;
  const sizes: Record<ExtendedInputSize, TypographyLabelType> = {
    xsmall: 'label-small',
    small: 'label-small',
    medium: 'label-medium',
    large: 'label-medium',
  };

  if (hasLabel)
    return (
      <Label
        {...rest}
        typographyType={optAttr(componentSize && sizes[componentSize])}
        withMargins
      >
        {label}
      </Label>
    );
  return null;
}
