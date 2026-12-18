import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

import { Breadcrumb, Breadcrumbs } from '.';

const page1 = 'Side 1';
const page2 = 'Side 2';
const page3 = 'Side 3';
const page4 = 'Side 4';
const href1 = '#1';
const href2 = '#2';
const href3 = '#3';
const TestComponent = () => {
  return (
    <Breadcrumbs>
      <Breadcrumb>{page1}</Breadcrumb>
      <Breadcrumb>{page2}</Breadcrumb>
      <Breadcrumb>{page3}</Breadcrumb>
      <Breadcrumb>{page4}</Breadcrumb>
    </Breadcrumbs>
  );
};

const TestComponentSmallScreen = () => {
  return (
    <Breadcrumbs smallScreenBreakpoint="xl">
      <Breadcrumb>{page1}</Breadcrumb>
      <Breadcrumb>{page2}</Breadcrumb>
      <Breadcrumb>{page3}</Breadcrumb>
      <Breadcrumb>{page4}</Breadcrumb>
    </Breadcrumbs>
  );
};

const BreadcrumbsLinks = () => {
  return (
    <Breadcrumbs>
      <Breadcrumb href={href1}>{page1}</Breadcrumb>
      <Breadcrumb href={href2}>{page2}</Breadcrumb>
      <Breadcrumb href={href3}>{page3}</Breadcrumb>
      <Breadcrumb>{page4}</Breadcrumb>
    </Breadcrumbs>
  );
};

const BreadcrumbsSmallScreenLinks = () => {
  return (
    <Breadcrumbs smallScreenBreakpoint="xl">
      <Breadcrumb href={href1}>{page1}</Breadcrumb>
      <Breadcrumb href={href2}>{page2}</Breadcrumb>
      <Breadcrumb href={href3}>{page3}</Breadcrumb>
      <Breadcrumb>{page4}</Breadcrumb>
    </Breadcrumbs>
  );
};

describe('<Breadcrumbs>', () => {
  it('renders nav with accessible name', () => {
    render(<Breadcrumbs />);
    const breadcrumbs = screen.getByRole('navigation');
    expect(breadcrumbs).toHaveAccessibleName('Brødsmulesti');
  });

  it('renders list', () => {
    render(<Breadcrumbs />);
    const list = screen.getByRole('list');
    expect(list).toBeInTheDocument();
  });

  it('renders 4 breadcrumbs', () => {
    render(<TestComponent />);
    const breadcrumbItems = screen.getAllByRole('listitem');
    expect(breadcrumbItems).toHaveLength(4);

    expect(breadcrumbItems[0]).toHaveTextContent(page1);
    expect(breadcrumbItems[1]).toHaveTextContent(page2);
    expect(breadcrumbItems[2]).toHaveTextContent(page3);
    expect(breadcrumbItems[3]).toHaveTextContent(page4);
  });

  it('renders 3 links', () => {
    render(<BreadcrumbsLinks />);
    const links = screen.getAllByRole('link');
    expect(links).toHaveLength(3);
    expect(links[0]).toHaveTextContent(page1);
    expect(links[1]).toHaveTextContent(page2);
    expect(links[2]).toHaveTextContent(page3);
  });

  describe('with smallScreenBreakpoint', () => {
    it('renders button for truncated children', () => {
      render(<TestComponentSmallScreen />);
      const button = screen.getByRole('button');
      expect(button).toHaveAccessibleName('Vis brødsmule 2 til 3');
      expect(button).toHaveAttribute('aria-expanded', 'false');
    });
    it('shows menu on button click', async () => {
      render(<TestComponentSmallScreen />);
      const menu = screen.queryByRole('menu');
      expect(menu).not.toBeInTheDocument();
      const button = screen.getByRole('button');

      await userEvent.click(button!);

      const menuOpened = screen.getByRole('menu');
      expect(menuOpened).toBeInTheDocument();
      expect(button).toHaveAttribute('aria-expanded', 'true');
    });

    it('renders 4 breadcrumbs in large screen list', () => {
      render(
        <Breadcrumbs smallScreenBreakpoint="sm">
          <Breadcrumb>{page1}</Breadcrumb>
          <Breadcrumb>{page2}</Breadcrumb>
          <Breadcrumb>{page3}</Breadcrumb>
          <Breadcrumb>{page4}</Breadcrumb>
        </Breadcrumbs>,
      );

      const list = screen.getAllByRole('list')[0];

      const { getAllByRole } = within(list);
      const items = getAllByRole('listitem');

      expect(items).toHaveLength(4);
    });

    it('renders 3 breadcrumbs', () => {
      render(<TestComponentSmallScreen />);

      const list = screen.getByRole('list');

      const { getAllByRole } = within(list);
      const items = getAllByRole('listitem');
      expect(items).toHaveLength(3);

      expect(items[0]).toHaveTextContent(page1);
      expect(items[1]).toHaveTextContent(page2 + page3);
      expect(items[2]).toHaveTextContent(page4);
    });

    it('renders 1 link and 1 button', () => {
      render(<BreadcrumbsSmallScreenLinks />);

      const list = screen.getByRole('list');

      const { getAllByRole } = within(list);

      const links = getAllByRole('link');
      expect(links).toHaveLength(1);
      const buttons = getAllByRole('button');
      expect(buttons).toHaveLength(1);
    });

    it('has 2 truncated children with text and href', async () => {
      render(<BreadcrumbsSmallScreenLinks />);
      const button = screen.getByRole('button');

      await userEvent.click(button!);
      const menuitems = screen.getAllByRole('menuitem');
      expect(menuitems).toHaveLength(2);
      expect(menuitems[0]).toHaveTextContent(page2);
      expect(menuitems[0]).toHaveAttribute('href', href2);
      expect(menuitems[1]).toHaveTextContent(page3);
      expect(menuitems[1]).toHaveAttribute('href', href3);
    });
  });
});
