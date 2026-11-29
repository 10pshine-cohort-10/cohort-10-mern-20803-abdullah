import { render, screen } from '@testing-library/react';
import App from './App';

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
