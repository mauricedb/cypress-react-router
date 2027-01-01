import * as React from 'react';
import { createRoot } from 'react-dom/client';
import { MemoryRouter } from 'react-router';
import { CypressHistorySupport } from '../src';

const renderAndUnmount = () => {
  const root = createRoot(document.createElement('div'));
  React.act(() =>
    root.render(
      <MemoryRouter>
        <CypressHistorySupport />
      </MemoryRouter>
    )
  );
  React.act(() => root.unmount());
};

describe('CypressHistorySupport', () => {
  afterEach(() => {
    delete (window as any).Cypress;
    delete (window as any).cyNavigate;
  });

  it("doesn't add cyNavigate when rendering normally", () => {
    renderAndUnmount();

    expect((window as any).cyNavigate).toBeUndefined();
  });

  it('adds cyNavigate when running in Cypress', () => {
    (window as any).Cypress = {};
    renderAndUnmount();

    expect((window as any).cyNavigate).toBeInstanceOf(Function);
  });
});
