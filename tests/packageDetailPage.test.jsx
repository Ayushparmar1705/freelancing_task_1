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

describe('PackageDetailPage', () => {
  test('renders Kyoto package details, itinerary, inclusions, highlights, reviews, and related section', () => {
    window.history.pushState({}, '', '/packages/kyoto-a-tranquil-escape');
    const { container } = render(<App />);

    expect(
      screen.getByRole('heading', { level: 1, name: 'Kyoto – A Tranquil Escape' })
    ).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Overview' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Itinerary' })).toBeInTheDocument();
    expect(screen.getByText('Day 1')).toBeInTheDocument();
    expect(screen.getByText('Day 7')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'What’s Included' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'What’s Not Included' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Highlights' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Traveler Reviews' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Explore more like this' })).toBeInTheDocument();

    const editableNodes = container.querySelectorAll('[data-editable]');
    const ids = Array.from(editableNodes).map((el) => el.getAttribute('data-editable'));
    const uniqueIds = new Set(ids);
    expect(ids.length).toBeGreaterThan(30);
    expect(uniqueIds.size).toBe(ids.length);
  });

  test('navigates from DestinationDetailPage View Details to PackageDetailPage', () => {
    window.history.pushState({}, '', '/destination/japan');
    render(<App />);

    const viewDetailsLink = screen.getByRole('link', { name: /View Details/i });
    fireEvent.click(viewDetailsLink);

    expect(window.location.pathname).toBe('/packages/kyoto-a-tranquil-escape');
    expect(
      screen.getByRole('heading', { level: 1, name: 'Kyoto – A Tranquil Escape' })
    ).toBeInTheDocument();
  });
});
