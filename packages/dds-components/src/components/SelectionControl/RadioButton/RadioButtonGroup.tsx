import { type ChangeEvent, useId } from 'react';

import { useControllableGroupState } from '../../../hooks/useControllableState';
import {
  type BaseComponentPropsWithChildren,
  getBaseHTMLProps,
} from '../../../types';
import { convertBooleanishToBoolean } from '../../../types/Booleanish';
import { cn } from '../../../utils';
import { renderInputMessage } from '../../InputMessage';
import { renderLabel } from '../../Typography/Label/Label.utils';
import { type SelectionControlGroupCommonProps } from '../common/SelectionControl.types';
import styles from '../SelectionControl.module.css';
import {
  RadioButtonGroupContext,
  type RadioButtonGroupContextProps,
} from './RadioButtonGroupContext';

export type RadioButtonGroupProps<T extends string | number> =
  BaseComponentPropsWithChildren<
    HTMLDivElement,
    SelectionControlGroupCommonProps & {
      /** Gir alle barna `name` prop.*/
      name?: string;
      /**Funksjonen for onChange-event for barna. */
      onChange?: (
        event: ChangeEvent<HTMLInputElement>,
        value: T | undefined,
      ) => void;
      /** Gjør alle barna påkrevd ved å gi dem `required` prop. Legger en markør (*) bak ledeteksten. */
      required?: boolean;
      /**Verdi - en `<RadioButton>` med denne verdien blir valgt med controlled state. */
      value?: T | undefined;
      /**Default verdi - en `<RadioButton>` med denne verdien blir forhåndsvalgt med uncontrolled state. */
      defaultValue?: T | undefined;
    }
  >;

export const RadioButtonGroup = <T extends string | number = string>({
  name,
  label,
  groupId,
  errorMessage,
  tip,
  disabled = false,
  readOnly = false,
  direction = 'row',
  value,
  defaultValue,
  children,
  required = false,
  onChange,
  size = 'medium',
  id,
  className,
  style,
  htmlProps = {},
  ...rest
}: RadioButtonGroupProps<T>) => {
  const { 'aria-required': ariaRequired = false } = htmlProps;

  const generatedId = useId();
  const uniqueGroupId = groupId ?? `${generatedId}-radioButtonGroup`;

  const { groupValue, handleChange } = useControllableGroupState({
    value,
    defaultValue,
    onChange,
  });

  const hasErrorMessage = !!errorMessage;
  const showRequiredStyling =
    required || convertBooleanishToBoolean(ariaRequired);

  const tipId = tip && `${uniqueGroupId}-tip`;
  const errorMessageId = errorMessage && `${uniqueGroupId}-errorMessage`;

  const contextProps: RadioButtonGroupContextProps = {
    name,
    disabled,
    defaultValue,
    error: hasErrorMessage,
    errorMessageId: errorMessageId,
    required,
    readOnly,
    value: groupValue,
    onChange: handleChange,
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
      <RadioButtonGroupContext value={{ ...contextProps }}>
        <div
          role="radiogroup"
          aria-labelledby={uniqueGroupId}
          aria-describedby={tipId}
          aria-errormessage={errorMessageId}
          className={cn(styles.group, styles[`group--${direction}`])}
        >
          {children}
        </div>
      </RadioButtonGroupContext>
      {renderInputMessage({ errorMessage, errorMessageId })}
    </div>
  );
};

RadioButtonGroup.displayName = 'RadioButtonGroup';
