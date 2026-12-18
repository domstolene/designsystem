import { screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { portalRender } from '../../test.utils';

import { InternalHeader } from '.';

const href = '#';
const children = 'link';
const link = {
  children,
  href,
};

describe('<InternalHeader>', () => {
  it('displays application name', () => {
    const appName = 'appName';
    portalRender(<InternalHeader applicationName={appName} />);
    const appNameElement = screen.getByText(appName);
    expect(appNameElement).toBeInTheDocument();
  });

  it('calls onClick event from context menu', async () => {
    const event = vi.fn();
    const element = {
      children: 'action',
      onClick: event,
    };
    portalRender(<InternalHeader contextMenuItems={[element]} />);
    const contextMenuButton = screen.getByRole('button');
    await userEvent.click(contextMenuButton!);
    const contextMenuLink = screen.getByRole('menuitem');
    await userEvent.click(contextMenuLink);
    expect(event).toHaveBeenCalled();
  });

  it('has a link in navigation', () => {
    portalRender(<InternalHeader navItems={[link]} />);
    const navigationLink = screen.getByRole('link');
    expect(navigationLink).toHaveAttribute('href', href);
  });

  it('has a link that is marked as current page', () => {
    portalRender(
      <InternalHeader navItems={[link]} currentPageHref={link.href} />,
    );
    const navigationLink = screen.getByRole('link');
    expect(navigationLink).toHaveAttribute('aria-current', 'page');
  });

  it('has a link in navigation with target attribute', () => {
    const target = '_blank';
    const element = {
      ...link,
      target: target,
    };
    portalRender(<InternalHeader navItems={[element]} />);
    const navigationLink = screen.getByRole('link');
    expect(navigationLink).toHaveAttribute('target', target);
  });

  it('has a link in context menu', async () => {
    portalRender(<InternalHeader contextMenuItems={[link]} />);

    const contextMenuButton = screen.getByRole('button');
    await userEvent.click(contextMenuButton);

    const contextMenuLink = screen.getByRole('menuitem');
    expect(contextMenuLink).toHaveAttribute('href', href);
  });

  it('has a nav link in context menu', async () => {
    portalRender(
      <InternalHeader navItems={[link]} smallScreenBreakpoint="xl" />,
    );
    const burgerButton = screen.getByRole('button');
    await userEvent.click(burgerButton);
    const navigationLink = screen.getByRole('menuitem', {
      name: children,
    });
    expect(navigationLink).toHaveAttribute('href', href);
  });

  it('has a nav link in context menu marked as current page', async () => {
    portalRender(
      <InternalHeader
        navItems={[link]}
        smallScreenBreakpoint="xl"
        currentPageHref={link.href}
      />,
    );
    const burgerButton = screen.getByRole('button');
    await userEvent.click(burgerButton);
    const navigationLink = screen.getByRole('menuitem', {
      name: children,
    });
    expect(navigationLink).toHaveAttribute('aria-current', 'page');
  });

  it('has a static username in context menu', () => {
    const name = 'name';
    const user = {
      children: name,
    };

    portalRender(<InternalHeader user={user} />);
    const element = screen.getByText(name);
    expect(element).toBeInTheDocument();
  });

  it('has a user link in context menu', async () => {
    const name = 'name';
    const href = '#';
    const user = {
      children: name,
      href: href,
    };

    portalRender(<InternalHeader user={user} />);
    const contextMenuButton = screen.getByRole('button', {
      name: /åpne meny/i,
    });
    await userEvent.click(contextMenuButton);
    const element = screen.getByRole('menuitem', { name: name });
    expect(element).toHaveAttribute('href', href);
  });
});
