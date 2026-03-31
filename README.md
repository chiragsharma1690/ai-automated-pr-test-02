# Project Overview

This project is a simple authentication system built with ReactJS and Vite. It includes a Login page for user authentication and a Logout button to end the session securely.

## Features
- User-friendly login form with email and password inputs.
- Form validation for email format and required fields.
- Protected routes that redirect unauthenticated users to the Login page.
- Securely store auth token in `localStorage`.
- Responsive UI using Tailwind CSS.

## Getting Started

1. **Install Dependencies**:
   ```bash
   npm install react-router-dom react-hook-form tailwindcss postcss autoprefixer
   ```

2. **Run the Project**:
   ```bash
   npm run dev
   ```

3. **Navigate to Routes**:
   - `/login` for login.
   - `/dashboard` for protected routes.

## Components

- `Login.js`: Handles user authentication.
- `LogoutButton.js`: Triggers the logout sequence.
- `Dashboard.js`: Protected route that requires authentication.
