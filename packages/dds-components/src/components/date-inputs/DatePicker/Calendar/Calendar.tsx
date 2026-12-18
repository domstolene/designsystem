import { GregorianCalendar } from '@internationalized/date';
import {
  type AriaCalendarProps,
  type DateValue,
  useCalendar,
} from '@react-aria/calendar';
import { useLocale } from '@react-aria/i18n';
import { useCalendarState } from '@react-stately/calendar';
import {
  type KeyboardEvent,
  type KeyboardEventHandler,
  useContext,
} from 'react';

import { createTexts, useTranslation } from '../../../../i18n';
import { cn, optAttr } from '../../../../utils';
import { Button } from '../../../Button';
import utilStyles from '../../../helpers/styling/utilStyles.module.css';
import { ArrowLeftIcon, ArrowRightIcon } from '../../../Icon/icons';
import { HStack, VStack } from '../../../layout';
import { Heading } from '../../../Typography';
import styles from '../../common/DateInput.module.css';
import {
  CalendarPopoverContext,
  CalendarTitleIdContext,
} from '../CalendarPopover';
import { CalendarGrid } from './CalendarGrid';

function createCalendar(identifier: string) {
  switch (identifier) {
    case 'gregory':
      return new GregorianCalendar();
    default:
      throw new Error(`Unsupported calendar ${identifier}`);
  }
}

export type CalendarProps<T extends DateValue> = AriaCalendarProps<T>;

export function Calendar<T extends DateValue>(props: CalendarProps<T>) {
  const { t } = useTranslation();
  const { locale } = useLocale();
  const state = useCalendarState({
    ...props,
    createCalendar,
    locale,
  });
  const {
    calendarProps,
    prevButtonProps: { onPress: onPrev },
    nextButtonProps: { onPress: onNext },
    title,
  } = useCalendar(props, state);

  const isPrevDisabled =
    !!props.minValue && state.visibleRange.start.compare(props.minValue) <= 0;

  const isNextDisabled =
    !!props.maxValue && state.visibleRange.end.compare(props.maxValue) >= 0;
  const { onClose, closeButtonRef } = useContext(CalendarPopoverContext);
  const titleId = useContext(CalendarTitleIdContext);

  const closeOnKeyboardBlurBack: KeyboardEventHandler<HTMLButtonElement> = (
    event: KeyboardEvent<HTMLButtonElement>,
  ) => {
    if (event.key === 'Tab' && event.shiftKey === true) {
      if (!closeButtonRef?.current?.checkVisibility()) {
        onClose();
      }
    }
  };

  return (
    <VStack
      {...calendarProps}
      gap="x0.25"
      height="calc(var(--dds-size-10) * 8 + var(--dds-spacing-x0-5))"
    >
      <HStack justifyContent="space-between" alignItems="center">
        <Button
          aria-hidden={optAttr(isPrevDisabled)}
          type="button"
          aria-label={t(texts.previousMonth)}
          onClick={e => onPrev?.(e as never)}
          size="small"
          purpose="tertiary"
          icon={ArrowLeftIcon}
          htmlProps={{ onKeyDown: closeOnKeyboardBlurBack }}
          className={cn(
            styles['calendar__month-button'],
            isPrevDisabled && utilStyles.invisible,
          )}
        />
        <Heading
          level={2}
          id={titleId}
          typographyType="heading-xsmall"
          className={styles.calendar__header__month}
        >
          {title}
        </Heading>
        <Button
          type="button"
          aria-hidden={optAttr(isNextDisabled)}
          aria-label={t(texts.nextMonth)}
          onClick={e => onNext?.(e as never)}
          size="small"
          purpose="tertiary"
          icon={ArrowRightIcon}
          className={cn(
            styles['calendar__month-button'],
            isNextDisabled && utilStyles.invisible,
          )}
        />
      </HStack>
      <CalendarGrid state={state} />
    </VStack>
  );
}

Calendar.displayName = 'Calendar';

const texts = createTexts({
  nextMonth: {
    nb: 'Neste måned',
    no: 'Neste måned',
    nn: 'Neste månad',
    en: 'Next month',
    se: 'Boahte mánu',
  },
  previousMonth: {
    nb: 'Forrige måned',
    no: 'Forrige måned',
    nn: 'Førre månad',
    en: 'Previous month',
    se: 'Ovddit mánu',
  },
});
