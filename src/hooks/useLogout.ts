import { API_URL } from '../constants/urls';

const useLogout = () => {
  const logout = async () => {
    const res = await fetch(`${API_URL}/auth/logout`, {
      method: 'POST',
    });

    if (!res.ok) {
      console.log('error while logging out');
      throw new Error('Error logging out');
    }
  };

  return { logout };
};

export { useLogout };
