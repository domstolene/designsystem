import {
  type ElementType,
  type LabelHTMLAttributes,
  type ReactNode,
} from 'react';

import {
  type BaseComponentPropsWithChildren,
  type ExtractStrict,
  type Size,
  getBaseHTMLProps,
} from '../../../types';
import { RequiredMarker, cn } from '../../../utils';
import { Icon } from '../../Icon';
import { LockFilledIcon } from '../../Icon/icons';
import {
  type CommonInlineTypographyProps,
  Typography,
  type TypographyLabelType,
} from '../Typography';
import styles from './Label.module.css';

export type LabelSize = ExtractStrict<Size, 'small' | 'medium'>;

export type LabelProps = BaseComponentPropsWithChildren<
  HTMLLabelElement,
  {
    /** Om input knyttet til ledeteksten er påkrevd; påvirker styling. */
    showRequiredStyling?: boolean;
    /** Om input knyttet til ledeteksten er `read-only`; påvirker styling. */
    readOnly?: boolean;
    /**Innhold som står etter ledeteksten (knapp med ekstra info e.l.). */
    afterLabelContent?: ReactNode;
    /**Typografistil basert på utvalget for HTML label tag.  */
    typographyType?: TypographyLabelType;
    /**Returnerer komponenten som en `<span>` til bruk der semantisk `<label>` ikke støttes, som grupperinger. */
    asSpan?: boolean;
  } & CommonInlineTypographyProps &
    Pick<LabelHTMLAttributes<HTMLLabelElement>, 'htmlFor'>
>;

export const Label = ({
  showRequiredStyling,
  typographyType = 'label-medium',
  readOnly,
  id,
  className,
  style,
  htmlProps,
  children,
  afterLabelContent,
  asSpan,
  ...rest
}: LabelProps) => {
  const content = (
    <>
      {readOnly && (
        <Icon
          icon={LockFilledIcon}
          iconSize="4"
          className={styles['read-only__icon']}
        />
      )}
      {children} {showRequiredStyling && <RequiredMarker />}
    </>
  );
  const labelProps = {
    ...getBaseHTMLProps(
      id,
      cn(className, readOnly && styles['read-only']),
      style,
      htmlProps,
      rest,
    ),
    as: asSpan ? ('span' as ElementType) : undefined,
  };
  const render = afterLabelContent ? (
    <Typography
      typographyType={typographyType}
      as="div"
      withMargins={rest.withMargins}
    >
      <Typography
        {...labelProps}
        typographyType={typographyType}
        withMargins={false}
      >
        {content}
      </Typography>
      {afterLabelContent}
    </Typography>
  ) : (
    <Typography {...labelProps} typographyType={typographyType}>
      {content}
    </Typography>
  );
  return render;
};

Label.displayName = 'Label';
