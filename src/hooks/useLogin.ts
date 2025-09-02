import { useState } from 'react';
import { API_URL } from '../constants/urls';
import client from '../constants/apollo-client';
import { UNKNOWN_ERROR_MESSAGE } from '../constants/errors';

interface LoginRequest {
  email: string;
  password: string;
}

const useLogin = () => {
  const [error, setError] = useState<string>();

  const login = async (request: LoginRequest) => {
    const res = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(request),
    });

    //this block executes if the login attempt was unsuccesful
    if (!res.ok) {
      //if the login attempt was unsuccesssful due to wrong credentials - we get status 401
      //we display Credentials are not valid in this case.
      if (res.status === 401) {
        setError('Credentials are not valid');
        return;
      } else {
        //login was unsuccessful , but it is not due to 401 - something went wrong
        setError(UNKNOWN_ERROR_MESSAGE);
      }
      return;
    }
    //successfully logged in, reset the error status
    setError('');
    //clear the cache and refetch all the queries.
    await client.refetchQueries({ include: 'active' });
  };

  return { login, error };
};

export { useLogin };
