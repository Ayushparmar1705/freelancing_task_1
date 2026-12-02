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

describe('DestinationDetailPage', () => {
  test('renders Japan destination heading and package card', () => {
    window.history.pushState({}, '', '/destination/japan');
    render(<App />);

    expect(
      screen.getByRole('heading', { level: 1, name: 'Japan' })
    ).toBeInTheDocument();
    expect(screen.getByText('Kyoto – A Tranquil Escape')).toBeInTheDocument();
    expect(screen.getByText('Kyoto, Japan')).toBeInTheDocument();
    expect(screen.getByText('$799')).toBeInTheDocument();
    expect(screen.getByText('View Details')).toBeInTheDocument();
  });

  test('renders Italy destination heading and unique data-editable identifiers', () => {
    window.history.pushState({}, '', '/destination/italy');
    const { container } = render(<App />);

    expect(
      screen.getByRole('heading', { level: 1, name: 'Italy' })
    ).toBeInTheDocument();
    expect(screen.getByText('Venice – A Luxurious Honeymoon Escape')).toBeInTheDocument();

    const editableNodes = container.querySelectorAll('[data-editable]');
    const ids = Array.from(editableNodes).map((el) => el.getAttribute('data-editable'));
    const uniqueIds = new Set(ids);
    expect(ids.length).toBeGreaterThan(20);
    expect(uniqueIds.size).toBe(ids.length);
  });
});
