import {
  type KeyboardEvent,
  type KeyboardEventHandler,
  type ReactElement,
  type ReactNode,
  type RefObject,
  createContext,
  useContext,
  useEffect,
  useId,
  useRef,
} from 'react';
import { createPortal } from 'react-dom';

import {
  useCombinedRef,
  useFloatPosition,
  useMountTransition,
  useOnClickOutside,
  useOnKeyDown,
} from '../../../hooks';
import { useTranslation } from '../../../i18n';
import { commonTexts } from '../../../i18n/commonTexts';
import { cn } from '../../../utils';
import { Button } from '../../Button';
import {
  Backdrop,
  handleElementWithBackdropMount,
  handleElementWithBackdropUnmount,
} from '../../helpers';
import { CloseIcon } from '../../Icon/icons';
import { Box, type Breakpoint, type PaperProps, ShowHide } from '../../layout';
import { Paper } from '../../layout';
import { ThemeContext } from '../../ThemeProvider';
import styles from '../common/DateInput.module.css';
import { type DateField } from './DateField/DateField';

/**------------------------------------------------------------------------
 * CalendarPopover
 *------------------------------------------------------------------------*/

interface CalendarPopoverContextValue {
  anchorRef: RefObject<HTMLDivElement | null> | null;
  closeButtonRef: RefObject<HTMLButtonElement | null> | null;
  isOpen: boolean;
  onClose: () => void;
  showWeekNumbers: boolean;
  closeOtherCalendars: () => void;
}

export const CalendarPopoverContext =
  createContext<CalendarPopoverContextValue>({
    anchorRef: null,
    closeButtonRef: null,
    isOpen: false,
    onClose: () => null,
    showWeekNumbers: true,
    closeOtherCalendars: () => null,
  });

export const CalendarTitleIdContext = createContext<string | undefined>(
  undefined,
);

interface CalendarPopoverProps extends Omit<
  CalendarPopoverContextValue,
  'anchorRef' | 'closeButtonRef'
> {
  children: ReactNode;
}

export const CalendarPopover = ({
  children,
  onClose,
  ...props
}: CalendarPopoverProps) => {
  const anchorRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  useOnKeyDown('Escape', onClose);
  return (
    <CalendarPopoverContext
      value={{
        anchorRef,
        closeButtonRef,
        onClose,
        ...props,
      }}
    >
      {children}
    </CalendarPopoverContext>
  );
};

/**------------------------------------------------------------------------
 * CalendarPopoverAnchor
 *------------------------------------------------------------------------*/

interface CalendarPopoverAnchorProps {
  children: ReactElement<typeof DateField>;
}

export const CalendarPopoverAnchor = ({
  children,
}: CalendarPopoverAnchorProps) => {
  const { anchorRef, closeOtherCalendars } = useContext(CalendarPopoverContext);
  return (
    <div
      ref={anchorRef ?? undefined}
      onFocusCapture={closeOtherCalendars}
      onMouseDown={closeOtherCalendars}
      onPointerDown={closeOtherCalendars}
    >
      {children}
    </div>
  );
};

/**------------------------------------------------------------------------
 * CalendarPopoverContent
 *------------------------------------------------------------------------*/

interface CalendarPopoverContentProps {
  children: ReactNode;
  className?: string;
  smallScreenBreakpoint?: Breakpoint;
}

export const CalendarPopoverContent = ({
  children,
  className,
  smallScreenBreakpoint,
}: CalendarPopoverContentProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const popoverTitleId = `datepicker-popover-title-${useId()}`;
  const modalTitleId = `datepicker-modal-title-${useId()}`;
  const { refs, styles: floatingStyles } = useFloatPosition(null, {
    placement: 'bottom-start',
  });

  const themeContext = useContext(ThemeContext);

  if (!themeContext) {
    throw new Error('DatePicker must be used within a DdsProvider');
  }

  const portalTarget = themeContext.el;
  const { t } = useTranslation();
  const { isOpen, onClose, anchorRef, closeButtonRef } = useContext(
    CalendarPopoverContext,
  );
  const hasTransitionedIn = useMountTransition(isOpen, 500);
  const isMounted = isOpen && hasTransitionedIn;
  const combinedRef = useCombinedRef(refs.setFloating, ref);

  useOnClickOutside([ref, modalRef], onClose);

  useEffect(() => {
    refs.setReference(anchorRef?.current ?? null);
  }, []);

  const hasBreakpoint = !!smallScreenBreakpoint;

  useEffect(() => {
    if (hasBreakpoint && modalRef.current?.checkVisibility()) {
      if (isOpen) {
        handleElementWithBackdropMount(document.body);
      } else {
        handleElementWithBackdropUnmount(document.body);
      }

      return () => handleElementWithBackdropUnmount(document.body);
    }
  }, [isOpen, hasBreakpoint]);

  const closeOnKeyboardBlurBack: KeyboardEventHandler<HTMLButtonElement> = (
    event: KeyboardEvent<HTMLButtonElement>,
  ) => {
    if (event.key === 'Tab' && event.shiftKey === true) {
      onClose();
    }
  };

  if (!isOpen) return null;

  const paperStyleProps: PaperProps = {
    elevation: 'medium',
    border: 'border-default',
    padding: 'x0.75',
  };

  return (
    <>
      {portalTarget &&
        hasBreakpoint &&
        createPortal(
          <ShowHide showBelow={smallScreenBreakpoint}>
            <Backdrop zIndex="modal" isMounted={isMounted}>
              <Paper
                ref={modalRef}
                role="dialog"
                aria-modal
                aria-labelledby={modalTitleId}
                className={cn(styles.popover, className)}
                {...paperStyleProps}
              >
                <Box display="flex" justifyContent="flex-end">
                  <Button
                    ref={closeButtonRef}
                    icon={CloseIcon}
                    size="small"
                    purpose="tertiary"
                    aria-label={t(commonTexts.close)}
                    onClick={onClose}
                    htmlProps={{ onKeyDown: closeOnKeyboardBlurBack }}
                  />
                </Box>
                <CalendarTitleIdContext value={modalTitleId}>
                  {children}
                </CalendarTitleIdContext>
              </Paper>
            </Backdrop>
          </ShowHide>,
          portalTarget,
        )}
      <Paper
        ref={combinedRef}
        role="dialog"
        aria-labelledby={popoverTitleId}
        hideBelow={hasBreakpoint ? smallScreenBreakpoint : undefined}
        className={cn(styles.popover, className)}
        style={floatingStyles.floating}
        {...paperStyleProps}
        zIndex="popover"
      >
        <CalendarTitleIdContext value={popoverTitleId}>
          {children}
        </CalendarTitleIdContext>
      </Paper>
    </>
  );
};
