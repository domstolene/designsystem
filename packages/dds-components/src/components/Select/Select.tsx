import {
  type HTMLAttributes,
  type JSX,
  type ReactNode,
  type Ref,
  useCallback,
  useContext,
  useId,
} from 'react';
import {
  type ClearIndicatorProps,
  type ControlProps,
  type DropdownIndicatorProps,
  type GroupBase,
  type InputProps,
  type OptionProps,
  default as ReactSelect,
  type Props as ReactSelectProps,
  type SelectInstance,
  type SingleValueProps,
} from 'react-select';

import { LanguageContext } from '../../i18n';
import { type WithRequiredIf } from '../../types';
import {
  cn,
  derivativeIdGenerator,
  readOnlyKeyDownHandler,
  searchFilter,
  spaceSeparatedIdListGenerator,
} from '../../utils';
import {
  type CommonInputProps,
  type InputIconProps,
  type InputSize,
  getInputWidth,
} from '../helpers/Input';
import inputStyles from '../helpers/Input/Input.module.css';
import { InputMessage, renderInputMessage } from '../InputMessage';
import { Box } from '../layout';
import { ThemeContext } from '../ThemeProvider';
import { renderLabel } from '../Typography/Label/Label.utils';
import styles from './Select.module.css';
import { getCustomStyles, prefix } from './Select.styles';
import { selectTexts } from './Select.texts';
import {
  CustomOption,
  CustomSingleValue,
  DDSClearIndicator,
  DDSControl,
  DDSDropdownIndicator,
  DDSInput,
  DDSMultiValueRemove,
  DDSNoOptionsMessage,
  DDSOption,
  DDSValueContainer,
} from './SelectComponents';

export interface SelectOption<TValue = unknown> {
  label: string | number;
  value: TValue;
}

type WrappedReactSelectProps<
  Option,
  IsMulti extends boolean,
  Group extends GroupBase<Option>,
> = WithRequiredIf<
  Option extends SelectOption ? false : true,
  ReactSelectProps<Option, IsMulti, Group>,
  'getOptionLabel' | 'getOptionValue'
>;

export type SelectProps<Option = unknown, IsMulti extends boolean = false> = {
  /**Størrelsen på komponenten.
   * @default "medium"
   */
  componentSize?: InputSize;
  /**Nedtrekkslisten blir `readonly` og får readOnly styling. */
  readOnly?: boolean;
  /** CSS klassenavn. */
  className?: string;
  /** Inline styling. */
  style?: React.CSSProperties;
  /** Custom element som vises for det valgte elementet. */
  customOptionElement?: (
    props: OptionProps<Option, IsMulti, GroupBase<Option>>,
  ) => JSX.Element;
  /** Custom element som vises i listen over alternativer. */
  customSingleValueElement?: (
    props: SingleValueProps<Option, IsMulti, GroupBase<Option>>,
  ) => JSX.Element;
  /** Testid. Legges på control-div med suffiks "control", samt alternativene på formen `"<data-testid>-option-<option.value>"`. */
  'data-testid'?: string;
  /**Ref til komponenten. */
  ref?: SelectForwardRefType<Option, IsMulti>;
  /** Bruk `hasOverriddenValue` når systemet har endret verdien uten at brukeren har gjort noe. Bruk ikke denne prop ved reset. */
  hasOverriddenValue?: boolean;
} & CommonInputProps &
  InputIconProps &
  Pick<HTMLAttributes<HTMLInputElement>, 'aria-required'> &
  WrappedReactSelectProps<Option, IsMulti, GroupBase<Option>>;

export type SelectForwardRefType<Option, IsMulti extends boolean> = Ref<
  SelectInstance<Option, IsMulti, GroupBase<Option>>
>;

