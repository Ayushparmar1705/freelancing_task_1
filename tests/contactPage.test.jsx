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

describe('ContactPage', () => {
  test('renders contact form, direct contact info cards, and unique data-editable IDs', () => {
    window.history.pushState({}, '', '/contact');
    const { container } = render(<App />);

    expect(
      screen.getByRole('heading', { level: 1, name: 'Let’s Plan Your Journey' })
    ).toBeInTheDocument();
    expect(screen.getByLabelText('Name')).toBeInTheDocument();
    expect(screen.getByLabelText('Email')).toBeInTheDocument();
    expect(screen.getByLabelText('Phone')).toBeInTheDocument();
    expect(screen.getByLabelText('Message')).toBeInTheDocument();

    expect(
      screen.getByRole('heading', { level: 2, name: 'Direct Contact Info' })
    ).toBeInTheDocument();
    expect(screen.getAllByText('+61 2 8412 3900').length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText('hello@solaratravels.com')).toBeInTheDocument();
    expect(screen.getByText('Suite 402, 85 George Street, Sydney NSW 2000')).toBeInTheDocument();
    expect(screen.getByText('Mon – Fri, 9:00 AM – 6:00 PM')).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText('Name'), { target: { value: 'Alex' } });
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'alex@example.com' } });
    fireEvent.change(screen.getByLabelText('Phone'), { target: { value: '1234567890' } });
    fireEvent.submit(screen.getByRole('button', { name: 'Submit' }));
    expect(screen.getByText('Successfully submitted')).toBeInTheDocument();

    const editableNodes = container.querySelectorAll('[data-editable]');
    const ids = Array.from(editableNodes).map((el) => el.getAttribute('data-editable'));
    const uniqueIds = new Set(ids);
    expect(ids.length).toBeGreaterThan(20);
    expect(uniqueIds.size).toBe(ids.length);
  });
});
