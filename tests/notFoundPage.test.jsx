import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import App from '../src/App';

beforeAll(() => {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: (query) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }),
  });
  global.ResizeObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
});

describe('NotFoundPage', () => {
  test('renders the not-found message and a route back to trip planning for unknown paths', () => {
    window.history.pushState({}, '', '/daaaaaa');
    render(<App />);

    expect(
      screen.getByRole('heading', { level: 1, name: 'Oops! Page Not Found' })
    ).toBeInTheDocument();
    expect(screen.getByRole('img', { name: '404' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Back To Home' })).toHaveAttribute(
      'href',
      '/packages/'
    );
    expect(
      screen.queryByRole('heading', { name: /discover your next adventure/i })
    ).not.toBeInTheDocument();
  });
});