export function Select<Option = unknown, IsMulti extends boolean = false>({
  id,
  label,
  componentSize = 'medium',
  errorMessage,
  tip,
  'aria-required': ariaRequired,
  readOnly,
  options,
  isMulti,
  value,
  icon,
  defaultValue,
  width,
  closeMenuOnSelect,
  className,
  style,
  isDisabled,
  isClearable = true,
  placeholder,
  menuPortalTarget,
  menuPlacement = 'auto',
  customOptionElement,
  customSingleValueElement,
  'data-testid': dataTestId,
  onKeyDown,
  openMenuOnClick,
  ref,
  instanceId,
  afterLabelContent,
  hideSelectedOptions,
  hasOverriddenValue = false,
  ...rest
}: SelectProps<Option, IsMulti>) {
  const themeContext = useContext(ThemeContext);
  const language = useContext(LanguageContext)?.language ?? 'nb';

  if (!themeContext) {
    throw new Error('Select must be used within a ThemeProvider');
  }

  const portalTarget = menuPortalTarget ?? themeContext?.el;

  const generatedId = useId();
  const uniqueId = id ?? `${generatedId}-select`;

  const singleValueId = !isMulti ? `${uniqueId}-singleValue` : undefined;
  const hasErrorMessage = !!errorMessage;
  const showRequiredStyling = !!(rest.required || ariaRequired);

  const tipId = derivativeIdGenerator(uniqueId, 'tip');
  const errorMessageId = derivativeIdGenerator(uniqueId, 'errorMessage');
  const overriddenValueId = hasOverriddenValue
    ? derivativeIdGenerator(uniqueId, 'overriddenValue')
    : undefined;

  const inputWidth = getInputWidth(
    width,
    componentSize === 'xsmall' && 'var(--dds-input-default-width-xsmall)',
  );

  const customInput = useCallback(
    <Option, IsMulti extends boolean>(
      props: InputProps<Option, IsMulti>,
    ): ReactNode => (
      <DDSInput
        {...props}
        readOnly={readOnly}
        aria-required={ariaRequired}
        aria-activedescendant={
          props['aria-activedescendant'] === ''
            ? undefined
            : props['aria-activedescendant']
        }
        ariaInvalid={hasErrorMessage}
        ariaDescribedby={spaceSeparatedIdListGenerator([
          singleValueId,
          tip ? tipId : undefined,
          errorMessage ? errorMessageId : undefined,
        ])}
      />
    ),
    [],
  );

  const customSingleValue = useCallback(
    (
      props: SingleValueProps<Option, IsMulti, GroupBase<Option>>,
    ): ReactNode => (
      <CustomSingleValue
        {...props}
        id={singleValueId}
        Element={customSingleValueElement}
      />
    ),
    [],
  );

  const customClearIndicator = useCallback(
    (
      props: ClearIndicatorProps<Option, IsMulti, GroupBase<Option>>,
    ): ReactNode => <DDSClearIndicator {...props} />,
    [],
  );

  const customDropdownIndicator = useCallback(
    (
      props: DropdownIndicatorProps<Option, IsMulti, GroupBase<Option>>,
    ): ReactNode => (
      <DDSDropdownIndicator {...props} componentSize={componentSize} />
    ),
    [],
  );

  const customControl = useCallback(
    (props: ControlProps<Option, IsMulti, GroupBase<Option>>): ReactNode => (
      <DDSControl
        {...props}
        componentSize={componentSize}
        readOnly={readOnly}
        icon={icon}
        dataTestId={dataTestId}
      />
    ),
    [componentSize, readOnly, icon, dataTestId],
  );

  const customOptionComponent = useCallback(
    (props: OptionProps<Option, IsMulti, GroupBase<Option>>): ReactNode => {
      const optionTestId = dataTestId
        ? `${dataTestId}-option-${String(
            rest.getOptionValue?.(props.data) ??
              (props.data as SelectOption).value,
          )}`
        : undefined;

      if (customOptionElement) {
        return (
          <CustomOption
            {...props}
            customElement={customOptionElement}
            testId={optionTestId}
          />
        );
      } else {
        return <DDSOption {...props} testId={optionTestId} />;
      }
    },
    [customOptionElement, dataTestId, rest.getOptionValue],
  );

  const reactSelectProps: ReactSelectProps<
    Option,
    IsMulti,
    GroupBase<Option>
  > & { overriddenValueId?: string } = {
    options,
    value,
    defaultValue,
    isDisabled: !!isDisabled,
    isClearable,
    hideSelectedOptions: hideSelectedOptions ? hideSelectedOptions : false,
    placeholder: placeholder ? placeholder : '',
    closeMenuOnSelect: closeMenuOnSelect ? closeMenuOnSelect : !isMulti,
    isMulti,
    instanceId: instanceId ?? useId(),
    inputId: uniqueId,
    name: uniqueId,
    menuPortalTarget: portalTarget,
    menuPlacement,
    classNamePrefix: prefix,
    styles: getCustomStyles<Option>(
      componentSize,
      hasErrorMessage,
      readOnly,
      hasOverriddenValue,
    ),
    filterOption: (option, inputValue) => {
      const { label } = option;
      return searchFilter(label, inputValue) || inputValue === '';
    },
    components: {
      Option: customOptionComponent,
      NoOptionsMessage: DDSNoOptionsMessage,
      Input: customInput,
      ValueContainer: DDSValueContainer,
      SingleValue: customSingleValue,
      ClearIndicator: customClearIndicator,
      DropdownIndicator: customDropdownIndicator,
      MultiValueRemove: DDSMultiValueRemove,
      Control: customControl,
    },
    'aria-invalid': hasErrorMessage ? true : undefined,
    onKeyDown: readOnlyKeyDownHandler('select', readOnly, onKeyDown),
    openMenuOnClick: readOnly
      ? false
      : openMenuOnClick
        ? openMenuOnClick
        : undefined,
    ...rest,
    overriddenValueId,
  };

  return (
    <Box
      width={inputWidth}
      position="relative"
      margin="0"
      className={cn(
        className,
        isDisabled && styles['container--disabled'],
        readOnly && styles['container--readonly'],
        inputStyles['input-group'],
      )}
      style={style}
    >
      {renderLabel({
        label,
        componentSize,
        htmlFor: uniqueId,
        showRequiredStyling,
        readOnly,
        afterLabelContent,
      })}
      <ReactSelect {...reactSelectProps} ref={ref} />
      {overriddenValueId && (
        <InputMessage messageType="tip" id={overriddenValueId}>
          {selectTexts.overriddenValue[language]}
        </InputMessage>
      )}
      {renderInputMessage({ tip, tipId, errorMessage, errorMessageId })}
    </Box>
  );
}

Select.displayName = 'Select';
