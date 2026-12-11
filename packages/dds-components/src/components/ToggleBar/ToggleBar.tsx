import { type ChangeEvent, useId, useState } from 'react';

import { getBaseHTMLProps } from '../../types';
import { combineHandlers } from '../../utils';
import { Grid, VStack } from '../layout';
import { renderLabel } from '../Typography/Label/Label.utils';
import { ToggleBarContext } from './ToggleBar.context';
import { type ToggleBarProps, type ToggleBarValue } from './ToggleBar.types';

export const ToggleBar = <T extends string | number = string>(
  props: ToggleBarProps<T>,
) => {
  const {
    children,
    size = 'medium',
    purpose = 'primary',
    label,
    onChange,
    value,
    name,
    width,
    htmlProps,
    className,
    style,
    id,
    ...rest
  } = props;

  const generatedId = useId();
  const uniqueId = id ?? `${generatedId}-ToggleBar`;

  const [groupValue, setGroupValue] = useState<ToggleBarValue>(value);

  const handleChange = combineHandlers(
    (e: ChangeEvent<HTMLInputElement>) => setGroupValue(e.target.value),
    e => onChange && onChange(e, e.target.value as T),
  );

  const labelId = label && `${uniqueId}-label`;

  return (
    <ToggleBarContext
      value={{
        purpose,
        size,
        onChange: handleChange,
        name,
        value: groupValue,
      }}
    >
      <VStack
        {...getBaseHTMLProps(id, className, style, htmlProps, rest)}
        width={width}
        gap="x0.125"
        role="radiogroup"
        aria-labelledby={labelId ?? htmlProps?.['aria-labelledby']}
      >
        {renderLabel({ id: labelId, label, componentSize: size, asSpan: true })}
        <Grid
          defaultPageLayout={false}
          gridAutoFlow="column"
          gridAutoColumns="1fr"
        >
          {children}
        </Grid>
      </VStack>
    </ToggleBarContext>
  );
};

ToggleBar.displayName = 'ToggleBar';
