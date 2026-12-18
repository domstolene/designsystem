import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { DetailList, DetailListDesc, DetailListRow, DetailListTerm } from '.';

describe('<DetailList>', () => {
  it('renders description term', () => {
    const termText = 'term';
    render(
      <DetailList>
        <DetailListRow>
          <DetailListTerm>{termText}</DetailListTerm>
          <DetailListDesc />
        </DetailListRow>
      </DetailList>,
    );
    const terms = screen.getByRole('term');
    expect(terms).toBeInTheDocument();
  });
  it('renders description', () => {
    const descText = 'desc';
    render(
      <DetailList>
        <DetailListRow>
          <DetailListTerm />
          <DetailListDesc>{descText}</DetailListDesc>
        </DetailListRow>
      </DetailList>,
    );
    const desc = screen.getByRole('definition');
    expect(desc).toBeInTheDocument();
  });
  it('renders small screen list', () => {
    const descText = 'desc';
    render(
      <DetailList smallScreenBreakpoint="xl">
        <DetailListRow>
          <DetailListTerm />
          <DetailListDesc>{descText}</DetailListDesc>
        </DetailListRow>
      </DetailList>,
    );

    const desc = screen.getByRole('definition');
    expect(desc).toBeInTheDocument();
  });
});
