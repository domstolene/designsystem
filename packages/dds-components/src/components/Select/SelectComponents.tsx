import React, {
  Children,
  type JSX,
  type ReactNode,
  cloneElement,
  isValidElement,
} from 'react';
import {
  type ClearIndicatorProps,
  type ControlProps,
  type DropdownIndicatorProps,
  type InputProps,
  type MultiValueRemoveProps,
  type NoticeProps,
  type OptionProps,
  type SingleValueProps,
  type ValueContainerProps,
  components,
} from 'react-select';

import { cn, spaceSeparatedIdListGenerator } from '../../utils';
import { type InputSize } from '../helpers/Input';
import inputStyles from '../helpers/Input/Input.module.css';
import { Icon, type SvgIcon } from '../Icon';
import { CheckIcon, CloseSmallIcon } from '../Icon/icons';
import { AnimatedChevronUpDownIcon } from '../Icon/icons/animated';
import styles from './Select.module.css';

const {
  Option,
  NoOptionsMessage,
  Input,
  SingleValue,
  ClearIndicator,
  DropdownIndicator,
  MultiValueRemove,
  Control,
  ValueContainer,
} = components;

export const DDSOption = <TValue, IsMulti extends boolean>({
  testId,
  ...props
}: OptionProps<TValue, IsMulti> & { testId?: string }) => (
  <Option
    {...props}
    innerProps={
      {
        ...props.innerProps,
        'data-testid': testId,
      } as OptionProps<TValue, IsMulti>['innerProps'] & {
        'data-testid'?: string;
      }
    }
  >
    {props.isSelected && <Icon icon={CheckIcon} iconSize="component" />}
    {props.children}
  </Option>
);

type CustomOptionProps<TValue, IsMulti extends boolean> = OptionProps<
  TValue,
  IsMulti
> & {
  customElement: (props: OptionProps<TValue, IsMulti>) => JSX.Element;
  testId?: string;
};
export const CustomOption = <TValue, IsMulti extends boolean>({
  testId,
  ...props
}: CustomOptionProps<TValue, IsMulti>): ReactNode => (
  <Option
    {...props}
    innerProps={
      {
        ...props.innerProps,
        'data-testid': testId,
      } as OptionProps<TValue, IsMulti>['innerProps'] & {
        'data-testid'?: string;
      }
    }
  >
    {React.createElement(props.customElement, props)}
  </Option>
);

type CustomSingleValueProps<
  TOption,
  IsMulti extends boolean,
> = SingleValueProps<TOption, IsMulti> & {
  id?: string;
  Element?: (props: SingleValueProps<TOption, IsMulti>) => ReactNode;
};
export const CustomSingleValue = <TOption, IsMulti extends boolean>({
  id,
  Element,
  ...props
}: CustomSingleValueProps<TOption, IsMulti>): ReactNode => (
  <SingleValue {...props}>
    <div id={id} className={styles['inner-single-value']}>
      {Element ? <Element {...props} /> : props.children}
    </div>
  </SingleValue>
);

export const DDSNoOptionsMessage = <TValue, IsMulti extends boolean>(
  props: NoticeProps<TValue, IsMulti>,
) => <NoOptionsMessage {...props}>Ingen treff</NoOptionsMessage>;

export const DDSClearIndicator = <TValue, IsMulti extends boolean>({
  ...props
}: ClearIndicatorProps<TValue, IsMulti>) => (
  <ClearIndicator {...props}>
    <Icon icon={CloseSmallIcon} iconSize="component" />
  </ClearIndicator>
);

export const DDSMultiValueRemove = <TValue, IsMulti extends boolean>(
  props: MultiValueRemoveProps<TValue, IsMulti>,
) => (
  <MultiValueRemove {...props}>
    <Icon icon={CloseSmallIcon} iconSize="component" />
  </MultiValueRemove>
);

export const DDSDropdownIndicator = <TValue, IsMulti extends boolean>(
  props: DropdownIndicatorProps<TValue, IsMulti> & { componentSize: InputSize },
): ReactNode => {
  const { className, componentSize, ...rest } = props;
  const iconState = rest.selectProps.menuIsOpen ? 'up' : 'down';
  return (
    <DropdownIndicator
      {...rest}
      className={cn(
        className,
        styles['dropdown-indicator'],
        inputStyles[`input-with-el-right--${componentSize}`],
      )}
    >
      <Icon
        icon={AnimatedChevronUpDownIcon}
        iconSize="component"
        iconState={iconState}
      />
    </DropdownIndicator>
  );
};

type DDSInputProps<TOption, IsMulti extends boolean> = InputProps<
  TOption,
  IsMulti
> & {
  ariaInvalid: boolean;
  ariaDescribedby?: string;
};

function getOverriddenValueId(selectProps: object) {
  return (selectProps as { overriddenValueId?: string }).overriddenValueId;
}

export const DDSInput = <TOption, IsMulti extends boolean>({
  ariaInvalid,
  ariaDescribedby,
  ...props
}: DDSInputProps<TOption, IsMulti>) => (
  <Input
    {...props}
    aria-invalid={ariaInvalid}
    aria-describedby={spaceSeparatedIdListGenerator([
      ariaDescribedby,
      getOverriddenValueId(props.selectProps),
    ])}
  />
);

export function DDSValueContainer<TOption, IsMulti extends boolean>({
  children,
  ...props
}: ValueContainerProps<TOption, IsMulti>) {
  const overriddenValueId = getOverriddenValueId(props.selectProps);

  // React-select bypasses the custom Input when searching is disabled.
  const content = props.selectProps.isSearchable
    ? children
    : Children.map(children, child => {
        if (
          overriddenValueId &&
          isValidElement<React.AriaAttributes & { role?: string }>(child) &&
          child.props.role === 'combobox'
        ) {
          return cloneElement(child, {
            'aria-describedby': spaceSeparatedIdListGenerator([
              child.props['aria-describedby'],
              overriddenValueId,
            ]),
          });
        }
        return child;
      });

  return <ValueContainer {...props}>{content}</ValueContainer>;
}

type DDSControlProps<TValue, IsMulti extends boolean> = ControlProps<
  TValue,
  IsMulti
> & {
  componentSize: InputSize;
  readOnly?: boolean;
  icon?: SvgIcon;
  dataTestId?: string;
};

type CustomInnerDDSControlProps = React.HTMLAttributes<HTMLDivElement> & {
  'data-testid'?: string;
};

export function DDSControl<TValue, IsMulti extends boolean>(
  props: DDSControlProps<TValue, IsMulti>,
) {
  const {
    componentSize,
    readOnly,
    icon,
    dataTestId,
    className,
    children,
    innerProps,
    ...rest
  } = props;
  const hasIcon = !!icon;
  return (
    <Control
      {...rest}
      innerProps={
        {
          ...innerProps,
          'data-testid': dataTestId ? dataTestId + '-control' : undefined,
        } as CustomInnerDDSControlProps
      }
      className={cn(
        className,
        styles.control,
        rest.isDisabled && styles['control--disabled'],
        readOnly && styles['control--readonly'],
        inputStyles[`input--${componentSize}`],
        hasIcon && inputStyles[`input-with-icon--${componentSize}`],
      )}
    >
      {hasIcon && (
        <Icon
          icon={icon}
          iconSize="component"
          className={cn(
            inputStyles['input-group__absolute-el'],
            inputStyles[`input-group__absolute-el--${componentSize}`],
          )}
        />
      )}
      {children}
    </Control>
  );
}
