import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { useState } from 'react';
import { describe, expect, it } from 'vitest';

import { LanguageProvider } from '../../i18n';
import { portalRender } from '../../test.utils';
import { ThemeProvider } from '../ThemeProvider';
import { Select } from './Select';

describe('<Select>', () => {
  const getControlCss = (control: HTMLElement) => {
    const className = Array.from(control.classList).find(c =>
      c.startsWith('css-'),
    );
    const styles = Array.from(document.querySelectorAll('style'))
      .map(style => style.textContent)
      .join('');
    const rule = styles.match(new RegExp(`\\.${className}\\{[^}]*\\}`));
    return rule?.[0] ?? '';
  };

  it('throws when used without ThemeProvider', () => {
    expect(() => render(<Select options={[]} />)).toThrow(
      'Select must be used within a ThemeProvider',
    );
  });

  it('renders combobox', () => {
    portalRender(<Select options={[]} />);

    expect(screen.getByRole('combobox')).toBeInTheDocument();
  });
  it('has a label', () => {
    const label = 'Label';
    portalRender(<Select options={[]} label={label} />);

    expect(screen.getByRole('combobox')).toHaveAccessibleName(label);
  });
  it('has selected value as accessibile description', () => {
    const id = 'id';
    const option = { label: 'alt', value: 'alt' };
    portalRender(<Select options={[option]} value={option} id={id} />);

    const inputElement = screen.getByRole('combobox');
    expect(inputElement).toHaveAccessibleDescription(option.value);
  });
  it('has accessible description when tip provided', () => {
    const tip = 'tip';
    portalRender(<Select options={[]} tip={tip} />);

    expect(screen.getByRole('combobox')).toHaveAccessibleDescription(tip);
  });
  it('has accessible description and aria-invalid when errorMessage provided', () => {
    const id = 'id';
    const error = 'error';
    portalRender(<Select options={[]} errorMessage={error} id={id} />);

    const inputElement = screen.getByRole('combobox');
    expect(inputElement).toHaveAccessibleDescription(error);
    expect(inputElement).toHaveAttribute('aria-invalid', 'true');
    const errorElement = screen.getByText(error);
    expect(errorElement).toBeInTheDocument();
  });

  it('renders custom option element when provided', async () => {
    const option = { label: 'Alternativ', value: 'alt' };
    portalRender(
      <Select
        options={[option]}
        customOptionElement={({ data }) => (
          <span>Custom option: {String(data.label)}</span>
        )}
      />,
    );

    await userEvent.click(screen.getByRole('combobox'));

    expect(
      await screen.findByText(`Custom option: ${option.label}`),
    ).toBeInTheDocument();
  });

  it('adds test id to control', () => {
    portalRender(<Select options={[]} data-testid="dropdown" />);

    expect(screen.getByTestId('dropdown-control')).toBeInTheDocument();
  });

  it('adds derived test ids to options', async () => {
    const options = [
      { label: 'Alternativ 1', value: 'one' },
      { label: 'Alternativ 2', value: 'two' },
    ];
    portalRender(<Select options={options} data-testid="dropdown" />);

    await userEvent.click(screen.getByTestId('dropdown-control'));

    const opt1 = await screen.findByTestId('dropdown-option-one');
    expect(opt1).toBeInTheDocument();
    expect(opt1).toHaveRole('option');
    const opt2 = await screen.findByTestId('dropdown-option-two');
    expect(opt2).toBeInTheDocument();
    expect(opt2).toHaveRole('option');
  });

  it('uses getOptionValue for derived test ids with custom options', async () => {
    const options = [
      { name: 'Alternativ 1', id: 101 },
      { name: 'Alternativ 2', id: 202 },
    ];
    portalRender(
      <Select
        options={options}
        data-testid="custom-dropdown"
        getOptionLabel={option => option.name}
        getOptionValue={option => String(option.id)}
        customOptionElement={({ data }) => <span>{data.name}</span>}
      />,
    );

    await userEvent.click(screen.getByTestId('custom-dropdown-control'));

    expect(
      await screen.findByTestId('custom-dropdown-option-101'),
    ).toHaveTextContent('Alternativ 1');
    expect(
      await screen.findByTestId('custom-dropdown-option-202'),
    ).toHaveTextContent('Alternativ 2');
  });

  it('supports controlled state', async () => {
    const option = { label: 'label1', value: 'value1' };
    const option2 = { label: 'label2', value: 'value2' };
    const ControlledComponent = () => {
      const [value, setValue] = useState(option);

      return (
        <div>
          <Select
            options={[option, option2]}
            value={value}
            onChange={selectedOption => {
              setValue(selectedOption ?? option);
            }}
          />
          <button type="button" onClick={() => setValue(option2)}>
            Velg alternativ 2
          </button>
        </div>
      );
    };
    portalRender(<ControlledComponent />);
    const combobox = screen.getByRole('combobox');
    expect(combobox).toHaveAccessibleDescription(option.label);
    await userEvent.click(
      screen.getByRole('button', { name: 'Velg alternativ 2' }),
    );
    expect(combobox).toHaveAccessibleDescription(option2.label);
  });

  it('keeps the value and shows warning background when hasOverriddenValue is true', () => {
    const option = { label: 'alt', value: 'alt' };
    portalRender(
      <Select
        options={[option]}
        value={option}
        data-testid="dropdown"
        hasOverriddenValue
      />,
    );

    expect(screen.getByText(option.label)).toBeVisible();
    expect(getControlCss(screen.getByTestId('dropdown-control'))).toMatch(
      /background-color:\s*var\(--dds-color-surface-warning-default\)/,
    );
  });

  it('does not show warning background when hasOverriddenValue is not set', () => {
    portalRender(<Select options={[]} data-testid="dropdown" />);

    expect(getControlCss(screen.getByTestId('dropdown-control'))).not.toMatch(
      /surface-warning-default/,
    );
  });

  it.each([true, false])(
    'updates the visible warning and accessible description without replacing the input (isSearchable=%s)',
    isSearchable => {
      const option = { label: 'Alternativ 1', value: 'one' };
      const warning = 'Verdien er endret av systemet.';
      const select = (hasOverriddenValue: boolean) => (
        <Select
          options={[option]}
          value={option}
          tip="Hjelpetekst"
          isSearchable={isSearchable}
          hasOverriddenValue={hasOverriddenValue}
        />
      );
      const { rerender } = portalRender(select(false));
      const combobox = screen.getByRole('combobox');
      const originalDescription = combobox.getAttribute('aria-describedby');

      expect(screen.queryByText(warning)).not.toBeInTheDocument();

      rerender(<ThemeProvider>{select(true)}</ThemeProvider>);

      expect(screen.getByText(warning)).toBeVisible();
      expect(screen.getByRole('combobox')).toBe(combobox);
      expect(combobox).toHaveAccessibleDescription(
        isSearchable ? `${option.label} Hjelpetekst ${warning}` : warning,
      );

      rerender(<ThemeProvider>{select(false)}</ThemeProvider>);

      expect(screen.queryByText(warning)).not.toBeInTheDocument();
      expect(screen.getByRole('combobox')).toBe(combobox);
      expect(combobox.getAttribute('aria-describedby')).toBe(
        originalDescription,
      );
    },
  );

  it('uses the configured language for the overridden value warning', () => {
    const option = { label: 'Option 1', value: 'one' };
    const warning = 'The value was changed by the system.';
    portalRender(
      <LanguageProvider language="en">
        <Select options={[option]} value={option} hasOverriddenValue />
      </LanguageProvider>,
    );

    expect(screen.getByText(warning)).toBeVisible();
    expect(screen.getByRole('combobox')).toHaveAccessibleDescription(
      `${option.label} ${warning}`,
    );
  });
});
