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

describe('DestinationsPage', () => {
  test('renders hero headline and all 4 regional carousels', () => {
    window.history.pushState({}, '', '/destinations');
    render(<App />);

    expect(
      screen.getByRole('heading', { level: 1, name: /discover the world, beyond the ordinary/i })
    ).toBeInTheDocument();

    expect(
      screen.getByRole('img', { name: /3d travel collage/i })
    ).toHaveAttribute('src', '/images/dest-hero-collage.jpg');

    expect(screen.getByRole('heading', { level: 3, name: 'Asia' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: 'Europe' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: 'America' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: 'Africa' })).toBeInTheDocument();

    expect(screen.getByText('Japan')).toBeInTheDocument();
    expect(screen.getByText('Switzerland')).toBeInTheDocument();
    expect(screen.getByText('Brazil')).toBeInTheDocument();
    expect(screen.getByText('Morocco')).toBeInTheDocument();
  });

  test('has unique data-editable identifiers across DestinationsPage DOM', () => {
    window.history.pushState({}, '', '/destinations');
    const { container } = render(<App />);
    const editableNodes = container.querySelectorAll('[data-editable]');
    const ids = Array.from(editableNodes).map((el) => el.getAttribute('data-editable'));
    const uniqueIds = new Set(ids);
    expect(ids.length).toBeGreaterThan(40);
    expect(uniqueIds.size).toBe(ids.length);
  });
});
