import { useId } from 'react';

import {
  type BaseComponentPropsWithChildren,
  getBaseHTMLProps,
} from '../../../types';
import { convertBooleanishToBoolean } from '../../../types/Booleanish';
import { cn, derivativeIdGenerator } from '../../../utils';
import { renderInputMessage } from '../../InputMessage';
import { renderLabel } from '../../Typography/Label/Label.utils';
import { type SelectionControlGroupCommonProps } from '../common/SelectionControl.types';
import styles from '../SelectionControl.module.css';
import {
  CheckboxGroupContext,
  type CheckboxGroupContextProps,
} from './CheckboxGroupContext';

export type CheckboxGroupProps = BaseComponentPropsWithChildren<
  HTMLDivElement,
  SelectionControlGroupCommonProps & {
    /**Indikerer at det er påkrevd å velge minst ett alternativ. Legger en markør bak ledeteksten. **OBS!** `required` må i tillegg gis til `<Checkbox>`-barna manuelt. */
    required?: boolean;
  }
>;

export const CheckboxGroup = (props: CheckboxGroupProps) => {
  const {
    label,
    direction = 'row',
    errorMessage,
    tip,
    required = false,
    disabled = false,
    readOnly = false,
    groupId,
    children,
    id,
    className,
    style,
    htmlProps = {},
    size = 'medium',
    ...rest
  } = props;

  const { 'aria-required': ariaRequired } = htmlProps;

  const generatedId = useId();
  const uniqueGroupId = groupId ?? `${generatedId}-checkboxGroup`;
  const hasErrorMessage = !!errorMessage;
  const showRequiredStyling =
    required || convertBooleanishToBoolean(ariaRequired);

  const errorMessageId = derivativeIdGenerator(uniqueGroupId, 'errorMessage');
  const tipId = derivativeIdGenerator(uniqueGroupId, 'tip');

  const contextProps: CheckboxGroupContextProps = {
    error: hasErrorMessage,
    errorMessageId: errorMessage ? errorMessageId : undefined,
    uniqueGroupId,
    tipId: tip ? tipId : undefined,
    disabled,
    readOnly,
    size,
  };

  return (
    <div
      {...getBaseHTMLProps(
        id,
        cn(className, styles.container),
        style,
        { ...htmlProps, 'aria-required': ariaRequired },
        rest,
      )}
    >
      {renderLabel({
        asSpan: true,
        label,
        id: uniqueGroupId,
        readOnly,
        showRequiredStyling,
        componentSize: size,
      })}
      {renderInputMessage({ tip, tipId })}
      <CheckboxGroupContext value={{ ...contextProps }}>
        <div
          role="group"
          aria-labelledby={uniqueGroupId}
          aria-describedby={tip ? tipId : undefined}
          className={cn(styles.group, styles[`group--${direction}`])}
        >
          {children}
        </div>
      </CheckboxGroupContext>
      {renderInputMessage({ errorMessage, errorMessageId })}
    </div>
  );
};

CheckboxGroup.displayName = 'CheckboxGroup';
