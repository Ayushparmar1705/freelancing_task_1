import '@testing-library/jest-dom';
import { fireEvent, render, screen, within } from '@testing-library/react';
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

describe('ExperiencesPage', () => {
  test('renders Find Trips by Experience grid and Travel the Way You Love section', () => {
    window.history.pushState({}, '', '/experiences');
    render(<App />);

    expect(
      screen.getByRole('heading', { level: 1, name: /find trips by experience/i })
    ).toBeInTheDocument();
    expect(screen.getByText('Adventure')).toBeInTheDocument();
    expect(screen.getByText('Beach')).toBeInTheDocument();
    expect(screen.getByText('Honeymoon')).toBeInTheDocument();
    expect(screen.getByText('Luxury')).toBeInTheDocument();
    expect(screen.getByText('Family')).toBeInTheDocument();
    expect(screen.getByText('Cultural')).toBeInTheDocument();
    expect(screen.getByText('Mountain')).toBeInTheDocument();
    expect(screen.getByText('Wildlife')).toBeInTheDocument();

    expect(
      screen.getByRole('heading', { level: 2, name: /travel the way you love/i })
    ).toBeInTheDocument();
    expect(screen.getByText('Adventure Awaits')).toBeInTheDocument();
    expect(screen.getByText('Romantic Escapes')).toBeInTheDocument();
    expect(screen.getByText('Family Journeys')).toBeInTheDocument();
    expect(screen.getByText('Explore Adventure Trips')).toBeInTheDocument();
    expect(screen.getByText('Discover Romantic Getaways')).toBeInTheDocument();
    expect(screen.getByText('View Family Packages')).toBeInTheDocument();
  });

  test('has unique data-editable identifiers across ExperiencesPage DOM', () => {
    window.history.pushState({}, '', '/experiences');
    const { container } = render(<App />);
    const editableNodes = container.querySelectorAll('[data-editable]');
    const ids = Array.from(editableNodes).map((el) => el.getAttribute('data-editable'));
    const uniqueIds = new Set(ids);
    expect(ids.length).toBeGreaterThan(20);
    expect(uniqueIds.size).toBe(ids.length);
  });

  test('scrolls to top when clicking Experiences in the footer', () => {
    window.history.pushState({}, '', '/');
    window.scrollTo = jest.fn();
    render(<App />);

    window.scrollTo.mockClear();
    const footer = screen.getByRole('contentinfo');
    fireEvent.click(within(footer).getByRole('link', { name: 'Experiences' }));

    expect(window.location.pathname).toBe('/experiences/');
    expect(window.scrollTo).toHaveBeenCalledWith(0, 0);
  });
});
