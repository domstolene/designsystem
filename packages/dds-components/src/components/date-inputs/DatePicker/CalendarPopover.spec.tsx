import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { type ReactElement } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { portalRender } from '../../../test.utils';
import * as helpers from '../../helpers';
import { ThemeProvider } from '../../ThemeProvider';
import {
  CalendarPopover,
  CalendarPopoverAnchor,
  CalendarPopoverContent,
} from './CalendarPopover';
import { type DateField } from './DateField/DateField';

const mockAnchorChild = (
  <button type="button">Anchor</button>
) as unknown as ReactElement<typeof DateField>;

describe('<CalendarPopover>', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('throws if CalendarPopoverContent is used outside DdsProvider', () => {
    expect(() =>
      render(
        <CalendarPopover
          isOpen
          onClose={vi.fn()}
          showWeekNumbers
          closeOtherCalendars={vi.fn()}
        >
          <CalendarPopoverContent>Content</CalendarPopoverContent>
        </CalendarPopover>,
      ),
    ).toThrow('DatePicker must be used within a DdsProvider');
  });

  it('renders nothing when closed and renders content when open', () => {
    const { rerender } = portalRender(
      <CalendarPopover
        isOpen={false}
        onClose={vi.fn()}
        showWeekNumbers
        closeOtherCalendars={vi.fn()}
      >
        <CalendarPopoverAnchor>{mockAnchorChild}</CalendarPopoverAnchor>
        <CalendarPopoverContent>Popover content</CalendarPopoverContent>
      </CalendarPopover>,
    );

    expect(screen.queryByText('Popover content')).not.toBeInTheDocument();

    rerender(
      <ThemeProvider>
        <CalendarPopover
          isOpen
          onClose={vi.fn()}
          showWeekNumbers
          closeOtherCalendars={vi.fn()}
        >
          <CalendarPopoverAnchor>{mockAnchorChild}</CalendarPopoverAnchor>
          <CalendarPopoverContent>Popover content</CalendarPopoverContent>
        </CalendarPopover>
      </ThemeProvider>,
    );

    expect(screen.getByText('Popover content')).toBeInTheDocument();
  });

  it('calls closeOtherCalendars on anchor focus, mouseDown, and pointerDown', () => {
    const closeOtherCalendars = vi.fn();

    portalRender(
      <CalendarPopover
        isOpen={false}
        onClose={vi.fn()}
        showWeekNumbers
        closeOtherCalendars={closeOtherCalendars}
      >
        <CalendarPopoverAnchor>{mockAnchorChild}</CalendarPopoverAnchor>
      </CalendarPopover>,
    );

    const anchorButton = screen.getByRole('button', { name: 'Anchor' });
    fireEvent.focus(anchorButton);
    fireEvent.mouseDown(anchorButton);
    fireEvent.pointerDown(anchorButton);

    expect(closeOtherCalendars).toHaveBeenCalledTimes(3);
  });

  it('calls onClose on Escape key', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();

    portalRender(
      <div>
        <button type="button">Outside</button>
        <CalendarPopover
          isOpen
          onClose={onClose}
          showWeekNumbers
          closeOtherCalendars={vi.fn()}
        >
          <CalendarPopoverAnchor>{mockAnchorChild}</CalendarPopoverAnchor>
          <CalendarPopoverContent>Popover content</CalendarPopoverContent>
        </CalendarPopover>
      </div>,
    );

    await user.keyboard('{Escape}');
    expect(onClose).toHaveBeenCalled();
  });

  it('calls onClose on outside click', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();

    portalRender(
      <div>
        <button type="button">Outside</button>
        <CalendarPopover
          isOpen
          onClose={onClose}
          showWeekNumbers
          closeOtherCalendars={vi.fn()}
        >
          <CalendarPopoverAnchor>{mockAnchorChild}</CalendarPopoverAnchor>
          <CalendarPopoverContent>Popover content</CalendarPopoverContent>
        </CalendarPopover>
      </div>,
    );

    await user.click(screen.getByRole('button', { name: 'Outside' }));
    expect(onClose).toHaveBeenCalled();
  });
  describe('with smallScreenBreakpoint', () => {
    it('renders close button when smallScreenBreakpoint is set and closes on click', async () => {
      const user = userEvent.setup();
      const onClose = vi.fn();

      portalRender(
        <CalendarPopover
          isOpen
          onClose={onClose}
          showWeekNumbers
          closeOtherCalendars={vi.fn()}
        >
          <CalendarPopoverAnchor>{mockAnchorChild}</CalendarPopoverAnchor>
          <CalendarPopoverContent smallScreenBreakpoint="sm">
            Popover content
          </CalendarPopoverContent>
        </CalendarPopover>,
      );

      const closeButton = screen.getByRole('button', { name: 'Lukk' });
      expect(closeButton).toBeInTheDocument();

      await user.click(closeButton);
      expect(onClose).toHaveBeenCalled();
    });
    it('closes on Shift+Tab from the close button', () => {
      const onClose = vi.fn();

      portalRender(
        <CalendarPopover
          isOpen
          onClose={onClose}
          showWeekNumbers
          closeOtherCalendars={vi.fn()}
        >
          <CalendarPopoverAnchor>{mockAnchorChild}</CalendarPopoverAnchor>
          <CalendarPopoverContent smallScreenBreakpoint="sm">
            Popover content
          </CalendarPopoverContent>
        </CalendarPopover>,
      );

      const closeButton = screen.getByRole('button', { name: 'Lukk' });

      fireEvent.keyDown(closeButton, { key: 'Tab', shiftKey: true });
      expect(onClose).toHaveBeenCalledTimes(1);
    });

    it('handles backdrop mount and unmount when modal is visible', () => {
      const mountSpy = vi.spyOn(helpers, 'handleElementWithBackdropMount');
      const unmountSpy = vi.spyOn(helpers, 'handleElementWithBackdropUnmount');
      const originalCheckVisibility = HTMLElement.prototype.checkVisibility;
      HTMLElement.prototype.checkVisibility = vi.fn(() => true);

      try {
        const { rerender, unmount } = portalRender(
          <CalendarPopover
            isOpen={false}
            onClose={vi.fn()}
            showWeekNumbers
            closeOtherCalendars={vi.fn()}
          >
            <CalendarPopoverAnchor>{mockAnchorChild}</CalendarPopoverAnchor>
            <CalendarPopoverContent smallScreenBreakpoint="sm">
              Popover content
            </CalendarPopoverContent>
          </CalendarPopover>,
        );

        rerender(
          <ThemeProvider>
            <CalendarPopover
              isOpen
              onClose={vi.fn()}
              showWeekNumbers
              closeOtherCalendars={vi.fn()}
            >
              <CalendarPopoverAnchor>{mockAnchorChild}</CalendarPopoverAnchor>
              <CalendarPopoverContent smallScreenBreakpoint="sm">
                Popover content
              </CalendarPopoverContent>
            </CalendarPopover>
          </ThemeProvider>,
        );

        expect(mountSpy).toHaveBeenCalledWith(document.body);

        unmount();
        expect(unmountSpy).toHaveBeenCalledWith(document.body);
      } finally {
        HTMLElement.prototype.checkVisibility = originalCheckVisibility;
      }
    });

    it('does not call backdrop handlers when modal is not visible', () => {
      const mountSpy = vi.spyOn(helpers, 'handleElementWithBackdropMount');
      const unmountSpy = vi.spyOn(helpers, 'handleElementWithBackdropUnmount');
      const originalCheckVisibility = HTMLElement.prototype.checkVisibility;
      HTMLElement.prototype.checkVisibility = vi.fn(() => false);

      try {
        const popover = (isOpen: boolean) => (
          <CalendarPopover
            isOpen={isOpen}
            onClose={vi.fn()}
            showWeekNumbers
            closeOtherCalendars={vi.fn()}
          >
            <CalendarPopoverContent smallScreenBreakpoint="sm">
              Popover content
            </CalendarPopoverContent>
          </CalendarPopover>
        );
        const { rerender, unmount } = portalRender(popover(false));
        rerender(<ThemeProvider>{popover(true)}</ThemeProvider>);
        expect(HTMLElement.prototype.checkVisibility).toHaveBeenCalled();

        expect(mountSpy).not.toHaveBeenCalled();

        unmount();
        expect(unmountSpy).not.toHaveBeenCalled();
      } finally {
        HTMLElement.prototype.checkVisibility = originalCheckVisibility;
      }
    });
    it('does not render close button when smallScreenBreakpoint is omitted', () => {
      portalRender(
        <CalendarPopover
          isOpen
          onClose={vi.fn()}
          showWeekNumbers
          closeOtherCalendars={vi.fn()}
        >
          <CalendarPopoverAnchor>{mockAnchorChild}</CalendarPopoverAnchor>
          <CalendarPopoverContent>Popover content</CalendarPopoverContent>
        </CalendarPopover>,
      );

      expect(
        screen.queryByRole('button', { name: 'Lukk' }),
      ).not.toBeInTheDocument();
    });
  });
});
