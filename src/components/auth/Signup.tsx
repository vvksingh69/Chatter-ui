import Auth from './Auth';
import { Link } from 'react-router-dom';
import { Link as MUILink } from '@mui/material';
import { useCreateUser } from '../../hooks/useCreateUser';
import { useState } from 'react';
import { extractErrorMessage } from '../../utils/errors';
import { useLogin } from '../../hooks/useLogin';
import { UNKNOWN_ERROR_MESSAGE } from '../../constants/errors';

const Signup = () => {
  const [createUser] = useCreateUser();
  const [error, setError] = useState<string>('');
  const { login } = useLogin();

  return (
    <Auth
      submitLabel="Signup"
      onSubmit={async ({ email, password }) => {
        try {
          await createUser({
            variables: {
              createUserInput: {
                email,
                password,
              },
            },
          });
          //resetting the error to an empty string - in case it was set previously
          setError('');
          login({ email, password });
        } catch (error) {
          const errorMessage = extractErrorMessage(error);
          if (errorMessage) {
            setError(errorMessage);
            return;
          } else {
            //error is not specific to graphql.
            setError(UNKNOWN_ERROR_MESSAGE);
          }
        }
      }}
      error={error}
    >
      <Link to={'/login'} style={{ alignSelf: 'center' }}>
        <MUILink>LOGIN</MUILink>
      </Link>
    </Auth>
  );
};

export default Signup;
