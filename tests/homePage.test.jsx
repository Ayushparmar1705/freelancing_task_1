import '@testing-library/jest-dom';
import { render, screen, fireEvent, waitFor, within } from '@testing-library/react';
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

describe('HomePage', () => {
  test('renders hero headline and primary sections', () => {
    render(<App />);
    expect(
      screen.getByRole('heading', { level: 1, name: /discover your next adventure/i })
    ).toBeInTheDocument();
    expect(screen.getByText(/find trips by experience/i)).toBeInTheDocument();
    expect(screen.getByText(/featured packages/i)).toBeInTheDocument();
    expect(screen.getByText(/popular destinations/i)).toBeInTheDocument();
    expect(screen.getByText(/travel with confidence/i)).toBeInTheDocument();
    expect(screen.getByText(/what our travelers say/i)).toBeInTheDocument();
  });

  test('has unique data-editable identifiers across rendered DOM', () => {
    const { container } = render(<App />);
    const editableNodes = container.querySelectorAll('[data-editable]');
    const ids = Array.from(editableNodes).map((el) => el.getAttribute('data-editable'));
    const uniqueIds = new Set(ids);
    expect(ids.length).toBeGreaterThan(50);
    expect(uniqueIds.size).toBe(ids.length);
  });

  test('toggles mobile navigation drawer and restores focus on Escape', async () => {
    render(<App />);
    const toggle = screen.getByRole('button', { name: /open navigation menu/i });
    fireEvent.click(toggle);
    expect(screen.getByRole('dialog', { name: /mobile navigation/i })).toBeInTheDocument();
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await waitFor(
      () => {
        expect(screen.queryByRole('dialog', { name: /mobile navigation/i })).not.toBeInTheDocument();
      },
      { timeout: 3000 }
    );
  });

  test('switches hero slider active dot when clicked', () => {
    render(<App />);
    const dot3 = screen.getByRole('button', { name: /go to slide 3/i });
    expect(dot3).toHaveAttribute('aria-pressed', 'false');
    fireEvent.click(dot3);
    expect(dot3).toHaveAttribute('aria-pressed', 'true');
  });

  test('highlights active nav tab only on matching top-level routes like live site', () => {
    window.history.pushState({}, '', '/experiences/');
    const { unmount } = render(<App />);
    const primaryNav = screen.getByRole('navigation', { name: 'Primary navigation' });
    const expLink = within(primaryNav).getByRole('link', { name: 'Experiences' });
    expect(expLink).toHaveAttribute('aria-current', 'page');
    expect(expLink).toHaveClass('bg-background');
    unmount();

    window.history.pushState({}, '', '/packages/kyoto-a-tranquil-escape');
    render(<App />);
    const headerLinks = screen
      .getByRole('navigation', { name: 'Primary navigation' })
      .querySelectorAll('a');
    headerLinks.forEach((link) => {
      expect(link).not.toHaveAttribute('aria-current');
      expect(link).toHaveClass('bg-transparent');
    });
  });
});
