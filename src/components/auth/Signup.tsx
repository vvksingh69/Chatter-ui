import Auth from './Auth';
import { Link } from 'react-router-dom';
import { Link as MUILink } from '@mui/material';
import { useCreateUser } from '../../hooks/useCreateUser';
import { useState } from 'react';
import { extractErrorMessage } from '../../utils/errors';

const Signup = () => {
  const [createUser] = useCreateUser();
  const [error, setError] = useState<string>('');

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
        } catch (error) {
          const errorMessage = extractErrorMessage(error);
          if (errorMessage) {
            setError(errorMessage);
            return;
          } else {
            //error is not specific to graphql.
            setError('Unknown error occured');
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
