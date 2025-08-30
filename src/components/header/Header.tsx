import Branding from './Branding';
import MobileNavigation from './mobile/MobileNavigation';
import MobileBranding from './mobile/MobileBranding';
import Navigation from './Navigation';
import AppBar from '@mui/material/AppBar';
import Container from '@mui/material/Container';
import Toolbar from '@mui/material/Toolbar';
import Settings from './Settings';
import { useReactiveVar } from '@apollo/client';
import { authenticatedVar } from '../../constants/authenticated';
import { Page } from '../../interface/page.interface';

const authenticatedPages: Page[] = [
  {
    title: 'Home',
    path: '/',
  },
];

const unAuthenticatedPages: Page[] = [
  { title: 'Login', path: '/login' },
  { title: 'Signup', path: '/signup' },
];

const Header = () => {
  const authenticated = useReactiveVar(authenticatedVar);
  return (
    <AppBar position="static">
      <Container maxWidth="xl">
        <Toolbar disableGutters>
          <Branding />
          <MobileNavigation
            pages={authenticated ? authenticatedPages : unAuthenticatedPages}
          />
          <MobileBranding />
          <Navigation
            pages={authenticated ? authenticatedPages : unAuthenticatedPages}
          />
          {authenticated && <Settings />}
        </Toolbar>
      </Container>
    </AppBar>
  );
};
export default Header;
