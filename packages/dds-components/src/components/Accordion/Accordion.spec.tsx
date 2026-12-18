import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

import { Accordion, AccordionBody, AccordionHeader } from '.';

describe('<Accordion>', () => {
  it('renders button', () => {
    render(
      <Accordion>
        <AccordionHeader></AccordionHeader>
        <AccordionBody></AccordionBody>
      </Accordion>,
    );

    const button = screen.getByRole('button');
    expect(button).toBeInTheDocument();
    expect(screen.getByRole('region', { hidden: true })).toBeInTheDocument();
  });

  it('renders button text', () => {
    const text = 'text';
    render(
      <Accordion>
        <AccordionHeader> {text} </AccordionHeader>
        <AccordionBody></AccordionBody>
      </Accordion>,
    );

    const button = screen.getByText(text);
    expect(button).toBeInTheDocument();
  });

  it('renders not visible text in body', () => {
    const text = 'text';
    render(
      <Accordion>
        <AccordionHeader></AccordionHeader>
        <AccordionBody>{text}</AccordionBody>
      </Accordion>,
    );

    const body = screen.getByText(text);
    expect(body).toBeInTheDocument();
    expect(body).not.toBeVisible();
  });

  it('toggles expanded onClick', async () => {
    const text = 'text';
    render(
      <Accordion>
        <AccordionHeader></AccordionHeader>
        <AccordionBody>{text}</AccordionBody>
      </Accordion>,
    );

    const button = screen.getByRole('button');
    expect(button).toHaveAttribute('aria-expanded', 'false');
    expect(screen.getByRole('region', { hidden: true })).toBeInTheDocument();

    await userEvent.click(button);
    expect(button).toHaveAttribute('aria-expanded', 'true');
    await waitFor(() => {
      expect(screen.getByRole('region')).toBeInTheDocument();
      expect(screen.getByText(text)).toBeVisible();
    });
  });

  it('has aria attributes', async () => {
    const id = 'id';

    render(
      <Accordion id={id}>
        <AccordionHeader></AccordionHeader>
        <AccordionBody></AccordionBody>
      </Accordion>,
    );
    const button = screen.getByRole('button');
    expect(button).toHaveAttribute('aria-controls', `${id}-body`);

    const body = screen.getByRole('region', { hidden: true });
    expect(body).toHaveAttribute('aria-labelledby', `${id}-header`);
  });

  it('has ids on children', async () => {
    const id = 'id';

    render(
      <Accordion id={id}>
        <AccordionHeader></AccordionHeader>
        <AccordionBody></AccordionBody>
      </Accordion>,
    );

    const button = screen.getByRole('button');
    expect(button).toHaveAttribute('id', `${id}-header`);
    const body = screen.getByRole('region', { hidden: true });
    expect(body).toHaveAttribute('id', `${id}-body`);
  });
});
