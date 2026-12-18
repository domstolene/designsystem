import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { SkipToContent } from '.';
import userEvent from '@testing-library/user-event';

describe('<SkipToContent>', () => {
  it('renders a link', () => {
    const href = '#';
    render(<SkipToContent href={href} />);
    const link = screen.getByRole('link');
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute('href', href);
  });

  it('is not visible initially', () => {
    render(<SkipToContent href="#" />);
    expect(screen.getByRole('link')).not.toBeVisible();
  });

  it('renders provided text', () => {
    const text = 'text';
    render(<SkipToContent href="#" text={text} />);
    expect(screen.getByText(text)).toBeInTheDocument();
  });

  it('link is focused when tabbed to', async () => {
    const user = userEvent.setup();
    render(<SkipToContent href="#" />);
    const link = screen.getByRole('link');
    expect(link).not.toHaveFocus();
    await user.tab();
    expect(link).toHaveFocus();
  });

  it('link is visible when focused', () => {
    render(<SkipToContent href="#" />);
    const link = screen.getByRole('link');
    link.focus();
    expect(link).toBeVisible();
  });
});
