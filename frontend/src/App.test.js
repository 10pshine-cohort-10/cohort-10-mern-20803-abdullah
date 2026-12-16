import { render, screen } from '@testing-library/react';
import App from './App';

jest.mock('./services/api', () => ({
  __esModule: true,
  default: {
    get: jest.fn(),
    post: jest.fn(),
    put: jest.fn(),
    delete: jest.fn(),
  },
}));

describe('App Component', () => {
  test('renders ScribeFlow landing page', () => {
    render(<App />);
    const headingElement = screen.getByText(/Digitalize/i);
    expect(headingElement).toBeInTheDocument();
  });

  test('renders handwritten text in hero', () => {
    render(<App />);
    const handwrittenText = screen.getByText(/handwritten/i);
    expect(handwrittenText).toBeInTheDocument();
  });

  test('renders Get Started button', () => {
    render(<App />);
    const buttons = screen.getAllByText(/Get Started/i);
    expect(buttons.length).toBeGreaterThan(0);
  });

  test('renders Features section', () => {
    render(<App />);
    const featuresHeading = screen.getByText(/Powerful/i);
    expect(featuresHeading).toBeInTheDocument();
  });

  test('renders Instant Notion Sync feature', () => {
    render(<App />);
    const feature = screen.getByText(/Instant Notion Sync/i);
    expect(feature).toBeInTheDocument();
  });
});
