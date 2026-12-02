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

describe('PackagesPage', () => {
  test('renders All Travel Packages heading, subtitle, and all 8 package cards with unique data-editable IDs', () => {
    window.history.pushState({}, '', '/packages');
    const { container } = render(<App />);

    expect(
      screen.getByRole('heading', { level: 1, name: 'All Travel Packages' })
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        'Browse our complete collection of trips across destinations and experiences'
      )
    ).toBeInTheDocument();

    expect(screen.getByText('Kyoto – A Tranquil Escape')).toBeInTheDocument();
    expect(screen.getByText('Phuket – A Serene Beach Getaway')).toBeInTheDocument();
    expect(screen.getByText('Bali – Island Escape')).toBeInTheDocument();
    expect(screen.getByText('Zhangjiajie – A Majestic Getaway')).toBeInTheDocument();
    expect(screen.getByText('Paris – A Luxurious Cultural Retreat')).toBeInTheDocument();
    expect(screen.getByText('Venice – A Luxurious Honeymoon Escape')).toBeInTheDocument();
    expect(screen.getByText('Interlaken – A Mountain Paradise')).toBeInTheDocument();
    expect(screen.getByText('Barcelona – A Cultural Haven')).toBeInTheDocument();

    const editableNodes = container.querySelectorAll('[data-editable]');
    const ids = Array.from(editableNodes).map((el) => el.getAttribute('data-editable'));
    const uniqueIds = new Set(ids);
    expect(ids.length).toBeGreaterThan(40);
    expect(uniqueIds.size).toBe(ids.length);
  });
});
