import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react';
import LoginPage from '../LoginPage';

describe('LoginPage', () => {
  test('renders correctly with all input fields and labels', () => {
    render(<LoginPage />);
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /login/i })).toBeInTheDocument();
  });

  test('accepts valid email addresses', () => {
    render(<LoginPage />);
    fireEvent.change(screen.getByLabelText(/email/i), { target: { value: 'user@example.com' } });
    expect(screen.getByLabelText(/email/i)).toHaveValue('user@example.com');
  });

  test('does not accept invalid email addresses', () => {
    render(<LoginPage />);
    fireEvent.change(screen.getByLabelText(/email/i), { target: { value: 'invalid-email' } });
    expect(screen.getByLabelText(/email/i)).toHaveValue('');
  });

  test('accepts non-empty passwords', () => {
    render(<LoginPage />);
    fireEvent.change(screen.getByLabelText(/password/i), { target: { value: 'password123' } });
    expect(screen.getByLabelText(/password/i)).toHaveValue('password123');
  });

  test('does not accept empty passwords', () => {
    render(<LoginPage />);
    fireEvent.change(screen.getByLabelText(/password/i), { target: { value: '' } });
    expect(screen.getByLabelText(/password/i)).toHaveValue('');
  });

  test('disables login button when form is invalid', () => {
    render(<LoginPage />);
    fireEvent.change(screen.getByLabelText(/email/i), { target: { value: 'user@example.com' } });
    expect(screen.getByRole('button', { name: /login/i })).toBeDisabled();
  });

  test('calls login function with correct credentials when form is valid and not loading', () => {
    const mockLogin = jest.fn();
    render(<LoginPage />);
    fireEvent.change(screen.getByLabelText(/email/i), { target: { value: 'user@example.com' } });
    fireEvent.change(screen.getByLabelText(/password/i), { target: { value: 'password123' } });
    fireEvent.click(screen.getByRole('button', { name: /login/i }));
    expect(mockLogin).toHaveBeenCalledWith('user@example.com', 'password123');
  });

  test('displays error message if login fails due to invalid credentials', async () => {
    const mockLogin = jest.fn().mockRejectedValue(new Error('Invalid credentials'));
    render(<LoginPage />);
    fireEvent.change(screen.getByLabelText(/email/i), { target: { value: 'user@example.com' } });
    fireEvent.change(screen.getByLabelText(/password/i), { target: { value: 'wrong-password' } });
    fireEvent.click(screen.getByRole('button', { name: /login/i }));
    await screen.findByText(/invalid credentials/i);
  });

  test('manages loading state during login process', async () => {
    const mockLogin = jest.fn().mockResolvedValue();
    render(<LoginPage />);
    fireEvent.change(screen.getByLabelText(/email/i), { target: { value: 'user@example.com' } });
    fireEvent.change(screen.getByLabelText(/password/i), { target: { value: 'password123' } });
    fireEvent.click(screen.getByRole('button', { name: /login/i }));
    expect(screen.getByRole('button', { name: /login/i })).toBeDisabled();
  });
});
