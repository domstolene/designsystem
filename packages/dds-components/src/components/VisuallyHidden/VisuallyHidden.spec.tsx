import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { VisuallyHidden } from './VisuallyHidden';

describe('<VisuallyHidden>', () => {
  it('renders children', () => {
    const text = 'text';
    render(<VisuallyHidden>{text}</VisuallyHidden>);
    expect(screen.getByText(text)).toBeInTheDocument();
  });
  it('renders <p>', () => {
    render(<VisuallyHidden as="p" />);
    expect(screen.getByRole('paragraph')).toBeInTheDocument();
  });
});
