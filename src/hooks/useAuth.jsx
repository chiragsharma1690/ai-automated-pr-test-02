import { useContext } from 'react';
import { useAuth } from '../context/AuthContext';

const useAuth = () => {
  const auth = useAuth();
  return auth;
};

export default useAuth;
