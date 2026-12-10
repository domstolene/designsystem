import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Label } from './Label';

describe('<Label>', () => {
  it('renders text', () => {
    const text = 'text';
    render(<Label>{text}</Label>);
    expect(screen.getByText(text)).toBeInTheDocument();
  });
  it('renders <label>', () => {
    const text = 'text';
    render(<Label>{text}</Label>);
    expect(screen.getByText(text).nodeName).toBe('LABEL');
  });
  it('renders afterLabelContent', () => {
    const text = 'text';
    render(<Label afterLabelContent={<span>{text}</span>}></Label>);
    expect(screen.getByText(text)).toBeInTheDocument();
  });
});
