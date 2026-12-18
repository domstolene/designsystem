import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { Button } from '../Button';

import { Tooltip } from '.';

const text = 'text';

describe('<Tooltip>', () => {
  describe('persistent', () => {
    it('does not make tooltip accessible initially ', () => {
      render(
        <Tooltip text={text}>
          <Button />
        </Tooltip>,
      );

      expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
    });

    it('renders not visible tooltip text', () => {
      render(
        <Tooltip text={text}>
          <Button />
        </Tooltip>,
      );

      expect(screen.getByText(text)).toBeInTheDocument();
      expect(screen.getByText(text)).not.toBeVisible();
    });

    it('shows tooltip on trigger hover', async () => {
      const user = userEvent.setup();
      render(
        <Tooltip text={text}>
          <Button />
        </Tooltip>,
      );
      const anchorElement = screen.getByRole('button');
      await user.hover(anchorElement);

      await waitFor(() => {
        expect(screen.getByRole('tooltip')).toBeInTheDocument();
        expect(screen.getByText(text)).toBeVisible();
      });
    });

    it('hides tooltip on trigger unhover', async () => {
      const user = userEvent.setup();
      render(
        <Tooltip text={text}>
          <Button />
        </Tooltip>,
      );
      const anchorElement = screen.getByRole('button');
      await user.hover(anchorElement);
      await user.unhover(anchorElement);

      await waitFor(() => {
        expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
        expect(screen.getByText(text)).not.toBeVisible();
      });
    });

    it('anchor element has tooltip text as accessible description', async () => {
      const id = 'id';
      render(
        <Tooltip text={text} tooltipId={id}>
          <Button />
        </Tooltip>,
      );
      const anchorElement = screen.getByRole('button');
      expect(anchorElement).toHaveAccessibleDescription(text);
    });

    it('shows tooltip on trigger focus', async () => {
      const user = userEvent.setup();
      render(
        <Tooltip text={text}>
          <Button />
        </Tooltip>,
      );

      expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();

      const anchorElement = screen.getByRole('button');
      await user.tab();

      expect(anchorElement).toHaveFocus();

      await waitFor(() => {
        expect(screen.getByRole('tooltip')).toBeInTheDocument();
        expect(screen.getByText(text)).toBeVisible();
      });
    });

    it('hides tooltip on trigger blur', async () => {
      const user = userEvent.setup();
      render(
        <Tooltip text={text}>
          <Button />
        </Tooltip>,
      );

      const anchorElement = screen.getByRole('button');
      await user.tab();
      await user.tab();
      expect(anchorElement).not.toHaveFocus();

      await waitFor(() => {
        expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
        expect(screen.getByText(text)).not.toBeVisible();
      });
    });

    it('calls button onFocus event', async () => {
      const user = userEvent.setup();
      const event = vi.fn();
      render(
        <Tooltip text={text}>
          <Button onFocus={event} />
        </Tooltip>,
      );

      await user.tab();
      await waitFor(() => {
        expect(event).toHaveBeenCalled();
      });
    });

    it('calls button onBlur event', async () => {
      const user = userEvent.setup();
      const event = vi.fn();
      render(
        <Tooltip text={text}>
          <Button onBlur={event} />
        </Tooltip>,
      );

      await user.tab();
      await user.tab();
      await waitFor(() => {
        expect(event).toHaveBeenCalled();
      });
    });

    it('calls container onMouseOver event', async () => {
      const event = vi.fn();
      const testId = 'test1';
      render(
        <Tooltip onMouseOver={event} text={text} data-testid={testId}>
          <Button />
        </Tooltip>,
      );

      const containerElement = screen.getByTestId(testId);
      await userEvent.hover(containerElement);

      expect(event).toHaveBeenCalled();
    });

    it('calls container onMouseLeave event', async () => {
      const event = vi.fn();
      const user = userEvent.setup();
      const testId = 'test1';
      render(
        <Tooltip onMouseLeave={event} text={text} data-testid={testId}>
          <Button />
        </Tooltip>,
      );

      const containerElement = screen.getByTestId(testId);

      await user.hover(containerElement);
      await user.unhover(containerElement);

      expect(event).toHaveBeenCalled();
    });

    it('closes on Esc', async () => {
      const user = userEvent.setup();

      render(
        <Tooltip text={text}>
          <Button />
        </Tooltip>,
      );
      await user.hover(screen.getByRole('button'));
      await waitFor(() => {
        expect(screen.getByRole('tooltip')).toBeInTheDocument();
      });

      await user.keyboard('{Escape}');

      await waitFor(() => {
        expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
      });
    });
  });
  describe('not persistent', () => {
    it('does not render tooltip initially', async () => {
      render(
        <Tooltip keepMounted={false} text={text}>
          <Button />
        </Tooltip>,
      );
      await waitFor(() => {
        expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
        expect(screen.queryByText(text)).not.toBeInTheDocument();
      });
    });

    it('renders tooltip on hover', async () => {
      const user = userEvent.setup();
      render(
        <Tooltip keepMounted={false} text={text}>
          <Button />
        </Tooltip>,
      );
      const button = screen.getByRole('button');
      await user.hover(button);

      await waitFor(() => {
        expect(screen.getByRole('tooltip')).toBeInTheDocument();
      });
    });

    it('renders tooltip on focus', async () => {
      const user = userEvent.setup();
      render(
        <Tooltip keepMounted={false} text={text}>
          <Button />
        </Tooltip>,
      );
      const button = screen.getByRole('button');
      await user.tab();
      expect(button).toHaveFocus();

      await waitFor(() => {
        expect(screen.getByRole('tooltip')).toBeInTheDocument();
        expect(screen.queryByText(text)).toBeInTheDocument();
      });
    });

    it('renders tooltip text when mounted', async () => {
      render(
        <Tooltip keepMounted={false} text={text}>
          <Button />
        </Tooltip>,
      );
      const anchorElement = screen.getByRole('button');
      await userEvent.hover(anchorElement);

      await waitFor(() => {
        expect(screen.getByText(text)).toBeInTheDocument();
      });
    });

    it('anchor element does not have accessible description when tooltip not mounted', async () => {
      render(
        <Tooltip keepMounted={false} text={text}>
          <Button />
        </Tooltip>,
      );
      const anchorElement = screen.getByRole('button');
      expect(anchorElement).not.toHaveAccessibleDescription();
    });

    it('anchor element does have tooltip text as accessible description', async () => {
      const id = 'id';
      const user = userEvent.setup();
      render(
        <Tooltip keepMounted={false} text={text} tooltipId={id}>
          <Button />
        </Tooltip>,
      );
      const anchorElement = screen.getByRole('button');
      await user.hover(anchorElement);
      await waitFor(() => {
        expect(anchorElement).toHaveAccessibleDescription(text);
      });
    });

    it('calls button onFocus event', async () => {
      const event = vi.fn();
      const user = userEvent.setup();
      render(
        <Tooltip keepMounted={false} text={text}>
          <Button onFocus={event} />
        </Tooltip>,
      );

      await user.tab();
      await waitFor(() => {
        expect(event).toHaveBeenCalled();
      });
    });

    it('calls button onBlur event', async () => {
      const user = userEvent.setup();
      const event = vi.fn();
      render(
        <Tooltip keepMounted={false} text={text}>
          <Button onBlur={event} />
        </Tooltip>,
      );

      await user.tab();
      await user.tab();
      await waitFor(() => {
        expect(event).toHaveBeenCalled();
      });
    });

    it('calls container onMouseOver event', async () => {
      const event = vi.fn();
      const testId = 'test1';
      render(
        <Tooltip
          keepMounted={false}
          onMouseOver={event}
          text={text}
          data-testid={testId}
        >
          <Button />
        </Tooltip>,
      );

      const containerElement = screen.getByTestId(testId);

      await userEvent.hover(containerElement);

      expect(event).toHaveBeenCalled();
    });

    it('calls container onMouseLeave event', async () => {
      const event = vi.fn();

      const testId = 'test1';
      render(
        <Tooltip
          keepMounted={false}
          onMouseLeave={event}
          text={text}
          data-testid={testId}
        >
          <Button />
        </Tooltip>,
      );
      const containerElement = screen.getByTestId(testId);

      await userEvent.hover(containerElement);
      await userEvent.unhover(containerElement);

      expect(event).toHaveBeenCalled();
    });

    it('closes on Esc', async () => {
      const user = userEvent.setup();

      render(
        <Tooltip keepMounted={false} text={text}>
          <Button />
        </Tooltip>,
      );
      await user.hover(screen.getByRole('button'));
      await waitFor(() => {
        expect(screen.getByRole('tooltip')).toBeInTheDocument();
      });

      await user.keyboard('{Escape}');

      await waitFor(() => {
        expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
      });
    });
  });
});
