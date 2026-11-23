import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { DdsProvider } from '../..';
import { portalRender } from '../../test.utils';

import { Logo, courtsLogoi18nModes, supremeLogoi18nCoatModes } from '.';

vi.unmock('../../i18n');

describe('<Logo> i18n', () => {
  describe('courts of Norway logo', () => {
    it('renders courts logo with nb alt', () => {
      portalRender(
        <DdsProvider language="nb">
          <Logo logo={courtsLogoi18nModes} />
        </DdsProvider>,
      );

      const img = screen.getByRole('img', { name: 'Norges domstoler' });
      expect(img).toBeInTheDocument();
    });

    it('renders logo with en alt', () => {
      render(
        <DdsProvider language="en">
          <Logo logo={courtsLogoi18nModes} />
        </DdsProvider>,
      );

      const img = screen.getByRole('img', { name: 'The Courts of Norway' });
      expect(img).toBeInTheDocument();
    });

    it('allows overriding language via prop', () => {
      render(
        <DdsProvider language="en">
          <Logo logo={courtsLogoi18nModes} language="nb" />
        </DdsProvider>,
      );

      const img = screen.getByRole('img', { name: 'Norges domstoler' });
      expect(img).toBeInTheDocument();
    });
  });
  describe('supreme court logo', () => {
    it('renders logo with nb alt', () => {
      portalRender(
        <DdsProvider language="nb">
          <Logo logo={supremeLogoi18nCoatModes} />
        </DdsProvider>,
      );

      const img = screen.getByRole('img', { name: 'Norges Høyesterett' });
      expect(img).toBeInTheDocument();
    });

    it('renders logo with en alt', () => {
      render(
        <DdsProvider language="en">
          <Logo logo={supremeLogoi18nCoatModes} />
        </DdsProvider>,
      );

      const img = screen.getByRole('img', {
        name: 'The Supreme Court of Norway',
      });
      expect(img).toBeInTheDocument();
    });
    it('renders logo with nb alt', () => {
      portalRender(
        <DdsProvider language="nb">
          <Logo logo={supremeLogoi18nCoatModes} />
        </DdsProvider>,
      );

      const img = screen.getByRole('img', { name: 'Norges Høyesterett' });
      expect(img).toBeInTheDocument();
    });

    it('allows overriding language via prop', () => {
      render(
        <DdsProvider language="en">
          <Logo logo={supremeLogoi18nCoatModes} language="nb" />
        </DdsProvider>,
      );

      const img = screen.getByRole('img', { name: 'Norges Høyesterett' });
      expect(img).toBeInTheDocument();
    });
  });
});
