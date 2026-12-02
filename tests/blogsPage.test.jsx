import '@testing-library/jest-dom';
import { fireEvent, render, screen } from '@testing-library/react';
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

describe('BlogsPage & BlogDetailPage', () => {
  test('renders Travel Stories & Guides heading, subtitle, and all 4 clickable blog cards', () => {
    window.history.pushState({}, '', '/blogs');
    const { container } = render(<App />);

    expect(
      screen.getByRole('heading', { level: 1, name: 'Travel Stories & Guides' })
    ).toBeInTheDocument();
    expect(
      screen.getByText('Get inspired with tips, guides, and stories from around the world.')
    ).toBeInTheDocument();

    expect(screen.getByText('A Journey Through Temples & Traditions')).toBeInTheDocument();
    expect(screen.getByText('Safari Adventures in Kenya’s Masai Mara')).toBeInTheDocument();
    expect(screen.getByText('Must-See Attractions in the City of Light')).toBeInTheDocument();
    expect(screen.getByText('5 Best Spots for Relaxation and Adventure')).toBeInTheDocument();

    const editableNodes = container.querySelectorAll('[data-editable]');
    const ids = Array.from(editableNodes).map((el) => el.getAttribute('data-editable'));
    const uniqueIds = new Set(ids);
    expect(ids.length).toBeGreaterThan(20);
    expect(uniqueIds.size).toBe(ids.length);
  });

  test('clicking a blog card navigates to /blogs/:slug and renders dynamic article content', () => {
    window.history.pushState({}, '', '/blogs');
    const { container } = render(<App />);

    const cardLink = screen.getByRole('link', {
      name: /A Journey Through Temples & Traditions/i,
    });
    fireEvent.click(cardLink);

    expect(window.location.pathname).toBe('/blogs/a-journey-through-temples-traditions');
    expect(
      screen.getByRole('heading', { level: 1, name: 'A Journey Through Temples & Traditions' })
    ).toBeInTheDocument();
    expect(screen.getByText('Emily Johnson')).toBeInTheDocument();
    expect(screen.getByText('15 October 2025')).toBeInTheDocument();
    expect(screen.getByText('Fushimi Inari Shrine – Iconic Gates')).toBeInTheDocument();

    const editableNodes = container.querySelectorAll('[data-editable]');
    const ids = Array.from(editableNodes).map((el) => el.getAttribute('data-editable'));
    const uniqueIds = new Set(ids);
    expect(uniqueIds.size).toBe(ids.length);
  });
});
