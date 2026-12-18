import { fireEvent, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { portalRender } from '../../test.utils';

import {
  SplitButton,
  type SplitButtonPrimaryActionProps,
  type SplitButtonSecondaryActionsProps,
} from '.';

const primaryText = 'primaryText';
const primary: SplitButtonPrimaryActionProps = {
  children: primaryText,
  onClick: () => null,
};
const itemText = 'text';
const item: SplitButtonSecondaryActionsProps = [
  { children: itemText, onClick: () => null },
];

describe('<SplitButton>', () => {
  it('renders two buttons', () => {
    portalRender(
      <SplitButton primaryAction={primary} secondaryActions={item} />,
    );
    const buttons = screen.getAllByRole('button');
    expect(buttons).toHaveLength(2);
    expect(buttons[0]).toHaveAccessibleName(primaryText);
    expect(buttons[1]).toHaveAccessibleName(/flere handlinger/i);
  });

  it('does not show OverflowMenu initially', async () => {
    portalRender(
      <SplitButton primaryAction={primary} secondaryActions={item} />,
    );
    expect(screen.queryByRole('menu', { hidden: true })).toBeInTheDocument();
  });

  it('shows OverflowMenu on menu button click', async () => {
    portalRender(
      <SplitButton primaryAction={primary} secondaryActions={item} />,
    );
    const menu = screen.queryByRole('menu');
    expect(menu).not.toBeInTheDocument();
    const menuButton = screen.getByLabelText(/flere handlinger/i);

    await userEvent.click(menuButton!);

    const menuOpened = screen.getByRole('menu');
    expect(menuOpened).toBeInTheDocument();
  });

  it('calls onclick event from primary action button', async () => {
    const event = vi.fn();
    portalRender(
      <SplitButton
        primaryAction={{ children: primaryText, onClick: event }}
        secondaryActions={item}
      />,
    );

    const button = screen.getByText(primaryText);
    await userEvent.click(button!);

    expect(event).toHaveBeenCalled();
  });

  it('calls onclick event from context menu', async () => {
    const event = vi.fn();
    portalRender(
      <SplitButton
        primaryAction={primary}
        secondaryActions={[{ children: itemText, onClick: event }]}
      />,
    );

    const item = screen.getByText(itemText);
    await userEvent.click(item!);

    expect(event).toHaveBeenCalled();
  });

  it('hides menu after Esc keydown', async () => {
    portalRender(
      <SplitButton secondaryActions={item} primaryAction={primary} />,
    );
    const menuButton = screen.getByLabelText(/flere handlinger/i);
    fireEvent.click(menuButton!);
    const menuOpened = screen.getByRole('menu');
    expect(menuOpened).toHaveAttribute('aria-hidden', 'false');

    await userEvent.keyboard('[Escape]');

    const elQuery = screen.queryByRole('menu');
    expect(elQuery).not.toBeInTheDocument();
  });
});
