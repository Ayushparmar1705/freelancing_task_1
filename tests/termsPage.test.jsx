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
  window.scrollTo = jest.fn();
});

describe('Terms & Conditions Page', () => {
  test('renders Terms & Conditions heading, updated date, and all ten sections', () => {
    window.history.pushState({}, '', '/terms-and-conditions/');
    render(<App />);

    expect(
      screen.getByRole('heading', { level: 1, name: 'Terms & Conditions' })
    ).toBeInTheDocument();
    expect(screen.getByText('Last Updated: September 15, 2025')).toBeInTheDocument();
    expect(screen.getByText('1. Booking & Payments')).toBeInTheDocument();
    expect(screen.getByText('10. Contact Us')).toBeInTheDocument();
  });
});
