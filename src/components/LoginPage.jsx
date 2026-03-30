import React from 'react';
import { useForm } from 'react-hook-form';
import { useAuth } from '../hooks/useAuth';

const LoginPage = () => {
  const { register, handleSubmit, formState: { errors }, login } = useForm();
  const { isAuthenticated } = useAuth();

  if (isAuthenticated) {
    return <div>Redirecting to Dashboard...</div>;
  }

  const onSubmit = data => {
    login(data.email, data.password);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input
        type="email"
        {...register('email', { required: true })}
        placeholder="Email"
      />
      {errors.email && <span>Email is required</span>}
      <br />
      <input
        type="password"
        {...register('password', { required: true })}
        placeholder="Password"
      />
      {errors.password && <span>Password is required</span>}
      <br />
      <button type="submit">Login</button>
    </form>
  );
};

export default LoginPage;
