import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the university name', () => {
  render(<App />);
  expect(screen.getAllByText(/WELDORK/i).length).toBeGreaterThan(0);
});
