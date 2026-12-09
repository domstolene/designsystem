import { render, screen } from '@testing-library/react';
import { type ComponentProps } from 'react';
import { describe, expect, it } from 'vitest';

import { FooterListHeader, FooterLogo, FooterSocialsList } from '../..';
import { portalRender } from '../../test.utils';
import { Footer } from './Footer';
import { FooterList } from './FooterList';

const CustomImg = (props: ComponentProps<'img'>) => (
  <img {...props} data-testid="custom-img" />
);

describe('<Footer>', () => {
  it('renders footer', () => {
    render(<Footer />);
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
  });
  it('renders logo', () => {
    portalRender(
      <Footer>
        <FooterLogo />
      </Footer>,
    );
    expect(
      screen.getByRole('img', { name: /norges domstoler/i }),
    ).toBeInTheDocument();
  });
  it('renders polymorphic logo', () => {
    portalRender(<FooterLogo as={CustomImg} height={100} alt="Custom Logo" />);

    const img = screen.getByTestId('custom-img');
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute('height', '100');
    expect(img).toHaveAttribute('alt', 'Custom Logo');
  });
  it('renders custom logo', () => {
    render(
      <Footer>
        <FooterLogo>
          <div>Custom Logo</div>
        </FooterLogo>
      </Footer>,
    );
    expect(
      screen.getByText(/custom logo/i, { selector: 'div' }),
    ).toBeInTheDocument();
  });
  it('renders footer list', () => {
    render(
      <Footer>
        <FooterList />
      </Footer>,
    );
    expect(screen.getByRole('list')).toBeInTheDocument();
  });
  it('renders footer header', () => {
    render(
      <Footer>
        <FooterListHeader />
      </Footer>,
    );
    expect(screen.getByRole('heading', { level: 2 })).toBeInTheDocument();
  });
  it('renders socials list', () => {
    render(
      <Footer>
        <FooterSocialsList />
      </Footer>,
    );
    expect(screen.getByRole('list')).toBeInTheDocument();
  });
  it('renders children', () => {
    const text = 'text';
    render(<Footer>{text}</Footer>);
    expect(screen.getByText(text)).toBeInTheDocument();
  });
});
