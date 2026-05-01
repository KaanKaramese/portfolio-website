import { render, screen } from '@testing-library/react';
import App from './App';

test('renders main name from i18n', () => {
  render(<App />);
  const nameElement = screen.getByText(/kaan/i);
  expect(nameElement).toBeInTheDocument();
});
