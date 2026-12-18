import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useEffect, useRef, useState } from 'react';
import { describe, expect, it, vi } from 'vitest';

import { Tab, TabList, TabPanel, TabPanels, Tabs } from '.';

const activeText = 'active tab';
const inactiveText = 'inactive tab';

const WithRefs = () => {
  const activeRef = useRef<HTMLButtonElement>(null);
  const inactiveRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (activeRef && activeRef?.current) activeRef.current.append(activeText);
    if (inactiveRef && inactiveRef?.current)
      inactiveRef.current.append(inactiveText);
  }, []);

  return (
    <Tabs>
      <TabList>
        <Tab ref={activeRef} />
        <Tab ref={inactiveRef} />
        <Tab>Tab 3</Tab>
      </TabList>
    </Tabs>
  );
};

describe('<Tabs>', () => {
  it('renders tablist', () => {
    render(
      <Tabs>
        <TabList />
      </Tabs>,
    );
    expect(screen.getByRole('tablist')).toBeInTheDocument();
  });
  it('renders tab', () => {
    render(
      <Tabs>
        <TabList>
          <Tab />
        </TabList>
      </Tabs>,
    );
    expect(screen.getByRole('tab')).toBeInTheDocument();
  });
  it('renders tabpanel', () => {
    render(
      <Tabs>
        <TabPanels>
          <TabPanel />
        </TabPanels>
      </Tabs>,
    );

    expect(screen.getByRole('tabpanel')).toBeInTheDocument();
  });

  it('renders 3 tabs', () => {
    render(
      <Tabs>
        <TabList>
          <Tab />
          <Tab />
          <Tab />
        </TabList>
      </Tabs>,
    );
    expect(screen.queryAllByRole('tab')).toHaveLength(3);
  });

  it('renders badge children in tab', () => {
    const text = 1;
    render(
      <Tabs>
        <TabList>
          <Tab badgeProps={{ children: text }} />
        </TabList>
      </Tabs>,
    );
    expect(screen.getByText(text)).toBeInTheDocument();
  });

  it('selected panel is visible and other panels invisible', async () => {
    const panelText1 = 'panelText1';
    const panelText2 = 'panelText2';
    render(
      <Tabs>
        <TabList>
          <Tab />
          <Tab />
        </TabList>
        <TabPanels>
          <TabPanel>{panelText1}</TabPanel>
          <TabPanel>{panelText2}</TabPanel>
        </TabPanels>
      </Tabs>,
    );

    const panel1 = screen.getByRole('tabpanel');
    const panel2 = screen.getByRole('tabpanel', { hidden: true });

    expect(panel1).toBeInTheDocument();
    expect(panel1).toHaveTextContent(panelText1);
    expect(panel2).toBeInTheDocument();
    expect(panel2).toHaveTextContent(panelText2);
  });

  it('opens and closes panels via onChange', async () => {
    const panelText1 = 'panelText1';
    const panelText2 = 'panelText2';
    render(
      <Tabs>
        <TabList>
          <Tab />
          <Tab />
        </TabList>
        <TabPanels>
          <TabPanel>{panelText1}</TabPanel>
          <TabPanel>{panelText2}</TabPanel>
        </TabPanels>
      </Tabs>,
    );

    const [, tab2] = screen.getAllByRole('tab');
    await userEvent.click(tab2);

    const panel1 = screen.getByRole('tabpanel', { hidden: true });
    const panel2 = screen.getByRole('tabpanel');
    expect(panel1).toBeInTheDocument();
    expect(panel1).toHaveTextContent(panelText1);
    expect(panel2).toBeInTheDocument();
    expect(panel2).toHaveTextContent(panelText2);
  });

  it('first tab has aria-selected on render', () => {
    render(
      <Tabs>
        <TabList>
          <Tab />
          <Tab />
        </TabList>
        <TabPanels>
          <TabPanel />
          <TabPanel />
        </TabPanels>
      </Tabs>,
    );
    const [tab1, tab2] = screen.getAllByRole('tab');
    expect(tab1).toHaveAttribute('aria-selected', 'true');
    expect(tab2).toHaveAttribute('aria-selected', 'false');
  });

  it('tab gets aria-selected onClick', async () => {
    render(
      <Tabs>
        <TabList>
          <Tab />
          <Tab />
        </TabList>
        <TabPanels>
          <TabPanel />
          <TabPanel />
        </TabPanels>
      </Tabs>,
    );

    const [tab1, tab2] = screen.getAllByRole('tab');

    await userEvent.click(tab2);
    expect(tab1).toHaveAttribute('aria-selected', 'false');
    expect(tab2).toHaveAttribute('aria-selected', 'true');
  });

  it('calls Tab onClick event', async () => {
    const onClick = vi.fn();
    render(
      <Tabs>
        <TabList>
          <Tab onClick={onClick} />
        </TabList>
      </Tabs>,
    );

    const tab = screen.getByRole('tab');
    await userEvent.click(tab);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('calls Tabs onChange event', async () => {
    const onChange = vi.fn();
    render(
      <Tabs onChange={onChange}>
        <TabList>
          <Tab />
          <Tab />
        </TabList>
      </Tabs>,
    );

    const tab2 = screen.getAllByRole('tab')[1];
    await userEvent.click(tab2);
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  it('tabs are connected to panels via aria-controls accessible name', () => {
    const id = 'id';
    const tab1Text = 'tab1';

    render(
      <Tabs id={id}>
        <TabList>
          <Tab>{tab1Text}</Tab>
        </TabList>
        <TabPanels>
          <TabPanel />
        </TabPanels>
      </Tabs>,
    );

    const tab1 = screen.getByRole('tab');
    const tabPanel1 = screen.getByRole('tabpanel');

    expect(tab1).toHaveAttribute('aria-controls', `${id}-panel-0`);
    expect(tabPanel1).toHaveAttribute('id', `${id}-panel-0`);
    expect(tabPanel1).toHaveAccessibleName(tab1Text);
  });

  it('renders tabs when no children provided', () => {
    const id = 'id';
    render(<Tabs data-testid={id} />);
    expect(screen.getByTestId(id)).toBeInTheDocument();
  });
  it('combines forwarded and local refs', () => {
    render(<WithRefs />);
    expect(screen.getByText(activeText)).toBeInTheDocument();
    expect(screen.getByText(inactiveText)).toBeInTheDocument();
  });

  it('listens for activeTab prop and renders tabPanels accordingly', () => {
    const panelText1 = 'panelText1';
    const panelText2 = 'panelText2';
    const { rerender } = render(
      <Tabs activeTab={0}>
        <TabList>
          <Tab />
          <Tab />
        </TabList>
        <TabPanels>
          <TabPanel>{panelText1}</TabPanel>
          <TabPanel>{panelText2}</TabPanel>
        </TabPanels>
      </Tabs>,
    );

    let [tab1, tab2] = screen.getAllByRole('tab');
    let tabPanel1 = screen.getByText(panelText1);
    let tabPanel2 = screen.getByText(panelText2);

    expect(tab1).toHaveAttribute('aria-selected', 'true');
    expect(tab2).toHaveAttribute('aria-selected', 'false');
    expect(tabPanel1).toBeVisible();
    expect(tabPanel2).not.toBeVisible();

    rerender(
      <Tabs activeTab={1}>
        <TabList>
          <Tab />
          <Tab />
        </TabList>
        <TabPanels>
          <TabPanel>{panelText1}</TabPanel>
          <TabPanel>{panelText2}</TabPanel>
        </TabPanels>
      </Tabs>,
    );

    [tab1, tab2] = screen.getAllByRole('tab');
    tabPanel1 = screen.getByText(panelText1);
    tabPanel2 = screen.getByText(panelText2);

    expect(tab1).toHaveAttribute('aria-selected', 'false');
    expect(tab2).toHaveAttribute('aria-selected', 'true');
    expect(tabPanel1).not.toBeVisible();
    expect(tabPanel2).toBeVisible();
  });
  describe('roving focus', () => {
    it('focuses first tab with Tab key', async () => {
      render(
        <Tabs>
          <TabList>
            <Tab />
            <Tab />
            <Tab />
          </TabList>
        </Tabs>,
      );

      await userEvent.keyboard('[Tab]');
      expect(screen.getAllByRole('tab')[0]).toHaveFocus();
    });

    it('focuses second tab with roving focus', async () => {
      render(
        <Tabs>
          <TabList>
            <Tab />
            <Tab />
            <Tab />
          </TabList>
        </Tabs>,
      );

      await userEvent.keyboard('[Tab]');
      await userEvent.keyboard('{ArrowRight}');
      expect(screen.getAllByRole('tab')[1]).toHaveFocus();
    });

    it('focuses active tab with Tab key', async () => {
      render(
        <Tabs activeTab={1}>
          <TabList>
            <Tab />
            <Tab />
            <Tab />
          </TabList>
        </Tabs>,
      );

      await userEvent.keyboard('[Tab]');
      expect(screen.getAllByRole('tab')[1]).toHaveFocus();
    });
  });
  describe('AddTabButton', () => {
    it('renders AddTabButton when addTabButtonProps prop is provided', () => {
      const onAddTab = vi.fn();
      const label = 'Add Tab';
      render(
        <Tabs addTabButtonProps={{ onClick: onAddTab, children: label }}>
          <TabList>
            <Tab />
          </TabList>
        </Tabs>,
      );
      const addButton = screen.getByRole('button', { name: label });
      expect(addButton).toBeInTheDocument();
      userEvent.click(addButton);
    });

    it('calls onClick event', async () => {
      const user = userEvent.setup();
      const onAddTab = vi.fn();
      const label = 'Add Tab';
      render(
        <Tabs addTabButtonProps={{ onClick: onAddTab, children: label }}>
          <TabList>
            <Tab />
          </TabList>
        </Tabs>,
      );
      const addButton = screen.getByRole('button', { name: label });
      await user.click(addButton);
      expect(onAddTab).toHaveBeenCalledTimes(1);
    });

    it('adds a tab', async () => {
      const user = userEvent.setup();
      const label = 'Add Tab';

      const AddableTabs = () => {
        const [tabCount, setTabCount] = useState(1);

        return (
          <Tabs
            addTabButtonProps={{
              children: label,
              onClick: () => setTabCount(prev => prev + 1),
            }}
          >
            <TabList>
              {Array.from({ length: tabCount }, (_, index) => (
                <Tab key={index} />
              ))}
            </TabList>
          </Tabs>
        );
      };

      render(<AddableTabs />);
      const addButton = screen.getByRole('button', { name: label });
      expect(screen.queryAllByRole('tab')).toHaveLength(1);
      await user.click(addButton);
      expect(screen.queryAllByRole('tab')).toHaveLength(2);
    });
  });
});
