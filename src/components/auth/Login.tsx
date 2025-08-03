import Auth from './Auth';
import { Link } from 'react-router-dom';
import { Link as MUILink } from '@mui/material';
import { useLogin } from '../../hooks/useLogin';

const Login = () => {
  const { login, error } = useLogin();
  return (
    <Auth
      submitLabel="login"
      onSubmit={(request) => login(request)}
      error={error ? 'Credentials are not Valid' : ''}
    >
      <Link to={'/signup'} style={{ alignSelf: 'center' }}>
        <MUILink>SIGNUP</MUILink>
      </Link>
    </Auth>
  );
};

export default Login;
