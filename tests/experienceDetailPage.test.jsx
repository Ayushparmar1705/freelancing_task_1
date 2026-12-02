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

describe('ExperienceDetailPage (/find-trips/:slug)', () => {
  test('navigates from /experiences Adventure card to /find-trips/adventure and renders packages', () => {
    window.history.pushState({}, '', '/experiences');
    const { container } = render(<App />);

    const adventureLink = screen.getByRole('link', { name: 'Adventure' });
    fireEvent.click(adventureLink);

    expect(window.location.pathname).toBe('/find-trips/adventure');
    expect(
      screen.getByRole('heading', { level: 1, name: 'Adventure' })
    ).toBeInTheDocument();
    expect(screen.getByText('Marrakech – A Cultural Oasis')).toBeInTheDocument();
    expect(screen.getByText('Interlaken – A Mountain Paradise')).toBeInTheDocument();

    const editableNodes = container.querySelectorAll('[data-editable]');
    const ids = Array.from(editableNodes).map((el) => el.getAttribute('data-editable'));
    const uniqueIds = new Set(ids);
    expect(ids.length).toBeGreaterThan(20);
    expect(uniqueIds.size).toBe(ids.length);
  });

  test('renders Beach experience page at /find-trips/beach', () => {
    window.history.pushState({}, '', '/find-trips/beach');
    render(<App />);

    expect(screen.getByRole('heading', { level: 1, name: 'Beach' })).toBeInTheDocument();
    expect(screen.getByText('Phuket – A Serene Beach Getaway')).toBeInTheDocument();
    expect(screen.getByText('Bali – Island Escape')).toBeInTheDocument();
  });
});
