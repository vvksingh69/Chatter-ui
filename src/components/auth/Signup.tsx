import Auth from './Auth';
import { Link } from 'react-router-dom';
import { Link as MUILink } from '@mui/material';
import { useCreateUser } from '../../hooks/useCreateUser';
import { useState } from 'react';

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
        } catch (error) {
          console.log(error);
          throw error;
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
