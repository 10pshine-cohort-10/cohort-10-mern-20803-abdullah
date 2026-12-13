import { render, screen } from '@testing-library/react';
import App from './App';

// Mock the API service to avoid actual HTTP calls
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
  test('renders Notes Application heading', () => {
    render(<App />);
    const headingElement = screen.getByText(/Notes Application/i);
    expect(headingElement).toBeInTheDocument();
  });

  test('renders Backend Status section', () => {
    render(<App />);
    const statusElement = screen.getByText(/Backend Status/i);
    expect(statusElement).toBeInTheDocument();
  });

  test('renders Getting Started section', () => {
    render(<App />);
    const gettingStartedElement = screen.getByText(/Getting Started/i);
    expect(gettingStartedElement).toBeInTheDocument();
  });
});
