import { render, screen } from '@testing-library/react';
import { type ComponentProps } from 'react';
import { describe, expect, it } from 'vitest';

import { DdsProvider } from '../..';
import { portalRender } from '../../test.utils';

import { Logo, courtsLogoi18nModes } from '.';

const CustomImg = (props: ComponentProps<'img'>) => (
  <img {...props} data-testid="custom-img" />
);

describe('<Logo>', () => {
  it('throws if used outside DdsProvider', () => {
    expect(() => render(<Logo logo={courtsLogoi18nModes} />)).toThrow(
      'useTheme must be used within a DdsProvider',
    );
  });
  it('renders img', () => {
    portalRender(<Logo logo={courtsLogoi18nModes} />);

    const img = screen.getByRole('img');
    expect(img).toBeInTheDocument();
  });

  it('renders light logo', () => {
    portalRender(<Logo logo={courtsLogoi18nModes} />);

    const img = screen.getByRole('img', { name: 'Norges domstoler' });
    expect(img).toHaveAttribute(
      'src',
      courtsLogoi18nModes.variants.nb.src.light,
    );
  });

  it('reads mode from DdsProvider context', () => {
    render(
      <DdsProvider language="nb" theme="core-dark">
        <Logo logo={courtsLogoi18nModes} />
      </DdsProvider>,
    );

    const img = screen.getByRole('img', { name: 'Norges domstoler' });
    expect(img).toHaveAttribute(
      'src',
      courtsLogoi18nModes.variants.nb.src.dark,
    );
  });

  it('allows overriding mode via prop', () => {
    portalRender(
      <DdsProvider language="nb" theme="core-dark">
        <Logo logo={courtsLogoi18nModes} mode="light" />
      </DdsProvider>,
    );

    const img = screen.getByRole('img', { name: 'Norges domstoler' });
    expect(img).toHaveAttribute(
      'src',
      courtsLogoi18nModes.variants.nb.src.light,
    );
  });

  it('renders with height and width attributes', () => {
    portalRender(
      <Logo
        logo={courtsLogoi18nModes}
        id="my-logo"
        width={200}
        height={100}
        loading="lazy"
      />,
    );

    const img = screen.getByRole('img', { name: 'Norges domstoler' });
    expect(img).toHaveAttribute('height', '100');
    expect(img).toHaveAttribute('width', '200');
  });

  it('forwards HTMLImageElement props', () => {
    portalRender(
      <Logo
        logo={courtsLogoi18nModes}
        id="my-logo"
        width={200}
        loading="lazy"
      />,
    );

    const img = screen.getByRole('img', { name: 'Norges domstoler' });
    expect(img).toHaveAttribute('id', 'my-logo');
    expect(img).toHaveAttribute('width', '200');
    expect(img).toHaveAttribute('loading', 'lazy');
  });

  it('renders polymorphic component', () => {
    portalRender(
      <Logo logo={courtsLogoi18nModes} as={CustomImg} height={100} />,
    );

    const img = screen.getByTestId('custom-img');
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute('height', '100');
  });
});
